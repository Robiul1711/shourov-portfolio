import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { config } from './config.js'
import { Admin } from './models.js'

// Compared against when the email is unknown, so both cases take equally long.
const DUMMY_HASH = bcrypt.hashSync('no-such-account', 12)

export const hashPassword = (password) => bcrypt.hash(password, 12)

const sign = (admin) =>
  jwt.sign({ sub: admin.id, v: admin.tokenVersion }, config.jwtSecret, { expiresIn: '7d', algorithm: 'HS256' })

export async function login(req, res) {
  const { email, password } = req.body ?? {}
  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ error: 'Email and password are required' })
  }
  const admin = await Admin.findOne({ email: email.trim().toLowerCase() })
  const ok = await bcrypt.compare(password, admin?.passwordHash ?? DUMMY_HASH)
  if (!admin || !ok) return res.status(401).json({ error: 'Wrong email or password' })
  res.json({ token: sign(admin), email: admin.email })
}

export async function requireAdmin(req, res, next) {
  const token = req.get('authorization')?.match(/^Bearer (.+)$/)?.[1]
  let payload
  try {
    payload = jwt.verify(token ?? '', config.jwtSecret, { algorithms: ['HS256'] })
  } catch {
    return res.status(401).json({ error: 'Please log in again' })
  }
  const admin = await Admin.findById(payload.sub)
  if (!admin || admin.tokenVersion !== payload.v) return res.status(401).json({ error: 'Please log in again' })
  req.admin = admin
  next()
}

/** Changing the password bumps tokenVersion, which signs out every other session. */
export async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.body ?? {}
  if (typeof currentPassword !== 'string' || typeof newPassword !== 'string') {
    return res.status(400).json({ error: 'Both passwords are required' })
  }
  // bcrypt only reads the first 72 bytes
  if (newPassword.length < 10 || Buffer.byteLength(newPassword) > 72) {
    return res.status(400).json({ error: 'New password must be 10 to 72 characters' })
  }
  if (!(await bcrypt.compare(currentPassword, req.admin.passwordHash))) {
    return res.status(400).json({ error: 'Current password is wrong' })
  }
  req.admin.passwordHash = await hashPassword(newPassword)
  req.admin.tokenVersion += 1
  await req.admin.save()
  res.json({ token: sign(req.admin) })
}
