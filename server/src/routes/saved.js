import { Router } from 'express';
import { pool } from '../db.js';
import { authRequired } from '../middleware/auth.js';

const router = Router();

router.post('/:jobId/save', authRequired, async (req, res) => {
  const userId = req.user.id;
  const jobId = req.params.jobId;
  const [existing] = await pool.query('SELECT id FROM saved_jobs WHERE user_id=? AND job_id=?', [userId, jobId]);
  if (existing.length) return res.status(200).json({ ok: true }); // idempotent
  await pool.query('INSERT INTO saved_jobs (user_id, job_id) VALUES (?, ?)', [userId, jobId]);
  res.json({ ok: true });
});

router.get('/me', authRequired, async (req, res) => {
  const userId = req.user.id;
  const [rows] = await pool.query(`
    SELECT s.*, j.title, j.company, j.location
    FROM saved_jobs s
    JOIN jobs j ON j.id = s.job_id
    WHERE s.user_id = ?
    ORDER BY s.saved_at DESC
  `, [userId]);
  res.json(rows);
});

export default router;
