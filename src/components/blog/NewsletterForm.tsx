'use client'

import { useState } from 'react'
import type { FormEvent } from 'react'
import { Loader2, AlertCircle, CheckCircle2, Send } from 'lucide-react'

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | undefined>()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!email.trim()) {
      setError('Please enter your email address.')
      return
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError(undefined)
    setIsSubmitting(true)
    try {
      // ── Backend integration point — deferred to the dedicated forms sprint ──
      // await fetch('/api/newsletter', { method: 'POST', body: JSON.stringify({ email }) })
      await new Promise<void>((resolve) => setTimeout(resolve, 1000))
      // ─────────────────────────────────────────────────────────────────────
      setIsSuccess(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex items-center justify-center gap-2.5 rounded-xl bg-green-50 px-6 py-4 text-sm font-medium text-green-700 ring-1 ring-green-100"
      >
        <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
        You&apos;re subscribed! Watch your inbox for our next update.
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Newsletter subscription" className="w-full">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="flex-1">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            inputMode="email"
            placeholder="you@company.com"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setError(undefined)
            }}
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={error ? 'newsletter-email-error' : undefined}
            className={[
              'w-full rounded-xl border bg-slate-50 px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-500',
              'transition-[border-color,box-shadow,background-color] duration-150 focus:bg-white focus:outline-none focus:ring-2',
              error
                ? 'border-red-300 focus:border-red-400 focus:ring-red-500/20'
                : 'border-slate-200 focus:border-indigo-400 focus:ring-indigo-500/20',
            ].join(' ')}
          />
          {error && (
            <p
              id="newsletter-email-error"
              role="alert"
              className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {error}
            </p>
          )}
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className={[
            'flex shrink-0 items-center justify-center gap-2 rounded-xl px-7 py-3.5',
            'bg-gradient-to-r from-indigo-600 to-violet-600 text-sm font-semibold text-white shadow-sm',
            'transition-all duration-200',
            'hover:from-indigo-700 hover:to-violet-700 hover:shadow-[0_6px_20px_rgba(79,70,229,0.40)]',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2',
            'disabled:cursor-not-allowed disabled:opacity-60',
          ].join(' ')}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Subscribing…
            </>
          ) : (
            <>
              Subscribe
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
      <p className="mt-3 text-xs text-slate-500">No spam. Unsubscribe anytime.</p>
    </form>
  )
}
