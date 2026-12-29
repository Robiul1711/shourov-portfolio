import fs from 'node:fs'
import path from 'node:path'
import mongoose from 'mongoose'
import { config, ROOT } from './config.js'

let embedded

/** Connects to MONGODB_URI, or in development to an embedded MongoDB persisted in backend/.data */
export async function connectDb() {
  let uri = config.mongoUri
  if (!uri) {
    if (config.isProd) throw new Error('MONGODB_URI must be set in production')
    const { MongoMemoryServer } = await import('mongodb-memory-server')
    const dbPath = path.join(ROOT, '.data')
    fs.mkdirSync(dbPath, { recursive: true })
    embedded = await MongoMemoryServer.create({
      instance: { dbPath, storageEngine: 'wiredTiger', dbName: 'portfolio' },
    })
    uri = embedded.getUri('portfolio')
    console.log('MONGODB_URI not set: using the embedded dev database (backend/.data)')
  }
  await mongoose.connect(uri)
}

export async function closeDb() {
  await mongoose.disconnect()
  await embedded?.stop({ doCleanup: false })
}
