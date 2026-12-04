import { useMemo, useState } from 'react';
import { profile } from '../data/profile';
import PageHead from '../components/PageHead';
import ProjectCard, { ProjectSkeleton } from '../components/ProjectCard';
import useRepos, { featureFor } from '../components/useRepos';

export default function Projects() {
  const { repos, loading, error } = useRepos();
  const [lang, setLang] = useState('All');
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('featured');

  const languages = useMemo(() => ['All', ...new Set(repos.map((r) => r.language).filter(Boolean))], [repos]);

  const list = useMemo(() => {
    let out = repos.filter((r) => lang === 'All' || r.language === lang);
    if (q.trim()) {
      const s = q.toLowerCase();
      out = out.filter((r) => [r.name, r.description, ...(r.topics || [])].join(' ').toLowerCase().includes(s));
    }
    if (sort === 'recent') out = [...out].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    if (sort === 'stars') out = [...out].sort((a, b) => b.stars - a.stars);
    if (sort === 'name') out = [...out].sort((a, b) => a.name.localeCompare(b.name));
    return out;
  }, [repos, lang, q, sort]);

  return (
    <>
      <PageHead kicker="Projects" title={<>Everything I've <span className="hl hl-teal">shipped</span></>}>
        Pulled live from my GitHub, so this page is always up to date. Click any project for its details and README.
      </PageHead>

      <section className="wrap">
        <div className="toolbar card">
          <input className="input" placeholder="🔍 Search projects…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search projects" />
          <select className="input" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort">
            <option value="featured">Featured first</option>
            <option value="recent">Recently updated</option>
            <option value="stars">Most stars</option>
            <option value="name">A → Z</option>
          </select>
        </div>
        <div className="filter-row">
          {languages.map((l) => (
            <button key={l} className={`filter ${lang === l ? 'on' : ''}`} onClick={() => setLang(l)}>{l}</button>
          ))}
        </div>

        {error && (
          <div className="card note-card">
            <h3>GitHub is taking a nap 😴</h3>
            <p>{error}</p>
            <a className="btn" href={profile.socials.github} target="_blank" rel="noreferrer">Open my GitHub ↗</a>
          </div>
        )}

        <div className="grid-3">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <ProjectSkeleton key={i} />)
            : list.map((r, i) => <ProjectCard key={r.name} repo={r} feature={featureFor(r.name)} index={i} />)}
        </div>
        {!loading && !error && list.length === 0 && <p className="empty">No projects match that search.</p>}
      </section>
    </>
  );
}
