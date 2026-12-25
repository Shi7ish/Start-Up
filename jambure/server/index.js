import 'dotenv/config';
import express from 'express';
import rateLimit from 'express-rate-limit';
import { timingSafeEqual } from 'node:crypto';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mongoose from 'mongoose';
import Appointment from './models/Appointment.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(here, '..', 'client', 'dist');

const app = express();
if (process.env.TRUST_PROXY === '1') app.set('trust proxy', 1);
app.use(express.json({ limit: '10kb' }));

const todayInIndia = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
const clean = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: { error: 'Too many requests. Please call the clinic instead.' },
});

app.post('/api/appointments', limiter, async (req, res) => {
  const body = req.body ?? {};
  if (body.website) return res.status(201).json({ ok: true }); // spam trap

  const name = clean(body.name, 60);
  const phone = clean(body.phone, 20).replace(/[\s-]/g, '');
  const date = clean(body.date, 10);
  const concern = clean(body.concern, 60);
  const note = clean(body.note, 300);

  if (name.length < 2) return res.status(400).json({ error: 'Please enter your name.' });
  if (!/^(\+91|0)?[6-9]\d{9}$/.test(phone))
    return res.status(400).json({ error: 'Please enter a valid 10-digit mobile number.' });

  const day = new Date(`${date}T00:00:00Z`);
  const realDate = !Number.isNaN(day.getTime()) && day.toISOString().startsWith(date);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !realDate || date < todayInIndia())
    return res.status(400).json({ error: 'Please choose today or a later date.' });
  if (day.getUTCDay() === 0)
    return res.status(400).json({ error: 'We are closed on Sundays. Please pick another day.' });

  await Appointment.create({ name, phone, date, concern, note });
  res.status(201).json({ ok: true });
});

// Staff only:  curl -H "x-admin-key: YOUR_KEY" http://localhost:5000/api/appointments
app.get('/api/appointments', limiter, async (req, res) => {
  const expected = Buffer.from(process.env.ADMIN_KEY ?? '');
  const given = Buffer.from(req.get('x-admin-key') ?? '');
  if (!expected.length || expected.length !== given.length || !timingSafeEqual(expected, given))
    return res.status(401).json({ error: 'Not allowed' });
  res.json(await Appointment.find().sort({ createdAt: -1 }).limit(200).lean());
});

app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found' }));

if (existsSync(dist)) app.use(express.static(dist));

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status ?? 500).json({ error: 'Something went wrong. Please call the clinic.' });
});

if (!process.env.MONGODB_URI) {
  console.error('MONGODB_URI is missing. Copy server/.env.example to server/.env and fill it in.');
  process.exit(1);
}
try {
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
  console.log('MongoDB connected');
} catch (err) {
  console.error('Could not connect to MongoDB:', err.message);
  process.exit(1);
}

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
