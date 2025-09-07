// backend/middlewares/auth.js
const jwt = require('jsonwebtoken');
require('dotenv').config();

function authRequired(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: 'No token provided' });
  const token = auth.split(' ')[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.id, role: payload.role, email: payload.email };
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
}

function authOptional(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return next();
  try {
    const token = auth.split(' ')[1];
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.id, role: payload.role, email: payload.email };
  } catch (err) {
    // ignore invalid token
  }
  next();
}

module.exports = { authRequired, authOptional };
