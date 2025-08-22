import { Router } from 'express';
import { pool } from '../db.js';
import { authRequired } from '../middleware/auth.js';

const router = Router();

router.get('/search', authRequired, async (req, res) => {
  const { q = '', location = '', minSalary = 0, maxSalary = 100000000, type = '' } = req.query;
  const query = `
    SELECT * FROM jobs
    WHERE title LIKE ?
      AND location LIKE ?
      AND (salary_min >= ? OR salary_min IS NULL)
      AND (salary_max <= ? OR salary_max IS NULL)
      AND (job_type LIKE ?)
    ORDER BY posted_at DESC
    LIMIT 100
  `;
  const [rows] = await pool.query(query, [`%${q}%`, `%${location}%`, Number(minSalary), Number(maxSalary), `%${type}%`]);
  res.json(rows);
});

router.get('/:id', authRequired, async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM jobs WHERE id = ?', [req.params.id]);
  if (!rows.length) return res.status(404).json({ error: 'Job not found' });
  res.json(rows[0]);
});

export default router;
