import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import githubRoutes from './routes/github.js';
import contactRoutes from './routes/contact.js';
import adminRoutes from './routes/admin.js';
import { errorHandler, notFound } from './middleware/http.js';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.set('trust proxy', 1);
app.use(cors({ origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',') : true }));
app.use(express.json({ limit: '100kb' }));
if (process.env.NODE_ENV !== 'production') app.use(morgan('dev'));

app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api/github', githubRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/admin', adminRoutes);

// Single-server hosting (Render/Docker): serve the built React app. Vercel serves it itself.
const dist = path.resolve(__dirname, '../../client/dist');
if (process.env.NODE_ENV === 'production' && !process.env.VERCEL && !process.env.NETLIFY && !process.env.LAMBDA_TASK_ROOT && fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get(/^\/(?!api).*/, (req, res) => res.sendFile(path.join(dist, 'index.html')));
}

app.use(notFound);
app.use(errorHandler);

export default app;
