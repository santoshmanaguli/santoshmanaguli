import Image from 'next/image'
import { MoonLab } from '@/components/moon-lab'
import { apps, education, jobs, links, me, skills } from '@/lib/content'

export default function Home() {
  return (
    <>
      <header className="band turmeric" id="top">
        <nav aria-label="Main">
          <a href="#top" className="home">{me.name}</a>
          <a href="#apps">Apps</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="hero">
          <div className="hello">
            <h1>I build apps that show how things work</h1>
            <p>{me.intro}</p>
            <div className="actions">
              <a className="button" href="#apps">See my apps</a>
              {me.resume ? (
                <a href={me.resume} target="_blank" rel="noopener noreferrer">Read my CV</a>
              ) : (
                <a href="#experience">My experience</a>
              )}
            </div>
          </div>
          <MoonLab />
        </div>
      </header>

      <main>
        <div id="apps">
          {apps.map((app) => (
            <section key={app.id} id={app.id} className={`band app ${app.colour}`}>
              <div className="words">
                <h2>{app.name}</h2>
                <p className="lead">{app.what}</p>
                <p>{app.how}</p>
                <div className="actions">
                  <a className="button" href={app.live} target="_blank" rel="noopener noreferrer">{app.button ?? `Open ${app.name}`}</a>
                  <a href={app.code} target="_blank" rel="noopener noreferrer">Read the code</a>
                </div>
              </div>
              <a className="shot" href={app.live} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
                <Image src={app.image} alt={app.imageAlt} width={1920} height={1200} sizes="(max-width: 900px) 100vw, 60vw" />
              </a>
              <dl>
                {app.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.figure}</dd>
                  </div>
                ))}
                <div className="with">
                  <dt>Built with</dt>
                  <dd>{app.builtWith.join(', ')}</dd>
                </div>
              </dl>
            </section>
          ))}
        </div>

        <section className="band kumkum" id="experience">
          <h2>Experience</h2>
          <ol className="jobs">
            {jobs.map((job) => (
              <li key={job.company}>
                <span className="dates">{job.dates}</span>
                <div>
                  <h3>{job.company}</h3>
                  <p className="role">{job.role}</p>
                </div>
                <div>
                  <p>{job.summary}</p>
                  {job.points && <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>}
                </div>
              </li>
            ))}
            <li>
              <span className="dates">{education.dates}</span>
              <div>
                <h3>{education.place}</h3>
                <p className="role">Education</p>
              </div>
              <p>{education.degree}</p>
            </li>
          </ol>
        </section>

        <section className="band paper" id="skills">
          <h2>What I work with</h2>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className="band turmeric" id="contact">
        <h2>Write to me</h2>
        <a className="mail" href={`mailto:${me.email}`}>{me.email}</a>
        <ul>
          {links.map((l) => (
            <li key={l.name}><a href={l.url} target="_blank" rel="noopener noreferrer">{l.name}</a></li>
          ))}
        </ul>
      </footer>
    </>
  )
}
