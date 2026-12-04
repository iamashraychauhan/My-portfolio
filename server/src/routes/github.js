import { Router } from 'express';
import { ah, httpError } from '../middleware/http.js';

// Live data from the public GitHub API, cached in memory so the portfolio stays fast
// and well under GitHub's rate limit. If GitHub is unavailable, the last good copy is served.
const router = Router();
const TTL = 10 * 60 * 1000;
const cache = new Map();
const user = () => process.env.GITHUB_USERNAME || 'iamashraychauhan';

async function gh(path, { raw = false } = {}) {
  const key = `${path}|${raw}`;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < TTL) return hit.data;

  const headers = {
    'User-Agent': 'portfolio-site',
    Accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  let res;
  try {
    res = await fetch(`https://api.github.com${path}`, { headers });
  } catch {
    if (hit) return hit.data;
    throw httpError(502, 'Could not reach GitHub right now');
  }
  if (res.status === 404) throw httpError(404, 'Not found on GitHub');
  if (!res.ok) {
    if (hit) return hit.data;
    throw httpError(502, res.status === 403 || res.status === 429 ? 'GitHub rate limit reached, please try again in a few minutes' : 'GitHub returned an error');
  }
  const data = raw ? await res.text() : await res.json();
  cache.set(key, { at: Date.now(), data });
  return data;
}

const mapRepo = (r) => ({
  name: r.name,
  description: r.description || '',
  language: r.language || null,
  stars: r.stargazers_count,
  forks: r.forks_count,
  topics: r.topics || [],
  homepage: r.homepage || '',
  url: r.html_url,
  createdAt: r.created_at,
  updatedAt: r.pushed_at || r.updated_at,
  fork: r.fork,
  archived: r.archived,
});

router.get(
  '/profile',
  ah(async (req, res) => {
    const u = await gh(`/users/${user()}`);
    res.json({
      login: u.login,
      name: u.name,
      avatar: u.avatar_url,
      bio: u.bio,
      location: u.location,
      blog: u.blog,
      followers: u.followers,
      following: u.following,
      publicRepos: u.public_repos,
      createdAt: u.created_at,
      url: u.html_url,
    });
  })
);

router.get(
  '/repos',
  ah(async (req, res) => {
    const repos = await gh(`/users/${user()}/repos?per_page=100&sort=pushed`);
    res.set('Cache-Control', 'public, max-age=300');
    res.json(repos.filter((r) => !r.fork).map(mapRepo));
  })
);

router.get(
  '/repos/:name',
  ah(async (req, res) => {
    const { name } = req.params;
    if (!/^[\w.-]{1,100}$/.test(name)) throw httpError(400, 'Invalid repository name');
    const base = `/repos/${user()}/${name}`;
    const [repo, languages, readme] = await Promise.all([
      gh(base),
      gh(`${base}/languages`).catch(() => ({})),
      gh(`${base}/readme`, { raw: true }).catch(() => null),
    ]);
    res.json({ ...mapRepo(repo), owner: user(), defaultBranch: repo.default_branch, languages, readme });
  })
);

export default router;
