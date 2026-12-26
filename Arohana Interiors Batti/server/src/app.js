import express from 'express';
import rateLimit from 'express-rate-limit';
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import Enquiry from './models/Enquiry.js';
import Project from './models/Project.js';

const app = express();
if (process.env.TRUST_PROXY === '1') app.set('trust proxy', 1);
app.use(express.json({ limit: '10kb' }));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: { error: 'Too many enquiries. Please try again in 15 minutes or call us.' },
});

const requireAdmin = (req, res, next) => {
  const key = process.env.ADMIN_KEY;
  const hash = (v) => crypto.createHash('sha256').update(v).digest();
  if (!key || !crypto.timingSafeEqual(hash(req.get('x-admin-key') ?? ''), hash(key))) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
};

app.get('/api/projects', async (req, res) => {
  res.json(await Project.find().sort({ order: 1 }).lean());
});

app.post('/api/enquiries', limiter, async (req, res) => {
  const body = req.body ?? {};
  // Hidden "website" field: people never fill it, simple bots do
  if (body.website) return res.status(201).json({ ok: true });

  // Accept plain strings only, so query objects cannot be passed to MongoDB
  const pick = (k) => (typeof body[k] === 'string' ? body[k] : '');
  await Enquiry.create({
    name: pick('name'),
    phone: pick('phone'),
    projectType: pick('projectType'),
    budgetArea: pick('budgetArea'),
  });
  res.status(201).json({ ok: true });
});

app.get('/api/enquiries', requireAdmin, async (req, res) => {
  res.json(await Enquiry.find().sort({ createdAt: -1 }).limit(200).lean());
});

app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));

// In production, Express also serves the built React app
const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../client/dist');
if (fs.existsSync(dist)) app.use(express.static(dist));

app.use((err, req, res, next) => {
  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: 'Please check your name, phone number and project type.' });
  }
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid request.' });
  console.error(err);
  res.status(500).json({ error: 'Something went wrong. Please call or WhatsApp us.' });
});

export default app;
