import jwt from 'jsonwebtoken';
import { connectDB } from '../config/db.js';

export const ah = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
export const httpError = (status, message) => Object.assign(new Error(message), { status });

export const secret = () => process.env.JWT_SECRET || 'dev-secret';

export const requireDB = ah(async (req, res, next) => {
  try {
    await connectDB();
  } catch (err) {
    throw httpError(503, 'Database is not reachable right now. Please try again later.');
  }
  next();
});

export const requireAdmin = (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  try {
    const payload = jwt.verify(token, secret());
    if (payload.role !== 'admin') throw new Error();
    next();
  } catch {
    next(httpError(401, 'Please sign in to the admin area'));
  }
};

export const notFound = (req, res, next) => next(httpError(404, `Not found: ${req.originalUrl}`));

// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message || 'Server error';
  if (err.name === 'CastError') {
    status = 404;
    message = 'Not found';
  }
  if (err.name === 'ValidationError') {
    status = 400;
    message = Object.values(err.errors).map((e) => e.message).join(', ');
  }
  if (status >= 500) console.error(err);
  res.status(status).json({ message });
};
