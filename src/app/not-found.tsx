import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for does not exist.',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-neutral-900 px-6 text-center">
      <p className="text-sm font-medium uppercase tracking-widest text-brand-400 mb-4">
        404
      </p>
      <h1 className="text-4xl font-bold text-neutral-50 mb-4">Page not found</h1>
      <p className="text-neutral-300 text-lg mb-8 max-w-md">
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center rounded-md bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-600 focus-visible:outline-none"
      >
        Back to home
      </Link>
    </main>
  )
}
