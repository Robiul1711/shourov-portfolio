import cors from 'cors'
import express from 'express'
import { rateLimit } from 'express-rate-limit'
import helmet from 'helmet'
import mongoose from 'mongoose'
import { changePassword, login, requireAdmin } from './auth.js'
import { config } from './config.js'
import { Experience, Message, Project, Service, Settings, Skill } from './models.js'
import { receiveFile, upload, UPLOAD_DIR } from './uploads.js'

const RESOURCES = { projects: Project, skills: Skill, experiences: Experience, services: Service }
const SORT = { order: 1, createdAt: -1 }
const PROTECTED = ['_id', '__v', 'slug', 'key', 'createdAt', 'updatedAt']

const editable = (body) =>
  Object.fromEntries(Object.entries(body ?? {}).filter(([k]) => !PROTECTED.includes(k)))

async function uniqueSlug(title) {
  const base = String(title ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'project'
  let slug = base
  for (let n = 2; await Project.exists({ slug }); n++) slug = `${base}-${n}`
  return slug
}

export const getSettings = () =>
  Settings.findOneAndUpdate({ key: 'site' }, {}, { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true })

const limiter = (minutes, limit, error) =>
  rateLimit({ windowMs: minutes * 60_000, limit, standardHeaders: true, legacyHeaders: false, message: { error } })

export function createApp() {
  const app = express()
  if (config.trustProxy) app.set('trust proxy', config.trustProxy)
  app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }))
  app.use(cors({ origin: config.corsOrigins }))
  app.use(express.json({ limit: '200kb' }))
  app.use('/uploads', express.static(UPLOAD_DIR, { maxAge: '30d', immutable: true, index: false }))

  // ---------- Public ----------
  app.get('/api/health', (_req, res) => res.json({ ok: mongoose.connection.readyState === 1 }))

  app.get('/api/portfolio', async (_req, res) => {
    const [settings, projects, skills, experiences, services] = await Promise.all([
      getSettings(),
      Project.find({ published: true }).sort(SORT),
      Skill.find().sort(SORT),
      Experience.find().sort(SORT),
      Service.find().sort(SORT),
    ])
    res.json({ settings, projects, skills, experiences, services })
  })

  app.post('/api/messages', limiter(15, 5, 'Too many messages. Please try again later.'), async (req, res) => {
    const { name, email, message, website } = req.body ?? {}
    // "website" is a hidden field: only bots fill it in
    if (!website) await Message.create({ name, email, message })
    res.status(201).json({ ok: true })
  })

  app.post('/api/auth/login', limiter(15, 10, 'Too many attempts. Try again in 15 minutes.'), login)

  // ---------- Admin ----------
  const admin = express.Router()
  admin.use(requireAdmin)

  admin.get('/me', (req, res) => res.json({ email: req.admin.email }))
  admin.put('/password', changePassword)
  admin.post('/upload', receiveFile, upload)

  admin.get('/settings', async (_req, res) => res.json(await getSettings()))
  admin.put('/settings', async (req, res) => {
    const doc = await getSettings()
    doc.set(editable(req.body))
    res.json(await doc.save())
  })

  admin.get('/messages', async (_req, res) => res.json(await Message.find().sort({ createdAt: -1 }).limit(500)))
  admin.patch('/messages/:id', async (req, res) => {
    const doc = await Message.findByIdAndUpdate(req.params.id, { read: Boolean(req.body?.read) }, { returnDocument: 'after' })
    doc ? res.json(doc) : res.status(404).json({ error: 'Not found' })
  })
  admin.delete('/messages/:id', async (req, res) => {
    await Message.findByIdAndDelete(req.params.id)
    res.status(204).end()
  })

  for (const [name, Model] of Object.entries(RESOURCES)) {
    admin.get(`/${name}`, async (_req, res) => res.json(await Model.find().sort(SORT)))

    admin.post(`/${name}`, async (req, res) => {
      const doc = new Model(editable(req.body))
      if (Model === Project) doc.slug = await uniqueSlug(doc.title)
      const last = await Model.findOne().sort({ order: -1 })
      doc.order = last ? last.order + 1 : 0
      res.status(201).json(await doc.save())
    })

    admin.put(`/${name}/reorder`, async (req, res) => {
      const ids = req.body?.ids
      if (!Array.isArray(ids) || !ids.every((id) => mongoose.isValidObjectId(id))) {
        return res.status(400).json({ error: 'ids must be a list of ids' })
      }
      await Model.bulkWrite(ids.map((_id, order) => ({ updateOne: { filter: { _id }, update: { order } } })))
      res.json({ ok: true })
    })

    admin.put(`/${name}/:id`, async (req, res) => {
      const doc = await Model.findById(req.params.id)
      if (!doc) return res.status(404).json({ error: 'Not found' })
      doc.set(editable(req.body))
      res.json(await doc.save())
    })

    admin.delete(`/${name}/:id`, async (req, res) => {
      await Model.findByIdAndDelete(req.params.id)
      res.status(204).end()
    })
  }
  app.use('/api/admin', admin)

  // ---------- Errors ----------
  app.use((_req, res) => res.status(404).json({ error: 'Not found' }))
  app.use((err, _req, res, _next) => {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: Object.values(err.errors).map((e) => e.message).join('. ') })
    }
    if (err.name === 'CastError') return res.status(400).json({ error: 'Invalid value' })
    if (err.code === 'LIMIT_FILE_SIZE') return res.status(413).json({ error: 'File is larger than 8 MB' })
    if (err.name === 'MulterError') return res.status(400).json({ error: err.message })
    if (err.status >= 400 && err.status < 500) return res.status(err.status).json({ error: 'Invalid request' })
    console.error(err)
    res.status(500).json({ error: 'Something went wrong on the server' })
  })
  return app
}
