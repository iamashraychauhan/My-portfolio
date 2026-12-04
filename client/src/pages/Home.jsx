import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { cached } from '../api';
import { featured, profile, services, techStrip } from '../data/profile';
import Typewriter from '../components/Typewriter';
import Reveal from '../components/Reveal';
import Socials from '../components/Socials';
import ProjectCard, { ProjectSkeleton } from '../components/ProjectCard';
import useRepos, { featureFor } from '../components/useRepos';

export default function Home() {
  const [gh, setGh] = useState(null);
  const { repos, loading, error } = useRepos();

  useEffect(() => {
    cached('/github/profile').then(setGh).catch(() => {});
  }, []);

  const photo = profile.photo || gh?.avatar;
  const featuredNames = featured.map((f) => f.repo);
  const highlight = [
    ...repos.filter((r) => featuredNames.includes(r.name)),
    ...repos.filter((r) => !featuredNames.includes(r.name)),
  ].slice(0, 3);
  const languages = new Set(repos.map((r) => r.language).filter(Boolean));

  return (
    <>
      {/* HERO */}
      <section className="hero wrap">
        <div className="hero-copy">
          <span className="pill"><span className="pulse" /> {profile.availability}</span>
          <h1>
            Hey, I'm{' '}
            <span className="nowrap">
              <span className="hl hl-yellow">{profile.firstName}</span>
              <span className="wave">👋</span>
            </span>
            <br />
            <Typewriter words={profile.roles} />
          </h1>
          <p className="lead">{profile.tagline}</p>
          <div className="row">
            <Link to="/projects" className="btn btn-pink big">See my work →</Link>
            <Link to="/contact" className="btn big btn-ghost">Contact me</Link>
          </div>
          <Socials big />
        </div>

        <div className="hero-art">
          <div className="avatar-wrap">
            <div className="avatar-ring" />
            {photo ? (
              <img src={photo} alt={profile.name} className="avatar" />
            ) : (
              <div className="avatar avatar-fallback">{profile.firstName[0]}</div>
            )}
            <span className="float-sticker fs1">⚛️ React</span>
            <span className="float-sticker fs2">🟢 Node.js</span>
            <span className="float-sticker fs3">🐍 Python</span>
            <span className="float-sticker fs4">🍃 MongoDB</span>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="wrap stats">
        <Reveal className="stat card card-yellow"><b>{gh?.publicRepos ?? (repos.length || '—')}</b><span>Public repos</span></Reveal>
        <Reveal delay={80} className="stat card card-teal"><b>{languages.size || '—'}</b><span>Languages used</span></Reveal>
        <Reveal delay={160} className="stat card card-pink"><b>{gh?.followers ?? '—'}</b><span>GitHub followers</span></Reveal>
        <Reveal delay={240} className="stat card card-purple"><b>{gh?.createdAt ? new Date().getFullYear() - new Date(gh.createdAt).getFullYear() || 1 : '—'}+</b><span>Years on GitHub</span></Reveal>
      </section>

      {/* MARQUEE */}
      <section className="marquee" aria-label="Technologies">
        <div className="marquee-track">
          {[...techStrip, ...techStrip].map((t, i) => (
            <span key={i} className="marquee-item">{t} <span className="star">✦</span></span>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="wrap section">
        <Reveal className="section-head">
          <span className="kicker">What I do</span>
          <h2>From idea to <span className="hl hl-pink">live link</span></h2>
        </Reveal>
        <div className="grid-4">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 80} className={`card service card-${s.color}`}>
              <span className="service-icon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="wrap section">
        <Reveal className="section-head row-between">
          <div>
            <span className="kicker">Selected work</span>
            <h2>Things I've <span className="hl hl-teal">built</span></h2>
          </div>
          <Link to="/projects" className="btn btn-ghost">All projects →</Link>
        </Reveal>
        {error && (
          <p className="note">
            Couldn't load projects from GitHub right now ({error}).{' '}
            <a className="link" href={profile.socials.github} target="_blank" rel="noreferrer">View them on GitHub ↗</a>
          </p>
        )}
        <div className="grid-3">
          {loading
            ? [0, 1, 2].map((i) => <ProjectSkeleton key={i} />)
            : highlight.map((r, i) => <ProjectCard key={r.name} repo={r} feature={featureFor(r.name)} index={i} />)}
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="wrap section">
        <Reveal className="card teaser card-blue">
          <div>
            <span className="kicker">A little about me</span>
            <h2>I love building things that people actually use.</h2>
            <p>Curious, hands-on and always shipping. Read my story, the tools I use and where I'm heading next.</p>
          </div>
          <div className="row">
            <Link to="/about" className="btn">My story</Link>
            <Link to="/skills" className="btn btn-yellow">My skills</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
