import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

try {
  process.loadEnvFile(path.join(ROOT, '.env'))
} catch (err) {
  if (err.code !== 'ENOENT') throw err // no .env file: use the real environment
}

const env = process.env
const isProd = env.NODE_ENV === 'production'

export const config = {
  isProd,
  port: Number(env.PORT) || 5001,
  mongoUri: env.MONGODB_URI || '',
  jwtSecret: env.JWT_SECRET || '',
  adminEmail: env.ADMIN_EMAIL || '',
  adminPassword: env.ADMIN_PASSWORD || '',
  cloudinaryUrl: env.CLOUDINARY_URL || '',
  trustProxy: Number(env.TRUST_PROXY) || 0,
  corsOrigins: (env.CORS_ORIGINS || 'http://localhost:5183,http://localhost:5184')
    .split(',')
    .map((s) => s.trim().replace(/\/$/, ''))
    .filter(Boolean),
}

export function assertConfig() {
  if (config.jwtSecret.length < 32) throw new Error('JWT_SECRET must be set (32+ characters)')
  if (isProd && !config.mongoUri) throw new Error('MONGODB_URI must be set in production')
}
