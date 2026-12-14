import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="wrap section py-24">
      <h2>Page not found</h2>
      <Link className="text-link mt-6" href="/">← Back to Ethan’s portfolio</Link>
    </main>
  )
}
