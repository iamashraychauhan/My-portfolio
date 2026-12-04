import { Router } from 'express';
import Message from '../models/Message.js';
import { ah, httpError, requireDB } from '../middleware/http.js';

const router = Router();

// Simple in-memory limiter: 5 messages per IP per hour
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 60 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

router.post(
  '/',
  requireDB,
  ah(async (req, res) => {
    const { name, email, subject, budget, message, website } = req.body || {};
    // "website" is a hidden honeypot field: real visitors never fill it in
    if (website) return res.status(201).json({ ok: true });
    if (!name || !email || !message) throw httpError(400, 'Please fill in your name, email and message');
    const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
    if (limited(ip)) throw httpError(429, 'Too many messages, please try again later');
    await Message.create({ name, email, subject, budget, message });
    res.status(201).json({ ok: true });
  })
);

export default router;
