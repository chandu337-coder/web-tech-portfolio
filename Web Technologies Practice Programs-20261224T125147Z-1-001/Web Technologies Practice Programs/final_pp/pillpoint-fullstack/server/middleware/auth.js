const jwt = require('jsonwebtoken');
const { db } = require('../database/db');

const JWT_SECRET = process.env.JWT_SECRET || 'pillpoint_dev_jwt_secret_change_in_production';

function signToken(user, rememberMe = false) {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: rememberMe ? '30d' : '7d' }
  );
}

function getUserFromHeader(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  if (!token) return null;
  const payload = jwt.verify(token, JWT_SECRET);
  const user = db.prepare(
    'SELECT id, name, email, mobile, dob, role, is_active, created_at FROM users WHERE id = ?'
  ).get(payload.id);
  if (!user || !user.is_active) return null;
  return user;
}

function requireAuth(req, res, next) {
  try {
    const user = getUserFromHeader(req);
    if (!user) {
      return res.status(401).json({ error: 'Please sign in to continue.' });
    }
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Your session has expired. Please sign in again.' });
  }
}

function optionalAuth(req, res, next) {
  try {
    req.user = getUserFromHeader(req);
  } catch {
    req.user = null;
  }
  next();
}

function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin authorization is required to access this resource.' });
  }
  next();
}

module.exports = { signToken, requireAuth, optionalAuth, requireAdmin };
