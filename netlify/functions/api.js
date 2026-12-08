// Netlify Function entry: runs the Express API for /api/*
import serverless from 'serverless-http';
import app from '../../server/src/app.js';

const PREFIX = '/.netlify/functions/api';
export const handler = serverless(app, {
  request(req) {
    // Netlify can pass either the original /api/... path or the function path; normalise to /api/...
    if (req.url.startsWith(PREFIX)) req.url = '/api' + req.url.slice(PREFIX.length);
  },
});
