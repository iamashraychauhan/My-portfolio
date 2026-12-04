# Ashray Chauhan — Portfolio

A colourful, multi-page personal portfolio with a real backend.

**Stack:** React 18 + Vite + React Router · Node.js + Express · MongoDB · GitHub REST API

## Pages
| Page | What it shows |
|---|---|
| `/` Home | Hero with typing animation, GitHub stats, tech marquee, services, featured projects |
| `/about` | Story, photo (or GitHub avatar), fun facts, toolbox |
| `/projects` | **All public repos, fetched live from GitHub**: search, language filter, sorting, featured first |
| `/projects/:name` | Project details: languages bar, stars, dates, links and the repo's **README rendered on the page** |
| `/skills` | Grouped skills with animated level bars |
| `/resume` | Experience and education timeline, certifications, resume download |
| `/contact` | Contact form saved to MongoDB (with spam honeypot and rate limit) |
| `/admin` | Password-protected inbox to read, mark and delete contact messages (not linked in the menu) |

## Personalise it
Edit **one file: `client/src/data/profile.js`**. Everything marked ✏️ is a placeholder:
email, phone, LinkedIn, location, bio, skills, experience, education, featured projects and live links.

- **Photo:** put `me.jpg` in `client/public/` and set `photo: '/me.jpg'`. If you leave it empty, your GitHub avatar is used.
- **Resume:** put `resume.pdf` in `client/public/` and set `resumeUrl: '/resume.pdf'`.
- **New projects** appear automatically as soon as you push them to GitHub. To pin one at the top, add it to `featured`.
- **Better project cards:** add a description and topics to each repo on GitHub (click ⚙️ next to "About" on the repo page).

## Run locally
```bash
npm install
npm run install-all
copy server\.env.example server\.env      # Windows  (cp on Mac/Linux)
npm run dev
```
Open http://localhost:5173. The GitHub pages work without a database. The contact form and `/admin` need `MONGO_URI`.

## Environment variables (server)
| Key | Needed for | Example |
|---|---|---|
| `GITHUB_USERNAME` | Projects | `iamashraychauhan` |
| `GITHUB_TOKEN` | Optional: raises the GitHub API limit | a token with no scopes |
| `MONGO_URI` | Contact form and inbox | MongoDB Atlas string ending in `/portfolio?...` |
| `ADMIN_PASSWORD` | `/admin` inbox | anything secret |
| `JWT_SECRET` | `/admin` sessions | long random text |

## Deploy (free)
**Vercel (recommended):** import the GitHub repo, add the environment variables above, and deploy. `vercel.json` handles the build and the API.

**Render:** create a Web Service from the repo:
- Build command: `npm install && npm run build`
- Start command: `npm start`
- Add the same environment variables. Do not set `NODE_ENV`.

You can reuse your existing MongoDB Atlas cluster. Just change the database name in the URI to `portfolio`.
