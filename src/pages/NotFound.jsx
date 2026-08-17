import { Link } from 'react-router-dom'

/**
 * NotFound — 404 catch-all.
 */
export default function NotFound() {
  return (
    <section id="not-found" className="px-6 py-24 max-w-7xl mx-auto flex flex-col items-center justify-center text-center min-h-[60vh]">
      <p className="text-7xl font-bold text-neutral-800 select-none">404</p>
      <h1 className="text-2xl font-semibold text-neutral-200 mt-4">Page not found</h1>
      <p className="text-neutral-500 text-sm mt-2 max-w-sm">
        The page you&apos;re looking for doesn&apos;t exist yet, or has moved.
      </p>
      <Link
        to="/"
        className="mt-8 px-5 py-2.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-sm font-medium transition-colors duration-150"
      >
        Back to Home
      </Link>
    </section>
  )
}
