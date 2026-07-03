import type { ReactNode } from 'react'
import { AlertCircle, CheckCircle2 } from 'lucide-react'

// ─── Input class helper ───────────────────────────────────────────────────────

export const BASE_INPUT = [
  'w-full rounded-xl border bg-slate-50 px-4 py-3',
  'text-sm text-slate-900 placeholder:text-slate-500',
  'transition-[border-color,box-shadow,background-color] duration-150',
  'focus:bg-white focus:outline-none focus:ring-2',
].join(' ')

export function inputCls(hasError: boolean): string {
  return [
    BASE_INPUT,
    hasError
      ? 'border-red-300 focus:border-red-400 focus:ring-red-500/20'
      : 'border-slate-200 focus:border-indigo-400 focus:ring-indigo-500/20',
  ].join(' ')
}

// ─── Form field wrapper ───────────────────────────────────────────────────────

export function FormField({
  id,
  label,
  required = true,
  error,
  children,
}: {
  id: string
  label: string
  required?: boolean
  error?: string
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-slate-700">
        {label}
        {!required && (
          <span className="ml-1.5 text-xs font-normal text-slate-500">(Optional)</span>
        )}
      </label>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-red-600"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

// ─── Submit error banner ──────────────────────────────────────────────────────

export function SubmitErrorBanner({ message }: { message: string }) {
  return (
    <p
      role="alert"
      className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      {message}
    </p>
  )
}

// ─── Success card ─────────────────────────────────────────────────────────────

export function SuccessCard({ onReset }: { onReset: () => void }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center rounded-2xl border border-slate-100 bg-white px-8 py-20 text-center shadow-sm"
    >
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 ring-4 ring-green-50">
        <CheckCircle2 className="h-8 w-8 text-green-500" aria-hidden="true" />
      </div>
      <h3 className="mb-3 text-xl font-bold text-slate-900">Message Sent!</h3>
      <p className="mb-8 max-w-[34ch] text-sm leading-relaxed text-slate-500">
        Thank you for reaching out. Our team will review your message and get back to you within
        one business day.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="rounded text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
      >
        Send another message
      </button>
    </div>
  )
}
