import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { cached } from '../api';
import { about, profile, techStrip } from '../data/profile';
import Reveal from '../components/Reveal';
import PageHead from '../components/PageHead';

export default function About() {
  const [gh, setGh] = useState(null);
  useEffect(() => {
    cached('/github/profile').then(setGh).catch(() => {});
  }, []);
  const photo = profile.photo || gh?.avatar;

  return (
    <>
      <PageHead kicker="About me" title={<>The person behind <span className="hl hl-pink">the code</span></>} />
      <section className="wrap about-grid">
        <Reveal className="about-photo">
          <div className="polaroid">
            {photo ? <img src={photo} alt={profile.name} /> : <div className="avatar-fallback square">{profile.firstName[0]}</div>}
            <span className="polaroid-caption">{profile.name} · {profile.location}</span>
          </div>
          <span className="tape" />
        </Reveal>
        <div className="about-text">
          <Reveal as="p" className="lead">{about.intro}</Reveal>
          {about.paragraphs.map((p, i) => (
            <Reveal as="p" key={i} delay={i * 80}>{p}</Reveal>
          ))}
          <Reveal className="row">
            <Link to="/projects" className="btn btn-pink">See my projects</Link>
            {profile.resumeUrl && <a href={profile.resumeUrl} className="btn btn-ghost" target="_blank" rel="noreferrer">Download resume ↓</a>}
          </Reveal>
        </div>
      </section>

      <section className="wrap section">
        <Reveal className="section-head"><span className="kicker">Fun facts</span><h2>Quick things about me</h2></Reveal>
        <div className="grid-4">
          {about.funFacts.map((f, i) => (
            <Reveal key={f.text} delay={i * 80} className={`card fact card-${['yellow', 'teal', 'pink', 'purple'][i % 4]}`}>
              <span className="fact-emoji">{f.emoji}</span>
              <p>{f.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <Reveal className="section-head"><span className="kicker">Toolbox</span><h2>Tech I work with</h2></Reveal>
        <Reveal className="chips big">
          {techStrip.map((t) => <span key={t} className="chip">{t}</span>)}
        </Reveal>
      </section>
    </>
  );
}
