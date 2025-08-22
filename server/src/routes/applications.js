import { Router } from 'express';
import { pool } from '../db.js';
import { authRequired } from '../middleware/auth.js';

const router = Router();

router.post('/:jobId/apply', authRequired, async (req, res) => {
  const userId = req.user.id;
  const jobId = req.params.jobId;
  const [existing] = await pool.query('SELECT id FROM applications WHERE user_id=? AND job_id=?', [userId, jobId]);
  if (existing.length) return res.status(409).json({ error: 'Already applied' });
  await pool.query('INSERT INTO applications (user_id, job_id, status) VALUES (?, ?, ?)', [userId, jobId, 'Applied']);
  res.json({ ok: true });
});

router.get('/me', authRequired, async (req, res) => {
  const userId = req.user.id;
  const [rows] = await pool.query(`
    SELECT a.*, j.title, j.company, j.location
    FROM applications a
    JOIN jobs j ON j.id = a.job_id
    WHERE a.user_id = ?
    ORDER BY a.applied_at DESC
  `, [userId]);
  res.json(rows);
});

export default router;
