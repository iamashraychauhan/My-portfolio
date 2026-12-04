import { Router } from 'express';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import Message from '../models/Message.js';
import { ah, httpError, requireAdmin, requireDB, secret } from '../middleware/http.js';

const router = Router();

const safeEqual = (a, b) => {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

router.post('/login', (req, res, next) => {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return next(httpError(503, 'Admin is disabled: set ADMIN_PASSWORD on the server'));
  if (!safeEqual(req.body?.password || '', expected)) return next(httpError(401, 'Wrong password'));
  res.json({ token: jwt.sign({ role: 'admin' }, secret(), { expiresIn: '12h' }) });
});

router.use(requireAdmin, requireDB);

router.get(
  '/messages',
  ah(async (req, res) => {
    const messages = await Message.find().sort({ createdAt: -1 }).limit(500);
    res.json({ messages, unread: messages.filter((m) => !m.read).length });
  })
);

router.patch(
  '/messages/:id',
  ah(async (req, res) => {
    const msg = await Message.findByIdAndUpdate(req.params.id, { read: !!req.body.read }, { new: true });
    if (!msg) throw httpError(404, 'Message not found');
    res.json(msg);
  })
);

router.delete(
  '/messages/:id',
  ah(async (req, res) => {
    const msg = await Message.findByIdAndDelete(req.params.id);
    if (!msg) throw httpError(404, 'Message not found');
    res.json({ ok: true });
  })
);

export default router;
