import mongoose from 'mongoose'

const { Schema, model } = mongoose

const text = (max = 200, extra = {}) => ({ type: String, trim: true, maxlength: max, default: '', ...extra })
const required = (max = 200) => ({ type: String, trim: true, maxlength: max, required: true })
const link = {
  type: String,
  trim: true,
  maxlength: 1000,
  default: '',
  validate: {
    validator: (v) => !v || /^https?:\/\//i.test(v) || /^\/uploads\/[\w.-]+$/.test(v),
    message: 'Links must start with http:// or https://',
  },
}
const order = { type: Number, default: 0 }
const opts = { timestamps: true }

export const Project = model('Project', new Schema({
  title: required(120),
  slug: { type: String, unique: true, required: true },
  summary: text(300),
  role: text(80),
  description: text(10000),
  highlights: [{ type: String, trim: true, maxlength: 600 }],
  category: text(60),
  technologies: [{ type: String, trim: true, maxlength: 50 }],
  image: link,
  gallery: [link],
  liveUrl: link,
  repoUrl: link,
  featured: { type: Boolean, default: false },
  published: { type: Boolean, default: true },
  order,
}, opts))

export const Skill = model('Skill', new Schema({
  name: required(60),
  category: text(60),
  level: { type: Number, min: 0, max: 100, default: 0 }, // 0 hides the bar
  order,
}, opts))

export const Experience = model('Experience', new Schema({
  type: { type: String, enum: ['work', 'education', 'certification'], default: 'work' },
  title: required(150),
  organization: text(150),
  period: text(60),
  current: { type: Boolean, default: false },
  location: text(100),
  description: text(3000),
  highlights: [{ type: String, trim: true, maxlength: 600 }],
  tags: [{ type: String, trim: true, maxlength: 50 }],
  order,
}, opts))

export const Service = model('Service', new Schema({
  title: required(100),
  description: text(400),
  icon: { type: String, enum: ['code', 'server', 'database', 'layout', 'smartphone', 'workflow', 'palette', 'cloud'], default: 'code' },
  order,
}, opts))

export const Settings = model('Settings', new Schema({
  key: { type: String, default: 'site', unique: true, immutable: true },
  name: text(80),
  logoText: text(30),
  role: text(100),
  headlines: [{ type: String, trim: true, maxlength: 100 }],
  intro: text(600),
  photo: link,
  resumeUrl: link,
  aboutTitle: text(120),
  about: text(5000),
  stats: [{ _id: false, value: text(20), label: text(40) }],
  email: text(150, {
    validate: { validator: (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), message: 'Email is not valid' },
  }),
  phone: text(40),
  location: text(120),
  github: link,
  linkedin: link,
  facebook: link,
  whatsapp: link,
  accentColor: text(7, {
    default: '#22d3ee',
    validate: { validator: (v) => /^#[0-9a-f]{6}$/i.test(v), message: 'Accent color must look like #22d3ee' },
  }),
  metaTitle: text(120),
  metaDescription: text(300),
}, opts))

export const Message = model('Message', new Schema({
  name: required(100),
  email: { ...required(150), match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Email is not valid'] },
  message: required(5000),
  read: { type: Boolean, default: false },
}, opts))

export const Admin = model('Admin', new Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  tokenVersion: { type: Number, default: 0 },
}, opts))
