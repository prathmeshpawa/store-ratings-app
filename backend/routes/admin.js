// backend/routes/admin.js
const express = require('express');
const router = express.Router();
const pool = require('../db');
const bcrypt = require('bcryptjs');
const { body, validationResult } = require('express-validator');
// const { authRequired } = require('../middlewares/auth');
// const authorize = require('../middlewares/authorize');

// 🛑 Temporarily disable admin auth for debugging
// router.use(authRequired, authorize('admin'));

// ========================
// Dashboard counts
// ========================
router.get('/dashboard', async (req, res) => {
  try {
    const [[{ usersCount }]] = await pool.query('SELECT COUNT(*) AS usersCount FROM users');
    const [[{ storesCount }]] = await pool.query('SELECT COUNT(*) AS storesCount FROM stores');
    const [[{ ratingsCount }]] = await pool.query('SELECT COUNT(*) AS ratingsCount FROM ratings');
    res.json({
      totalUsers: usersCount,
      totalStores: storesCount,
      totalRatings: ratingsCount
    });
  } catch (err) {
    console.error('Dashboard error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ========================
// Create a user (admin can set role)
// ========================
router.post(
  '/users',
  [
    body('name').isLength({ min: 2, max: 60 }).withMessage('Name must be 2–60 chars'),
    body('email').isEmail().withMessage('Valid email required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('role').optional().isIn(['admin', 'user', 'owner']).withMessage('Invalid role')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: errors.array()
      });
    }
    try {
      const { name, email, password, address, role } = req.body;
      const [exists] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
      if (exists.length) {
        return res.status(400).json({ message: 'Email already exists' });
      }
      const hash = await bcrypt.hash(password, 10);
      const [result] = await pool.query(
        'INSERT INTO users (name, email, password, address, role) VALUES (?,?,?,?,?)',
        [name, email, hash, address || null, role || 'user']
      );
      res.status(201).json({ message: 'User created successfully', id: result.insertId });
    } catch (err) {
      console.error('Error creating user:', err);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// ========================
// List users (simple)
// ========================
router.get('/users', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, name, email, address, role, created_at
       FROM users
       ORDER BY created_at DESC`
    );
    res.json({ rows, total: rows.length });
  } catch (err) {
    console.error('List users error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ========================
// Create store
// ========================
router.post(
  '/stores',
  [body('name').notEmpty().withMessage('Store name is required')],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: 'Validation failed', errors: errors.array() });
    }
    try {
      const { name, email, address, owner_id } = req.body;
      const [result] = await pool.query(
        'INSERT INTO stores (name, email, address, owner_id) VALUES (?,?,?,?)',
        [name, email || null, address || null, owner_id || null]
      );
      res.status(201).json({ message: 'Store created', id: result.insertId });
    } catch (err) {
      console.error('Create store error:', err);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// ========================
// List stores (with avg rating)
// ========================
router.get('/stores', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `
      SELECT s.id, s.name, s.email, s.address,
        IFNULL(ROUND((SELECT AVG(r.rating) FROM ratings r WHERE r.store_id = s.id), 2), 0) AS avgRating,
        IFNULL((SELECT COUNT(*) FROM ratings r WHERE r.store_id = s.id), 0) AS totalRatings
      FROM stores s
      ORDER BY s.created_at DESC
      `
    );
    res.json({ rows, total: rows.length });
  } catch (err) {
    console.error('List stores error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
