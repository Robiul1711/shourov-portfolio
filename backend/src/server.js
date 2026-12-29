import { createApp } from './app.js'
import { assertConfig, config } from './config.js'
import { closeDb, connectDb } from './db.js'
import { seed } from './seed.js'

assertConfig()
await connectDb()
await seed()

const server = createApp().listen(config.port, (err) => {
  if (err) throw err
  console.log(`API ready on http://localhost:${config.port}`)
})

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => {
    server.close()
    server.closeAllConnections()
    closeDb().finally(() => process.exit(0))
  })
}
