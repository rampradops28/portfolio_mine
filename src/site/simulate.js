// A deterministic model of one order request. Times are illustrative milliseconds.
const FAILURES_TO_OPEN = 3

export const initialState = {
  breaker: 'closed',
  stored: {}, // idempotency key -> order number
  orders: 0,
  requests: 0,
  lastKey: null,
}

const span = (service, op, start, dur, status = 'ok') => ({ service, op, start, dur, status })

export function sendRequest(state, { retry = false, paymentsDown = false } = {}) {
  const requests = state.requests + 1
  const key = retry && state.lastKey ? state.lastKey : `key-${String(requests).padStart(3, '0')}`
  const base = { ...state, requests, lastKey: key }
  const trace = (spans, code, message) => ({
    id: requests,
    key,
    spans,
    code,
    message,
    total: Math.max(...spans.map((s) => s.start + s.dur)),
  })

  const orderNo = state.stored[key]
  if (orderNo) {
    return {
      state: base,
      trace: trace(
        [
          span('Gateway', 'verify JWT', 0, 8),
          span('Orders', 'POST /orders', 8, 12),
          span('Redis', 'find idempotency key', 11, 5),
        ],
        200,
        `Redis already had this key, so the saved response for order ${orderNo} came back. No second order, no second charge.`,
      ),
    }
  }

  const start = [
    span('Gateway', 'verify JWT', 0, 8),
    span('Redis', 'find idempotency key', 12, 5),
  ]
  const withOrders = (end, rest, status) => [start[0], span('Orders', 'POST /orders', 8, end - 8, status), start[1], ...rest]

  if (paymentsDown && state.breaker === 'open') {
    return {
      state: base,
      trace: trace(
        withOrders(24, [span('Payments', 'circuit open, not called', 18, 3, 'error')], 'error'),
        503,
        'The circuit is open, so the request failed at once instead of waiting on a service that is down.',
      ),
    }
  }

  if (paymentsDown) {
    const attempts = [18, 76, 144].map((at, i) =>
      span('Payments', `gRPC Charge, attempt ${i + 1} of ${FAILURES_TO_OPEN}`, at, 48, 'error'),
    )
    return {
      state: { ...base, breaker: 'open' },
      trace: trace(
        withOrders(198, attempts, 'error'),
        503,
        'Payments timed out three times, with a longer wait before each retry. The circuit breaker is now open. Send another to see it fail fast.',
      ),
    }
  }

  const orders = state.orders + 1
  const recovered = state.breaker === 'open'
  return {
    state: { ...base, breaker: 'closed', orders, stored: { ...state.stored, [key]: orders } },
    trace: trace(
      withOrders(112, [
        span('Payments', recovered ? 'gRPC Charge, trial call' : 'gRPC Charge', 18, 46),
        span('PostgreSQL', 'insert order', 66, 24),
        span('Kafka', 'publish order.created', 94, 12),
        span('Notifier', 'consume order.created', 108, 40),
      ]),
      201,
      recovered
        ? `Payments answered the trial call, so the circuit closed again and order ${orders} was created.`
        : `Order ${orders} was created. The notifier picked up the Kafka event under the same trace.`,
    ),
  }
}
