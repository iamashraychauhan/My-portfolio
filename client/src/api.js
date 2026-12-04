const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export async function api(path, { method = 'GET', body, token } = {}) {
  const res = await fetch(`${BASE}/api${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || 'Something went wrong');
    err.status = res.status;
    throw err;
  }
  return data;
}

// Tiny in-memory cache so moving between pages doesn't refetch GitHub data
const memo = new Map();
export function cached(path) {
  if (!memo.has(path)) {
    memo.set(
      path,
      api(path).catch((e) => {
        memo.delete(path);
        throw e;
      })
    );
  }
  return memo.get(path);
}

export const LANG_COLORS = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5', HTML: '#e34c26', CSS: '#663399',
  Java: '#b07219', 'C++': '#f34b7d', C: '#555555', PHP: '#4F5D95', Shell: '#89e051', Dockerfile: '#384d54',
  SCSS: '#c6538c', Vue: '#41b883', Go: '#00ADD8', Kotlin: '#A97BFF', Dart: '#00B4AB', 'Jupyter Notebook': '#DA5B0B',
};
export const langColor = (l) => LANG_COLORS[l] || '#9a8fb5';

export const prettyName = (name) =>
  name.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim().replace(/\b\w/g, (c) => c.toUpperCase());

export const timeAgo = (date) => {
  const s = (Date.now() - new Date(date).getTime()) / 1000;
  const units = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
  for (const [u, n] of units) {
    const v = Math.floor(s / n);
    if (v >= 1) return `${v} ${u}${v > 1 ? 's' : ''} ago`;
  }
  return 'just now';
};
