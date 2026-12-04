import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { marked } from 'marked';
import DOMPurify from 'dompurify';
import { cached, langColor, prettyName, timeAgo } from '../api';
import { featureFor } from '../components/useRepos';

// Render a README safely, fixing relative image/link paths so they point at GitHub
function renderReadme(md, owner, repo, branch) {
  const html = DOMPurify.sanitize(marked.parse(md || '', { gfm: true }));
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html');
  const isRelative = (u) => u && !/^(https?:|mailto:|#|data:)/i.test(u);
  doc.querySelectorAll('img').forEach((img) => {
    const src = img.getAttribute('src');
    if (isRelative(src)) img.setAttribute('src', `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${src.replace(/^\.?\//, '')}`);
    img.setAttribute('loading', 'lazy');
  });
  doc.querySelectorAll('a').forEach((a) => {
    const href = a.getAttribute('href');
    if (isRelative(href)) a.setAttribute('href', `https://github.com/${owner}/${repo}/blob/${branch}/${href.replace(/^\.?\//, '')}`);
    if (!href?.startsWith('#')) {
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noreferrer');
    }
  });
  return doc.body.firstChild.innerHTML;
}

export default function ProjectDetail() {
  const { name } = useParams();
  const [repo, setRepo] = useState(null);
  const [error, setError] = useState('');
  const feature = featureFor(name);

  useEffect(() => {
    setRepo(null);
    setError('');
    cached(`/github/repos/${encodeURIComponent(name)}`)
      .then((r) => {
        setRepo(r);
        document.title = `${feature?.title || prettyName(r.name)} · Projects`;
      })
      .catch((e) => setError(e.message));
  }, [name, feature]);

  const readme = useMemo(
    () => (repo?.readme ? renderReadme(repo.readme, repo.owner, repo.name, repo.defaultBranch || 'main') : ''),
    [repo]
  );

  const langs = useMemo(() => {
    const entries = Object.entries(repo?.languages || {});
    const total = entries.reduce((s, [, v]) => s + v, 0) || 1;
    return entries.map(([l, v]) => ({ l, pct: (v / total) * 100 })).sort((a, b) => b.pct - a.pct);
  }, [repo]);

  if (error) {
    return (
      <section className="wrap page-head center">
        <h1>Project not found 🤔</h1>
        <p className="lead">{error}</p>
        <Link to="/projects" className="btn btn-pink">Back to projects</Link>
      </section>
    );
  }

  if (!repo) {
    return (
      <section className="wrap page-head">
        <div className="skeleton line w40" style={{ height: 50 }} />
        <div className="skeleton line w80" />
        <div className="skeleton block" />
      </section>
    );
  }

  const title = feature?.title || prettyName(repo.name);
  const live = feature?.live || repo.homepage;

  return (
    <>
      <section className="wrap page-head">
        <Link to="/projects" className="back">← All projects</Link>
        <h1>{title}</h1>
        <p className="lead">{feature?.blurb || repo.description || 'No description yet.'}</p>
        <div className="row">
          <a href={repo.url} target="_blank" rel="noreferrer" className="btn">View code on GitHub ↗</a>
          {live && <a href={live} target="_blank" rel="noreferrer" className="btn btn-teal">Open live site ↗</a>}
        </div>
      </section>

      <section className="wrap detail-grid">
        <aside className="detail-side">
          <div className="card card-yellow">
            <h3>Quick facts</h3>
            <ul className="facts">
              <li><span>Stars</span><b>★ {repo.stars}</b></li>
              <li><span>Forks</span><b>{repo.forks}</b></li>
              <li><span>Created</span><b>{new Date(repo.createdAt).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</b></li>
              <li><span>Last update</span><b>{timeAgo(repo.updatedAt)}</b></li>
            </ul>
          </div>
          {langs.length > 0 && (
            <div className="card">
              <h3>Languages</h3>
              <div className="lang-bar">
                {langs.map(({ l, pct }) => <span key={l} style={{ width: `${pct}%`, background: langColor(l) }} title={`${l} ${pct.toFixed(1)}%`} />)}
              </div>
              <ul className="lang-list">
                {langs.map(({ l, pct }) => (
                  <li key={l}><i style={{ background: langColor(l) }} />{l}<span>{pct.toFixed(1)}%</span></li>
                ))}
              </ul>
            </div>
          )}
          {(feature?.stack || repo.topics?.length > 0) && (
            <div className="card card-teal">
              <h3>Built with</h3>
              <div className="chips">{(feature?.stack || repo.topics).map((t) => <span key={t} className="chip">{t}</span>)}</div>
            </div>
          )}
        </aside>

        <article className="card readme">
          {readme ? (
            <div className="markdown" dangerouslySetInnerHTML={{ __html: readme }} />
          ) : (
            <div className="empty">
              <h3>No README yet</h3>
              <p>Add a README.md to this repository on GitHub and it will appear here automatically.</p>
            </div>
          )}
        </article>
      </section>
    </>
  );
}
