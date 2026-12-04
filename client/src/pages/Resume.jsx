import { Link } from 'react-router-dom';
import { certifications, education, experience, profile } from '../data/profile';
import PageHead from '../components/PageHead';
import Reveal from '../components/Reveal';

export default function Resume() {
  return (
    <>
      <PageHead kicker="Resume" title={<>Experience & <span className="hl hl-yellow">education</span></>}>
        {profile.resumeUrl ? 'A quick overview below, or grab the full PDF.' : 'A quick overview of where I have been and what I have built.'}
      </PageHead>
      {profile.resumeUrl && (
        <section className="wrap">
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn btn-pink big">Download resume (PDF) ↓</a>
        </section>
      )}

      <section className="wrap section resume-grid">
        <div>
          <Reveal as="h2" className="col-title">💼 Experience</Reveal>
          <div className="timeline">
            {experience.map((e, i) => (
              <Reveal key={i} delay={i * 80} className="t-item">
                <span className="t-dot bg-pink" />
                <div className="card">
                  <span className="t-period">{e.period}</span>
                  <h3>{e.role}</h3>
                  <p className="muted">{e.org}</p>
                  <ul>{e.points.map((p, j) => <li key={j}>{p}</li>)}</ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <div>
          <Reveal as="h2" className="col-title">🎓 Education</Reveal>
          <div className="timeline">
            {education.map((e, i) => (
              <Reveal key={i} delay={i * 80} className="t-item">
                <span className="t-dot bg-teal" />
                <div className="card">
                  <span className="t-period">{e.period}</span>
                  <h3>{e.degree}</h3>
                  <p className="muted">{e.school}</p>
                  {e.note && <p>{e.note}</p>}
                </div>
              </Reveal>
            ))}
          </div>
          {certifications.length > 0 && (
            <>
              <Reveal as="h2" className="col-title">🏅 Certifications</Reveal>
              <div className="card">
                <ul className="cert-list">
                  {certifications.map((c) => (
                    <li key={c.name}>
                      {c.url ? <a className="link" href={c.url} target="_blank" rel="noreferrer">{c.name}</a> : c.name}
                      <span className="muted"> · {c.issuer} · {c.year}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
          <Reveal className="card card-purple cta-mini">
            <h3>Want the details?</h3>
            <p>Happy to walk you through any project or share references.</p>
            <Link to="/contact" className="btn btn-yellow">Get in touch</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
