import smartqueue from '../assets/smartqueue.webp'
import thinkink from '../assets/thinkink.webp'

const gh = (repo) => `https://github.com/rampradops28/${repo}`

export const links = {
  email: 'rampradop28@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rampradop28',
  github: 'https://github.com/rampradops28',
  leetcode: 'https://leetcode.com/u/rampradop_28/',
  guide: 'https://study-guide-notes.vercel.app/',
  certificate: 'https://drive.google.com/file/d/1CBdaaAZTGepClmn_16lykjWfqt7Ra8ri/view',
}

export const jobs = [
  {
    company: 'Zenteiq Aitech Innovations',
    title: 'Backend Developer',
    dates: 'Sep 2026 – Dec 2026',
    summary: 'Platform work on the shared Python microservice framework behind an AI-assisted engineering product.',
    points: [
      ['Tracing', 'Built distributed tracing, logging and metrics into the framework with OpenTelemetry, so services show up end to end in Grafana without their own telemetry code. Extended it to Kafka events, Redis pub/sub, and AI agent and model calls.'],
      ['Local environment', 'Created a one-command Docker Compose setup running about 10 microservices with PostgreSQL, Kafka, Keycloak and Kubernetes solver jobs.'],
      ['Idempotency', 'Designed the framework that stops retries and double-clicks from repeating an operation, and built its TypeScript SDK.'],
      ['Identity', 'Strengthened authentication by deriving user identity from signed JWT claims.'],
      ['Fault tolerance', 'Wrote the design for a common library covering timeouts, retries, bulkheads and circuit breakers, accepted by the engineering lead.'],
    ],
  },
  {
    company: 'iCABO Global',
    title: 'Software Engineer Trainee',
    dates: 'Jan 2026 – Aug 2026',
    summary: 'Core banking products in Java and Quarkus. Internship until June, then full-time.',
    points: [
      ['APIs', 'Developed 10+ REST endpoints in a hexagonal architecture codebase, and gRPC services for internal communication.'],
      ['Caching', 'Cut repeated database queries by about 60% with Infinispan distributed caching.'],
      ['Testing', 'Raised unit test coverage to over 90% with JUnit 5 and Mockito, within SonarQube quality gates.'],
      ['Automation', 'Reduced manual validation effort by around 70% with a YAML-driven regression framework.'],
    ],
  },
  {
    company: 'Zidio',
    title: 'Web Developer Intern',
    dates: 'Internship',
    summary: 'Built a role-based task management app with React, Node.js, Express.js and MongoDB, including JWT login and an admin dashboard.',
    points: [],
  },
]

export const featured = [
  {
    name: 'SmartQueue',
    image: smartqueue,
    alt: 'SmartQueue live tracker showing token CON-014 being served and the next customers in line',
    caption: 'The live queue display, shown with sample data',
    text: 'Appointments and walk-in queues without the waiting room. Customers get a virtual token, staff call the next one, and every screen updates over WebSocket.',
    stack: 'React.js, Quarkus, PostgreSQL, WebSocket',
    code: gh('SmartQueue'),
  },
  {
    name: 'ThinkInk',
    image: thinkink,
    alt: 'ThinkInk home page introducing the collaborative whiteboard',
    caption: 'The home page',
    text: 'A shared whiteboard where several people draw and chat in the same room. It has JWT login, room management and guest access.',
    stack: 'React.js, Node.js, Express.js, MongoDB, Socket.IO',
    live: 'https://think-ink-idea.vercel.app/',
    code: gh('think_ink'),
  },
]

export const otherProjects = [
  { name: 'Restaurant POS', text: 'Orders, billing and product management', stack: 'MERN', live: 'https://restaurant-pos-system-mern.vercel.app', code: gh('Restaurant_pos_System_MERN') },
  { name: 'Task Management', text: 'Role-based task assignment and tracking', stack: 'MERN', live: 'https://task-management-mern-amber.vercel.app', code: gh('Task_Management_MERN') },
  { name: 'VibeX', text: 'Social app with posts, follows and profiles', stack: 'MERN', code: gh('VibeX') },
  { name: 'Calendar', text: 'Daily planning with conflict detection', stack: 'React', live: 'https://calender081.vercel.app/', code: gh('Calender_app') },
  { name: 'Plagiarism Detection', text: 'Text similarity with machine learning', stack: 'Python', code: gh('plagarism_detection_ml') },
  { name: 'Faculty Data Scraper', text: 'Collects publications into a SQL database', stack: 'Python', code: gh('web_scrab') },
  { name: 'Rock Paper Scissors', text: 'Browser game with an auto-play mode', stack: 'JavaScript', live: 'https://kec-rock-paper-scissor.netlify.app/', code: gh('Rock_Paper_Scissors') },
  { name: 'React mini projects', text: 'Small practice builds', stack: 'React', code: gh('react-projects') },
]

export const skills = [
  ['Languages', 'Python, Java, TypeScript, JavaScript, SQL, HTML5, CSS3'],
  ['Backend', 'FastAPI, SQLAlchemy, Pydantic, Quarkus, Spring Boot, Node.js, Express.js, REST, gRPC'],
  ['Data and messaging', 'PostgreSQL, MongoDB, MySQL, Redis, Infinispan, Apache Kafka'],
  ['Cloud and observability', 'Docker Compose, Kubernetes, OpenTelemetry, Grafana, Prometheus, Loki, Tempo'],
  ['Security and testing', 'Keycloak, OAuth2, JWT, pytest, JUnit 5, Mockito, SonarQube'],
  ['Frontend', 'React.js, Redux, Tailwind CSS, Bootstrap'],
  ['Architecture', 'Microservices, event-driven, hexagonal, SOLID'],
]
