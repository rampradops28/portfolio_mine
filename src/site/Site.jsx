import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import resume from '../assets/resume.pdf'
import TraceDemo from './TraceDemo.jsx'
import { featured, jobs, links, otherProjects, skills } from './data.js'

const external = { target: '_blank', rel: 'noopener noreferrer' }

const isDark = () => {
  const set = document.documentElement.dataset.theme
  return set ? set === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
}

const Header = () => {
  const [dark, setDark] = useState(isDark)
  const toggle = () => {
    const next = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('theme', next) } catch { /* storage blocked: applies to this visit only */ }
    setDark(!dark)
  }
  return (
    <header className="header">
      <div className="wrap header__in">
        <a className="header__name" href="#top">Rampradop Sakthivel</a>
        <nav aria-label="Main">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
        <button type="button" className="icon-btn" onClick={toggle} aria-label={dark ? 'Use light theme' : 'Use dark theme'}>
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  )
}

const Contact = () => {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard blocked: the address is still visible and selectable */ }
  }
  return (
    <section className="section contact" id="contact">
      <h2>Contact</h2>
      <div>
        <p className="contact__lead">Email is the quickest way to reach me.</p>
        <a className="contact__mail" href={`mailto:${links.email}`}>{links.email}</a>
        <div className="contact__row">
          <button type="button" className="btn" onClick={copy}>{copied ? 'Email copied' : 'Copy email'}</button>
          <a href={links.linkedin} {...external}>LinkedIn</a>
          <a href={links.github} {...external}>GitHub</a>
          <a href={links.leetcode} {...external}>LeetCode</a>
          <a href={links.guide} {...external}>My banking architecture guide</a>
        </div>
      </div>
    </section>
  )
}

const Site = () => (
  <>
    <Header />
    <main className="wrap" id="top">
      <div className="hero">
        <div className="hero__text">
          <h1>Rampradop Sakthivel</h1>
          <p className="hero__lead">Backend Developer building microservices in Python and Java.</p>
          <p>I work on the parts that keep a system dependable: tracing, safe retries, caching, service identity and tests. So far that has been for AI-assisted engineering and core banking products.</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href={resume} {...external}>View resume</a>
            <a className="btn" href={`mailto:${links.email}`}>Email me</a>
          </div>
        </div>
        <TraceDemo />
      </div>

      <section className="section" id="experience">
        <h2>Experience</h2>
        <div>
          {jobs.map((job) => (
            <article className="job" key={job.company}>
              <header>
                <h3>{job.company}</h3>
                <p className="job__meta">{job.title}<span>{job.dates}</span></p>
              </header>
              <p className="job__summary">{job.summary}</p>
              {job.points.length > 0 && (
                <dl className="pairs">
                  {job.points.map(([term, text]) => (
                    <div key={term}><dt>{term}</dt><dd>{text}</dd></div>
                  ))}
                </dl>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="section section--full" id="projects">
        <h2>Projects</h2>
        {featured.map((p) => (
          <article className="feature" key={p.name}>
            <figure>
              <img src={p.image} alt={p.alt} loading="lazy" />
              <figcaption>{p.caption}</figcaption>
            </figure>
            <div>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
              <p className="muted">{p.stack}</p>
              <p className="links">
                {p.live && <a href={p.live} {...external}>Open {p.name}</a>}
                <a href={p.code} {...external}>Source code</a>
              </p>
            </div>
          </article>
        ))}
        <h3 className="more">More projects</h3>
        <ul className="list">
          {otherProjects.map((p) => (
            <li key={p.name}>
              <strong>{p.name}</strong>
              <span>{p.text}</span>
              <span className="muted">{p.stack}</span>
              <span className="links">
                {p.live && <a href={p.live} aria-label={`${p.name} live site`} {...external}>Live</a>}
                <a href={p.code} aria-label={`${p.name} source code`} {...external}>Code</a>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" id="skills">
        <h2>Skills</h2>
        <dl className="pairs pairs--ruled">
          {skills.map(([term, text]) => (
            <div key={term}><dt>{term}</dt><dd>{text}</dd></div>
          ))}
        </dl>
      </section>

      <section className="section" id="education">
        <h2>Education</h2>
        <dl className="pairs pairs--ruled">
          <div><dt>2022 – 2026</dt><dd>B.E. in Computer Science and Design, Kongu Engineering College</dd></div>
          <div><dt>2025</dt><dd>Wipro Java Certification, TalentNext</dd></div>
          <div><dt>2024</dt><dd>Web Development Training, Internshala. <a href={links.certificate} {...external}>View certificate</a></dd></div>
        </dl>
      </section>

      <Contact />
    </main>
  </>
)

export default Site
