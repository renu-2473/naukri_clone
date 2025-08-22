import { Router } from 'express';
import { pool } from '../db.js';
import { authRequired } from '../middleware/auth.js';

const router = Router();

router.get('/me', authRequired, async (req, res) => {
  const userId = req.user.id;
  const [profiles] = await pool.query('SELECT * FROM profiles WHERE user_id = ?', [userId]);
  const profile = profiles[0] || null;

  const [skills] = await pool.query('SELECT * FROM skills WHERE profile_id = ?', [profile?.id || 0]);
  const [edu] = await pool.query('SELECT * FROM education WHERE profile_id = ?', [profile?.id || 0]);
  const [exp] = await pool.query('SELECT * FROM experience WHERE profile_id = ?', [profile?.id || 0]);

  res.json({ profile, skills, education: edu, experience: exp });
});

router.post('/me', authRequired, async (req, res) => {
  const userId = req.user.id;
  const { headline, location, resume_url, about_me } = req.body;

  const [existing] = await pool.query('SELECT id FROM profiles WHERE user_id = ?', [userId]);
  if (existing.length) {
    await pool.query(
      'UPDATE profiles SET headline=?, location=?, resume_url=?, about_me=? WHERE user_id=?',
      [headline, location, resume_url, about_me, userId]
    );
  } else {
    await pool.query(
      'INSERT INTO profiles (user_id, headline, location, resume_url, about_me, profile_strength) VALUES (?, ?, ?, ?, ?, ?)',
      [userId, headline, location, resume_url, about_me, 50]
    );
  }
  res.json({ ok: true });
});

export default router;
