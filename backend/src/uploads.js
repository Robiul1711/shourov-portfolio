import crypto from 'node:crypto'
import fs from 'node:fs/promises'
import path from 'node:path'
import multer from 'multer'
import { v2 as cloudinary } from 'cloudinary' // reads CLOUDINARY_URL itself
import { config, ROOT } from './config.js'

export const UPLOAD_DIR = path.join(ROOT, 'uploads')
if (!config.cloudinaryUrl) await fs.mkdir(UPLOAD_DIR, { recursive: true }) // serverless disks are read-only

export const receiveFile = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024, files: 1 },
}).single('file')

/** The type comes from the bytes, not from the name or header the client sent. */
function detectExt(b) {
  const ascii = (from, to) => b.toString('latin1', from, to)
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg'
  if (ascii(0, 8) === '\x89PNG\r\n\x1a\n') return 'png'
  if (ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') return 'webp'
  if (/^GIF8[79]a/.test(ascii(0, 6))) return 'gif'
  if (ascii(4, 12) === 'ftypavif') return 'avif'
  if (ascii(0, 5) === '%PDF-') return 'pdf'
  return null
}

export async function upload(req, res) {
  if (!req.file) return res.status(400).json({ error: 'No file received' })
  const ext = detectExt(req.file.buffer)
  if (!ext) return res.status(400).json({ error: 'Only JPG, PNG, WebP, GIF, AVIF and PDF files are allowed' })

  if (config.cloudinaryUrl) {
    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream({ folder: 'portfolio', resource_type: 'image' }, (err, r) =>
          err ? reject(new Error(`Cloudinary: ${err.message}`)) : resolve(r))
        .end(req.file.buffer)
    })
    return res.status(201).json({ url: result.secure_url })
  }

  const name = `${crypto.randomUUID()}.${ext}`
  await fs.writeFile(path.join(UPLOAD_DIR, name), req.file.buffer)
  res.status(201).json({ url: `/uploads/${name}` })
}
