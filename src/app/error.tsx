'use client'

import { useEffect } from 'react'
import Link from 'next/link'

type ErrorProps = {
  error: Error & { digest?: string }
  reset: () => void
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('Application error:', error)
  }, [error])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-neutral-900 px-6 text-center">
      <p className="text-sm font-medium uppercase tracking-widest text-error-500 mb-4">
        Something went wrong
      </p>
      <h1 className="text-4xl font-bold text-neutral-50 mb-4">
        An unexpected error occurred
      </h1>
      <p className="text-neutral-300 text-lg mb-8 max-w-md">
        We&apos;ve been notified and are looking into it. Please try again.
      </p>
      <div className="flex gap-4">
        <button
          onClick={reset}
          className="inline-flex items-center justify-center rounded-md bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-600 focus-visible:outline-none"
        >
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-md border border-neutral-700 bg-transparent px-6 py-3 text-sm font-semibold text-neutral-200 transition-colors hover:border-neutral-500 hover:text-neutral-50 focus-visible:outline-none"
        >
          Go home
        </Link>
      </div>
      {process.env.NODE_ENV === 'development' && error.message && (
        <pre className="mt-8 max-w-2xl overflow-auto rounded-lg bg-neutral-850 p-4 text-left text-xs text-error-400">
          {error.message}
        </pre>
      )}
    </main>
  )
}
