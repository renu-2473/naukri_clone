import { Router } from 'express';
import { pool } from '../db.js';
import { authRequired } from '../middleware/auth.js';

const router = Router();

router.get('/me', authRequired, async (req, res) => {
  const userId = req.user.id;
  const [rows] = await pool.query('SELECT * FROM job_alerts WHERE user_id=? ORDER BY created_at DESC', [userId]);
  res.json(rows);
});

router.post('/create', authRequired, async (req, res) => {
  const userId = req.user.id;
  const { keywords = '', location = '', frequency = 'daily' } = req.body;
  await pool.query('INSERT INTO job_alerts (user_id, keywords, location, frequency) VALUES (?, ?, ?, ?)', 
    [userId, keywords, location, frequency]);
  res.json({ ok: true });
});

export default router;
