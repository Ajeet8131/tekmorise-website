'use client'

import { useEffect } from 'react'

type GlobalErrorProps = {
  error: Error & { digest?: string }
  reset: () => void
}

/**
 * Catches errors thrown by the root layout itself (Header, Footer, etc.) —
 * the regular `error.tsx` can only catch errors in the segments below it,
 * not in its own parent layout. Must render a full `<html>`/`<body>` since
 * it replaces the root layout entirely when active.
 */
export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error('Application error (root layout):', error)
  }, [error])

  return (
    <html lang="en">
      <body>
        <main className="flex min-h-screen flex-col items-center justify-center bg-neutral-900 px-6 text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-error-500">
            Something went wrong
          </p>
          <h1 className="mb-4 text-4xl font-bold text-neutral-50">
            An unexpected error occurred
          </h1>
          <p className="mb-8 max-w-md text-lg text-neutral-300">
            We&apos;ve been notified and are looking into it. Please try again.
          </p>
          <div className="flex gap-4">
            <button
              onClick={reset}
              className="inline-flex items-center justify-center rounded-md bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-600 focus-visible:outline-none"
            >
              Try again
            </button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- global-error replaces
                the root layout entirely; next/link's router context isn't guaranteed to survive
                a root-layout-level crash, so Next.js's own docs use a plain <a> here. */}
            <a
              href="/"
              className="inline-flex items-center justify-center rounded-md border border-neutral-700 bg-transparent px-6 py-3 text-sm font-semibold text-neutral-200 transition-colors hover:border-neutral-500 hover:text-neutral-50 focus-visible:outline-none"
            >
              Go home
            </a>
          </div>
          {process.env.NODE_ENV === 'development' && error.message && (
            <pre className="mt-8 max-w-2xl overflow-auto rounded-lg bg-neutral-850 p-4 text-left text-xs text-error-400">
              {error.message}
            </pre>
          )}
        </main>
      </body>
    </html>
  )
}
