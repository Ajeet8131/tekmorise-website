'use client'

import { useState } from 'react'
import type { FormEvent, ChangeEvent } from 'react'
import { Phone, Mail, MapPin, Clock, ChevronDown, Loader2 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { inputCls, FormField, SuccessCard, SubmitErrorBanner } from '@/components/ui/ContactFormFields'
import { SERVICE_OPTIONS } from '@/constants'
import { submitContactForm, ContactSubmissionError } from '@/lib/contact'

// ─── Types ────────────────────────────────────────────────────────────────────

type ContactDetail = { Icon: LucideIcon; label: string; value: string }

type FormValues = {
  name: string
  email: string
  phone: string
  company: string
  service: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

// ─── Data ─────────────────────────────────────────────────────────────────────

const CONTACT_DETAILS: ContactDetail[] = [
  { Icon: Mail,   label: 'Email',  value: 'sales@tekmorise.com'           },
  { Icon: Phone,  label: 'Phone',  value: '+91 8796621676'                },
  { Icon: MapPin, label: 'Office', value: 'Sector 3, Noida, Uttar Pradesh' },
]

const EMPTY_FORM: FormValues = {
  name: '', email: '', phone: '', company: '', service: '', message: '',
}

// ─── Validation ───────────────────────────────────────────────────────────────

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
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

// ─── Contact detail item ──────────────────────────────────────────────────────

function ContactDetailItem({ detail }: { detail: ContactDetail }) {
  return (
    <div className="flex items-start gap-4">
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 ring-1 ring-blue-100"
        aria-hidden="true"
      >
        <detail.Icon className="h-5 w-5 text-indigo-600" />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          {detail.label}
        </p>
        <p className="mt-1 text-sm font-medium text-slate-700">{detail.value}</p>
      </div>
    </div>
  )
}

// ─── Contact Section ──────────────────────────────────────────────────────────

export function ContactSection() {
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
        name: values.name,
        email: values.email,
        phone: values.phone,
        company: values.company,
        service: values.service,
        message: values.message,
        source: 'homepage',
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

  return (
    <section
      id="contact"
      className="border-t border-slate-200 bg-slate-50 py-24 lg:py-32"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">

          {/* ── Left column ──────────────────────────────────────────────────── */}
          <div>
            <div className="mb-10">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Contact
                </span>
              </div>

              <h2
                id="contact-heading"
                className="mb-4 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
              >
                Let&apos;s Build Something Great Together
              </h2>

              <p className="text-lg leading-relaxed text-slate-600">
                Whether you&apos;re looking for AI-powered communication, workflow
                automation, website development, or enterprise business solutions,
                our team is ready to help.
              </p>
            </div>

            <div className="mb-8 space-y-6">
              {CONTACT_DETAILS.map((detail) => (
                <ContactDetailItem key={detail.label} detail={detail} />
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 ring-1 ring-blue-100"
                  aria-hidden="true"
                >
                  <Clock className="h-5 w-5 text-indigo-600" />
                </div>
                <h3 className="text-base font-semibold text-slate-900">Office Hours</h3>
              </div>

              <dl className="space-y-3">
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-slate-500">Monday – Saturday</dt>
                  <dd className="text-sm font-medium text-slate-700">9:00 AM – 8:30 PM</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-slate-500">Sunday</dt>
                  <dd className="text-sm font-medium text-slate-700">Closed</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* ── Right column ─────────────────────────────────────────────────── */}
          {isSuccess ? (
            <SuccessCard onReset={() => { setValues(EMPTY_FORM); setIsSuccess(false) }} />
          ) : (
            <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm lg:p-10">

              <div className="mb-8">
                <h3 className="mb-1 text-xl font-semibold text-slate-900">
                  Send Us a Message
                </h3>
                <p className="text-sm text-slate-500">
                  We typically respond within one business day.
                </p>
              </div>

              <form
                className="space-y-5"
                noValidate
                aria-label="Contact form"
                onSubmit={handleSubmit}
              >

                {/* Row 1: Name + Work Email */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <FormField id="name" label="Name" error={errors.name}>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      required
                      placeholder="Your name"
                      autoComplete="name"
                      value={values.name}
                      onChange={handleChange}
                      aria-invalid={errors.name ? 'true' : undefined}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      className={inputCls(!!errors.name)}
                    />
                  </FormField>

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
                </div>

                {/* Row 2: Phone + Company */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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
                    rows={4}
                    placeholder="Briefly describe what you're looking for…"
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
                      'bg-gradient-to-r from-blue-600 to-indigo-600',
                      'text-sm font-semibold text-white shadow-sm',
                      'transition-all duration-200',
                      'hover:from-blue-700 hover:to-indigo-700 hover:shadow-[0_4px_14px_rgba(37,99,235,0.35)]',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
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
          )}

        </div>
      </div>
    </section>
  )
}
