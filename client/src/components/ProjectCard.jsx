import { Link } from 'react-router-dom';
import { langColor, prettyName, timeAgo } from '../api';

const COLORS = ['pink', 'purple', 'teal', 'yellow', 'blue', 'orange'];

export default function ProjectCard({ repo, feature, index = 0 }) {
  const color = feature?.color || COLORS[index % COLORS.length];
  const title = feature?.title || prettyName(repo.name);
  const blurb = feature?.blurb || repo.description || 'A project from my GitHub. Click to read more.';
  const stack = feature?.stack || repo.topics?.slice(0, 4) || [];
  const live = feature?.live || repo.homepage;

  return (
    <article className={`card project-card tilt-${index % 3}`}>
      <Link to={`/projects/${repo.name}`} className={`project-art art-${color}`} aria-label={`Open ${title}`}>
        <span className="art-initial">{title.replace(/[^A-Za-z0-9]/g, '').charAt(0) || '★'}</span>
        <span className="art-shape s1" />
        <span className="art-shape s2" />
        {feature && <span className="sticker">★ Featured</span>}
      </Link>
      <div className="project-body">
        <h3><Link to={`/projects/${repo.name}`}>{title}</Link></h3>
        <p>{blurb}</p>
        {stack.length > 0 && (
          <div className="chips">
            {stack.map((s) => <span key={s} className="chip">{s}</span>)}
          </div>
        )}
        <div className="project-meta">
          {repo.language && (
            <span className="lang"><i style={{ background: langColor(repo.language) }} />{repo.language}</span>
          )}
          {repo.stars > 0 && <span>★ {repo.stars}</span>}
          {repo.updatedAt && <span className="muted">Updated {timeAgo(repo.updatedAt)}</span>}
        </div>
        <div className="project-actions">
          <Link to={`/projects/${repo.name}`} className="btn btn-sm">Details</Link>
          <a href={repo.url} target="_blank" rel="noreferrer" className="btn btn-sm btn-ghost">GitHub ↗</a>
          {live && <a href={live} target="_blank" rel="noreferrer" className="btn btn-sm btn-teal">Live ↗</a>}
        </div>
      </div>
    </article>
  );
}

export function ProjectSkeleton() {
  return (
    <div className="card project-card skeleton-card">
      <div className="project-art skeleton" />
      <div className="project-body">
        <div className="skeleton line w60" />
        <div className="skeleton line" />
        <div className="skeleton line w80" />
      </div>
    </div>
  );
}
