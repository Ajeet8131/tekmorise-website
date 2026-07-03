'use client'

import { useState } from 'react'
import type { FormEvent, ChangeEvent } from 'react'
import { ChevronDown, Loader2 } from 'lucide-react'
import { inputCls, FormField, SuccessCard, SubmitErrorBanner } from '@/components/ui/ContactFormFields'
import { SERVICE_OPTIONS } from '@/constants'
import { submitContactForm, ContactSubmissionError } from '@/lib/contact'

// ─── Types ────────────────────────────────────────────────────────────────────

type FormValues = {
  fullName: string
  company: string
  email: string
  phone: string
  service: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

// ─── Data ─────────────────────────────────────────────────────────────────────

const EMPTY_FORM: FormValues = {
  fullName: '', company: '', email: '', phone: '', service: '', message: '',
}

// ─── Validation ───────────────────────────────────────────────────────────────

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.'
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Name must be at least 2 characters.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your work email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.'
  } else {
    const cleaned = values.phone.replace(/[\s\-().+]/g, '')
    if (!/^\d{10,12}$/.test(cleaned)) {
      errors.phone = 'Enter a valid 10-digit phone number.'
    }
  }

  if (!values.service) {
    errors.service = 'Please select a service.'
  }

  if (!values.message.trim()) {
    errors.message = 'Please describe your requirements.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.'
  }

  return errors
}

// ─── Contact Form ─────────────────────────────────────────────────────────────

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  type FieldEvent = ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>

  const handleChange = (e: FieldEvent) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const errs = validate(values)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      const [firstKey] = Object.keys(errs)
      if (firstKey) {
        (document.getElementById(firstKey) as HTMLElement | null)?.focus()
      }
      return
    }
    setErrors({})
    setSubmitError(null)
    setIsSubmitting(true)
    try {
      await submitContactForm({
        name: values.fullName,
        email: values.email,
        phone: values.phone,
        company: values.company,
        service: values.service,
        message: values.message,
        source: 'contact-page',
      })
      setValues(EMPTY_FORM)
      setIsSuccess(true)
    } catch (error) {
      setSubmitError(
        error instanceof ContactSubmissionError ? error.message : 'Something went wrong. Please try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return <SuccessCard onReset={() => { setValues(EMPTY_FORM); setIsSuccess(false) }} />
  }

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm lg:p-10">
      <div className="mb-8">
        <h3 className="mb-1 text-xl font-semibold text-slate-900">Send Us a Message</h3>
        <p className="text-sm text-slate-500">
          Fill out the form below and our team will get back to you within one business day.
        </p>
      </div>

      <form className="space-y-5" noValidate aria-label="Contact form" onSubmit={handleSubmit}>

        {/* Row 1: Full Name + Company Name */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <FormField id="fullName" label="Full Name" error={errors.fullName}>
            <input
              id="fullName"
              type="text"
              name="fullName"
              required
              placeholder="Your full name"
              autoComplete="name"
              value={values.fullName}
              onChange={handleChange}
              aria-invalid={errors.fullName ? 'true' : undefined}
              aria-describedby={errors.fullName ? 'fullName-error' : undefined}
              className={inputCls(!!errors.fullName)}
            />
          </FormField>

          <FormField id="company" label="Company Name" required={false}>
            <input
              id="company"
              type="text"
              name="company"
              placeholder="Your company"
              autoComplete="organization"
              value={values.company}
              onChange={handleChange}
              className={inputCls(false)}
            />
          </FormField>
        </div>

        {/* Row 2: Work Email + Phone Number */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <FormField id="email" label="Work Email" error={errors.email}>
            <input
              id="email"
              type="email"
              name="email"
              required
              placeholder="you@company.com"
              autoComplete="email"
              value={values.email}
              onChange={handleChange}
              aria-invalid={errors.email ? 'true' : undefined}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={inputCls(!!errors.email)}
            />
          </FormField>

          <FormField id="phone" label="Phone Number" error={errors.phone}>
            <input
              id="phone"
              type="tel"
              name="phone"
              required
              placeholder="+91 98765 43210"
              autoComplete="tel"
              value={values.phone}
              onChange={handleChange}
              aria-invalid={errors.phone ? 'true' : undefined}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              className={inputCls(!!errors.phone)}
            />
          </FormField>
        </div>

        {/* Service */}
        <FormField id="service" label="Service Interested In" error={errors.service}>
          <div className="relative">
            <select
              id="service"
              name="service"
              required
              value={values.service}
              onChange={handleChange}
              aria-invalid={errors.service ? 'true' : undefined}
              aria-describedby={errors.service ? 'service-error' : undefined}
              className={[inputCls(!!errors.service), 'cursor-pointer appearance-none pr-10'].join(' ')}
            >
              <option value="" disabled>Select a service…</option>
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />
          </div>
        </FormField>

        {/* Message */}
        <FormField id="message" label="Message" error={errors.message}>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="Tell us about your business needs…"
            value={values.message}
            onChange={handleChange}
            aria-invalid={errors.message ? 'true' : undefined}
            aria-describedby={errors.message ? 'message-error' : undefined}
            className={[inputCls(!!errors.message), 'resize-none'].join(' ')}
          />
        </FormField>

        {submitError && <SubmitErrorBanner message={submitError} />}

        {/* Submit */}
        <div className="pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className={[
              'flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5',
              'bg-gradient-to-r from-indigo-600 to-violet-600',
              'text-sm font-semibold text-white shadow-sm',
              'transition-all duration-200',
              'hover:from-indigo-700 hover:to-violet-700 hover:shadow-[0_6px_20px_rgba(79,70,229,0.40)]',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
              'focus-visible:ring-offset-2 focus-visible:ring-offset-white',
              'disabled:cursor-not-allowed disabled:opacity-60',
            ].join(' ')}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending…
              </>
            ) : (
              'Send Message'
            )}
          </button>
          <p className="mt-3 text-center text-xs text-slate-500">
            No spam. We&apos;ll only use your details to respond to your request.
          </p>
        </div>
      </form>
    </div>
  )
}
