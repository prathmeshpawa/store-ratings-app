// backend/routes/stores.js
const express = require('express');
const router = express.Router();
const pool = require('../db');
const { authRequired, authOptional } = require('../middlewares/auth');
const authorize = require('../middlewares/authorize');

// public store list (authOptional so userRating can be included if token present)
router.get('/', authOptional, async (req,res) => {
  try {
    const q = req.query.q || '';
    const page = parseInt(req.query.page || '1');
    const size = parseInt(req.query.size || '20');
    const offset = (page-1)*size;

    // build base params
    let params = [];
    let where = 'WHERE 1=1';
    if (q) { where += ' AND (s.name LIKE ? OR s.address LIKE ?)'; params.push(`%${q}%`, `%${q}%`) }

    const userId = req.user ? req.user.id : null;

    // when userId present, add a subquery for userRating
    let userRatingSub = userId ? `,(SELECT rating FROM ratings r2 WHERE r2.store_id = s.id AND r2.user_id = ${pool.escape(userId)}) AS userRating` : ', NULL AS userRating';

    const [rows] = await pool.query(`
      SELECT s.id, s.name, s.email, s.address,
        IFNULL(ROUND((SELECT AVG(r.rating) FROM ratings r WHERE r.store_id = s.id),2),0) AS avgRating,
        IFNULL((SELECT COUNT(*) FROM ratings r WHERE r.store_id = s.id),0) AS totalRatings
        ${userRatingSub}
      FROM stores s
      ${where}
      LIMIT ? OFFSET ?
    `, [...params, size, offset]);

    res.json({ rows, page, size });
  } catch(err){ console.error(err); res.status(500).json({ message:'Server error' }); }
});

// store detail with ratings list
router.get('/:id', async (req,res) => {
  try {
    const id = parseInt(req.params.id);
    const [stores] = await pool.query('SELECT id,name,email,address FROM stores WHERE id = ?', [id]);
    if (!stores.length) return res.status(404).json({ message: 'Store not found' });
    const store = stores[0];
    const [ratings] = await pool.query(`
      SELECT r.id, r.rating, r.comment, r.created_at, u.id as userId, u.name as userName
      FROM ratings r
      JOIN users u ON u.id = r.user_id
      WHERE r.store_id = ?
      ORDER BY r.created_at DESC
    `, [id]);

    const avg = ratings.length ? (ratings.reduce((s, r) => s + r.rating, 0) / ratings.length).toFixed(2) : null;
    res.json({ store, avgRating: avg, ratings });
  } catch(err){ console.error(err); res.status(500).json({ message:'Server error' }); }
});

// submit or update rating (auth required)
router.post('/:id/rate', authRequired, async (req,res) => {
  try {
    const userId = req.user.id;
    const storeId = parseInt(req.params.id);
    const { rating, comment } = req.body;
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) return res.status(400).json({ message: 'Rating must be 1-5' });

    const [exists] = await pool.query('SELECT id FROM ratings WHERE user_id = ? AND store_id = ?', [userId, storeId]);
    if (exists.length) {
      await pool.query('UPDATE ratings SET rating = ?, comment = ? WHERE id = ?', [rating, comment || null, exists[0].id]);
    } else {
      await pool.query('INSERT INTO ratings (user_id, store_id, rating, comment) VALUES (?,?,?,?)', [userId, storeId, rating, comment || null]);
    }

    const [[stats]] = await pool.query('SELECT ROUND(AVG(rating),2) AS avgRating, COUNT(*) AS totalRatings FROM ratings WHERE store_id = ?', [storeId]);
    res.json({ message: 'Rating saved', avgRating: stats.avgRating || 0, totalRatings: stats.totalRatings || 0 });
  } catch(err){ console.error(err); res.status(500).json({ message:'Server error' }); }
});

// owner dashboard: list owner's stores + raters + avg (owner only)
router.get('/owner/dashboard', authRequired, authorize('owner'), async (req,res) => {
  try {
    const ownerId = req.user.id;
    const [stores] = await pool.query('SELECT id,name,address FROM stores WHERE owner_id = ?', [ownerId]);
    const out = [];
    for (const s of stores) {
      const [ratings] = await pool.query(`
        SELECT r.rating, r.comment, r.created_at, u.id AS userId, u.name AS userName, u.email
        FROM ratings r JOIN users u ON u.id = r.user_id
        WHERE r.store_id = ?
        ORDER BY r.created_at DESC
      `, [s.id]);

      const avg = ratings.length ? (ratings.reduce((a,b) => a + b.rating,0)/ratings.length).toFixed(2) : null;
      out.push({ store: s, avgRating: avg, ratings });
    }
    res.json({ stores: out });
  } catch(err){ console.error(err); res.status(500).json({ message:'Server error' }); }
});

module.exports = router;
