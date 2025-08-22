import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';
import { config } from './config.js';
import { ping } from './db.js';

import authRoutes from './routes/auth.js';
import profileRoutes from './routes/profile.js';
import jobsRoutes from './routes/jobs.js';
import applicationsRoutes from './routes/applications.js';
import savedRoutes from './routes/saved.js';
import alertsRoutes from './routes/alerts.js';

const app = express();

// ✅ Allow both Vite (5173) & CRA (3000) frontends
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:3000"],
  credentials: true
}));

app.use(express.json());
app.use(morgan('dev'));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use('/uploads', express.static(path.join(__dirname, '..', config.uploadDir)));

// Health check
app.get('/api/health', async (req, res) => {
  try {
    const ok = await ping();
    res.json({ ok });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/jobs', jobsRoutes);
app.use('/api/applications', applicationsRoutes);
app.use('/api/saved', savedRoutes);
app.use('/api/alerts', alertsRoutes);

// 404
app.use((req, res) => res.status(404).json({ error: 'Not found' }));

// Start server
app.listen(config.port, () => {
  console.log(`✅ Server listening on http://localhost:${config.port}`);
});
