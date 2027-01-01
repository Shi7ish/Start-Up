import 'dotenv/config'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { timingSafeEqual } from 'node:crypto'
import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import rateLimit from 'express-rate-limit'
import Enquiry from './Enquiry.js'

const { PORT = 5000, MONGODB_URI, ADMIN_KEY, CLIENT_ORIGIN } = process.env
const app = express()
app.set('trust proxy', 1)
if (CLIENT_ORIGIN) app.use(cors({ origin: CLIENT_ORIGIN }))
app.use(express.json({ limit: '10kb' }))

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20 })
const dbReady = (req, res, next) =>
  mongoose.connection.readyState === 1 ? next() : res.status(503).json({ error: 'Database unavailable' })

app.post('/api/enquiries', limiter, async (req, res, next) => {
  const { name, phone, eventType, date, guests } = req.body ?? {}
  const doc = new Enquiry({ name, phone, eventType, date, guests })
  const invalid = doc.validateSync()
  if (invalid) return res.status(400).json({ error: invalid.message })
  dbReady(req, res, async () => {
    try { await doc.save(); res.status(201).json({ ok: true }) } catch (e) { next(e) }
  })
})

const isAdmin = (key = '') => {
  const a = Buffer.from(key), b = Buffer.from(ADMIN_KEY ?? '')
  return b.length > 0 && a.length === b.length && timingSafeEqual(a, b)
}

app.get('/api/enquiries', limiter, (req, res, next) => {
  if (!isAdmin(req.get('x-admin-key'))) return res.status(401).json({ error: 'Unauthorized' })
  dbReady(req, res, async () => {
    try { res.json(await Enquiry.find().sort({ createdAt: -1 }).limit(100)) } catch (e) { next(e) }
  })
})

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../client/dist')
app.use(express.static(dist))

if (MONGODB_URI) mongoose.connect(MONGODB_URI).catch((e) => console.error('MongoDB:', e.message))
else console.warn('MONGODB_URI not set: enquiries will not be saved')

app.listen(PORT, () => console.log(`http://localhost:${PORT}`))
