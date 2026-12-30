import { useState } from 'react'
import { initialState, sendRequest } from './simulate.js'

const ROWS = ['Gateway', 'Orders', 'Redis', 'Payments', 'PostgreSQL', 'Kafka', 'Notifier']
const first = sendRequest(initialState)

const TraceDemo = () => {
  const [{ state, trace }, setRun] = useState(first)
  const [paymentsDown, setPaymentsDown] = useState(false)
  const run = (retry) => setRun(sendRequest(state, { retry, paymentsDown }))
  const pct = (ms) => `${(ms / trace.total) * 100}%`

  return (
    <section className="demo" aria-labelledby="demo-title">
      <div className="demo__top">
        <h2 id="demo-title">Send an order through the system</h2>
        <p>A simulation of the patterns I work on. It runs in your browser.</p>
      </div>

      <div className="demo__controls">
        <button type="button" className="btn btn--primary" onClick={() => run(false)}>Send new order</button>
        <button type="button" className="btn" onClick={() => run(true)}>Retry the same order</button>
        <label className="switch">
          <input type="checkbox" checked={paymentsDown} onChange={(e) => setPaymentsDown(e.target.checked)} />
          <span className="switch__track" aria-hidden="true" />
          Take payments down
        </label>
      </div>

      <div className="trace" key={trace.id}>
        {ROWS.map((service) => {
          const spans = trace.spans.filter((s) => s.service === service)
          return (
            <div className={spans.length ? 'trace__row' : 'trace__row is-idle'} key={service}>
              <span className="trace__service">{service}</span>
              <span className="trace__op">{spans.length ? spans[spans.length - 1].op : 'not called'}</span>
              <span className="trace__track" aria-hidden="true">
                {spans.map((s) => (
                  <span
                    key={s.start}
                    className={`trace__bar trace__bar--${s.status === 'error' ? 'error' : service.toLowerCase()}`}
                    style={{
                      left: pct(s.start),
                      width: pct(s.dur),
                      animationDelay: `${(s.start / trace.total) * 1100}ms`,
                      animationDuration: `${Math.max((s.dur / trace.total) * 1100, 80)}ms`,
                    }}
                  />
                ))}
              </span>
            </div>
          )
        })}
      </div>

      <div className="demo__result" role="status">
        <strong className={trace.code >= 500 ? 'code code--error' : 'code'}>{trace.code}</strong>
        <p>{trace.message}</p>
      </div>

      <dl className="demo__facts">
        <div><dt>Trace time</dt><dd>{trace.total} ms</dd></div>
        <div><dt>Idempotency key</dt><dd>{trace.key}</dd></div>
        <div><dt>Requests / orders</dt><dd>{state.requests} / {state.orders}</dd></div>
        <div><dt>Circuit</dt><dd>{state.breaker}</dd></div>
      </dl>
    </section>
  )
}

export default TraceDemo
