import { Link } from 'react-router-dom'
import { usePageTitle } from '../data'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <main className="wrap grid min-h-[70dvh] place-content-center justify-items-center gap-6 text-center">
      <h1 className="text-5xl font-bold">Page not found</h1>
      <Link to="/" className="btn btn-solid">Back to home</Link>
    </main>
  )
}
