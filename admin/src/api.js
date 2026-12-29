const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')
const KEY = 'portfolio-admin-token'

export const asset = (url) => (url?.startsWith('/uploads/') ? BASE + url : url)
export const session = {
  get: () => localStorage.getItem(KEY),
  set: (token) => localStorage.setItem(KEY, token),
  end: () => {
    localStorage.removeItem(KEY)
    window.dispatchEvent(new Event('signed-out'))
  },
}

export async function api(method, path, body) {
  const token = session.get()
  const form = body instanceof FormData
  let res
  try {
    res = await fetch(`${BASE}/api${path}`, {
      method,
      headers: {
        ...(token && { authorization: `Bearer ${token}` }),
        ...(body && !form && { 'content-type': 'application/json' }),
      },
      body: form ? body : body && JSON.stringify(body),
    })
  } catch {
    throw new Error('The server could not be reached')
  }
  if (res.status === 204) return null
  const data = await res.json().catch(() => null)
  if (res.status === 401 && token) session.end()
  if (!res.ok || data === null) throw new Error(data?.error || 'The server could not be reached')
  return data
}

export async function uploadFile(file) {
  const form = new FormData()
  form.append('file', file)
  return (await api('POST', '/admin/upload', form)).url
}
