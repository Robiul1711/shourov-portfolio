import { pathToFileURL } from 'node:url'
import { hashPassword } from './auth.js'
import { config } from './config.js'
import { closeDb, connectDb } from './db.js'
import { Admin, Experience, Project, Service, Settings, Skill } from './models.js'
import { experiences, projects, services, settings, skills } from './seed-data.js'

/** Only ever fills what is empty, so it is safe to run again. */
export async function seed() {
  if (!(await Admin.exists({}))) {
    if (!config.adminEmail || config.adminPassword.length < 10) {
      throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (10+ characters) to create the first admin')
    }
    await Admin.create({ email: config.adminEmail, passwordHash: await hashPassword(config.adminPassword) })
    console.log(`Admin created: ${config.adminEmail}`)
  }
  if (await Settings.exists({})) return // content was seeded, or edited, before
  for (const [Model, docs] of [[Project, projects], [Skill, skills], [Service, services], [Experience, experiences]]) {
    if (!(await Model.exists({}))) await Model.insertMany(docs)
  }
  await Settings.create(settings) // last, so an interrupted seed is retried
  console.log('CV content added')
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await connectDb()
  try {
    await seed()
  } finally {
    await closeDb()
  }
}
