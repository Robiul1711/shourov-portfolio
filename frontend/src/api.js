const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

/** Uploaded files are stored as /uploads/...; everything else is a full URL. */
export const asset = (url) => (url?.startsWith('/uploads/') ? BASE + url : url)

async function request(path, options) {
  const res = await fetch(BASE + path, options)
  const body = await res.json().catch(() => null)
  if (!res.ok || !body) throw new Error(body?.error || 'The server could not be reached')
  return body
}

export const getPortfolio = () => request('/api/portfolio')
export const sendMessage = (data) =>
  request('/api/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(data),
  })
