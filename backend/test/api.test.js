import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'
import { after, before, test } from 'node:test'
import { MongoMemoryServer } from 'mongodb-memory-server'

process.env.JWT_SECRET = 'x'.repeat(40)
process.env.ADMIN_EMAIL = 'admin@test.dev'
process.env.ADMIN_PASSWORD = 'correct-horse'
process.env.CLOUDINARY_URL = ''

let mongo, server, base, token, mongoose

async function api(method, url, body, auth = token) {
  const form = body instanceof FormData
  const res = await fetch(base + url, {
    method,
    headers: { ...(auth && { authorization: `Bearer ${auth}` }), ...(body && !form && { 'content-type': 'application/json' }) },
    body: form ? body : body && JSON.stringify(body),
  })
  const raw = await res.text()
  return { status: res.status, body: raw ? JSON.parse(raw) : null }
}

before(async () => {
  mongo = await MongoMemoryServer.create()
  mongoose = (await import('mongoose')).default
  await mongoose.connect(mongo.getUri('test'))
  await (await import('../src/seed.js')).seed()
  server = (await import('../src/app.js')).createApp().listen(0)
  await new Promise((r) => server.once('listening', r))
  base = `http://127.0.0.1:${server.address().port}`
})
after(async () => {
  server?.close()
  server?.closeAllConnections()
  await mongoose?.disconnect()
  await mongo?.stop()
})

test('login rejects bad credentials and operator injection', async () => {
  assert.equal((await api('POST', '/api/auth/login', { email: 'admin@test.dev', password: 'nope' })).status, 401)
  assert.equal((await api('POST', '/api/auth/login', { email: { $ne: null }, password: 'x' })).status, 400)
  const ok = await api('POST', '/api/auth/login', { email: 'Admin@Test.dev', password: 'correct-horse' })
  assert.equal(ok.status, 200)
  token = ok.body.token
})

test('every admin route needs a token', async () => {
  for (const [m, u] of [['GET', '/projects'], ['POST', '/projects'], ['PUT', '/settings'], ['GET', '/messages'], ['POST', '/upload'], ['PUT', '/password']]) {
    assert.equal((await api(m, `/api/admin${u}`, m === 'GET' ? undefined : {}, null)).status, 401, `${m} ${u}`)
  }
})

test('project lifecycle: create, publish, edit, reorder, delete', async () => {
  const a = await api('POST', '/api/admin/projects', { title: 'My App', technologies: ['React'], published: false })
  assert.equal(a.status, 201)
  const b = await api('POST', '/api/admin/projects', { title: 'My App', slug: 'hacked' })
  assert.deepEqual([a.body.slug, b.body.slug], ['my-app', 'my-app-2'])

  const slugs = async () => (await api('GET', '/api/portfolio', undefined, null)).body.projects.map((p) => p.slug)
  assert.ok(!(await slugs()).includes('my-app'), 'drafts stay private')
  await api('PUT', `/api/admin/projects/${a.body._id}`, { published: true, title: 'Renamed' })
  assert.ok((await slugs()).includes('my-app'), 'slug survives a rename')

  const all = (await api('GET', '/api/admin/projects')).body
  const ids = [b.body._id, ...all.map((p) => p._id).filter((id) => id !== b.body._id)]
  assert.equal((await api('PUT', '/api/admin/projects/reorder', { ids })).status, 200)
  assert.equal((await slugs())[0], 'my-app-2')

  assert.equal((await api('DELETE', `/api/admin/projects/${a.body._id}`)).status, 204)
  assert.ok(!(await slugs()).includes('my-app'))
})

test('validation errors are 400s', async () => {
  assert.equal((await api('POST', '/api/admin/projects', {})).status, 400)
  assert.equal((await api('POST', '/api/admin/projects', { title: 'x', liveUrl: 'javascript:alert(1)' })).status, 400)
  assert.equal((await api('PUT', '/api/admin/projects/not-an-id', { title: 'x' })).status, 400)
  assert.equal((await api('PUT', '/api/admin/settings', { email: 'nope' })).status, 400)
})

test('settings update shows up publicly', async () => {
  await api('PUT', '/api/admin/settings', { name: 'New Name', stats: [{ value: '5+', label: 'Projects' }] })
  const { settings } = (await api('GET', '/api/portfolio', undefined, null)).body
  assert.equal(settings.name, 'New Name')
  assert.equal(settings.stats[0].value, '5+')
})

test('contact form stores messages and drops bots', async () => {
  const msg = { name: 'A', email: 'a@b.co', message: 'Hello' }
  assert.equal((await api('POST', '/api/messages', msg, null)).status, 201)
  assert.equal((await api('POST', '/api/messages', { ...msg, website: 'spam' }, null)).status, 201)
  assert.equal((await api('POST', '/api/messages', { ...msg, email: 'bad' }, null)).status, 400)
  const list = (await api('GET', '/api/admin/messages')).body
  assert.equal(list.length, 1)
  assert.equal((await api('PATCH', `/api/admin/messages/${list[0]._id}`, { read: true })).body.read, true)
})

test('upload checks real file content', async () => {
  const send = (bytes, name) => {
    const form = new FormData()
    form.append('file', new Blob([bytes], { type: 'image/png' }), name)
    return api('POST', '/api/admin/upload', form)
  }
  assert.equal((await send('<script>alert(1)</script>', 'fake.png')).status, 400)
  const ok = await send(Buffer.from('89504e470d0a1a0a00', 'hex'), 'real.png')
  assert.equal(ok.status, 201)
  assert.equal((await fetch(base + ok.body.url)).headers.get('content-type'), 'image/png')
  await fs.rm(path.join(import.meta.dirname, '..', ok.body.url))
  assert.equal((await send(Buffer.alloc(9 * 1024 * 1024), 'big.png')).status, 413)
})

test('changing the password signs out old sessions', async () => {
  const old = token
  assert.equal((await api('PUT', '/api/admin/password', { currentPassword: 'wrong', newPassword: 'another-pass-1' })).status, 400)
  const res = await api('PUT', '/api/admin/password', { currentPassword: 'correct-horse', newPassword: 'another-pass-1' })
  assert.equal(res.status, 200)
  assert.equal((await api('GET', '/api/admin/me', undefined, old)).status, 401)
  assert.equal((await api('GET', '/api/admin/me', undefined, res.body.token)).status, 200)
})
