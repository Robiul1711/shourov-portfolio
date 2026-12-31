import { createApp } from '../src/app.js'
import { assertConfig } from '../src/config.js'
import { connectDb } from '../src/db.js'

// Vercel entry point. Elsewhere the API starts from src/server.js, which also seeds the database.
assertConfig()
const app = createApp()
let connecting

export default async function handler(req, res) {
  try {
    // One connection per warm instance; a failed attempt is retried on the next request.
    connecting ??= connectDb()
    await connecting
  } catch (err) {
    connecting = undefined
    console.error(err)
    res.statusCode = 503
    res.setHeader('content-type', 'application/json')
    return res.end(JSON.stringify({ error: 'The database is not reachable' }))
  }
  return app(req, res)
}
