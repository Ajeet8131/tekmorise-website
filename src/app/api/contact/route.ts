import { NextResponse } from 'next/server'

/**
 * Server-side endpoint for both lead-capture forms. Re-validates everything
 * (client validation is UX only, never trust it) and forwards to the Google
 * Apps Script webhook. GOOGLE_SHEET_WEBHOOK_URL is read from the server
 * environment only — it is never a NEXT_PUBLIC_* var, so Next.js never
 * inlines it into the client bundle.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^\d{10,12}$/
const VALID_SOURCES = ['contact-page', 'homepage'] as const

type ContactSource = (typeof VALID_SOURCES)[number]

type ValidatedContact = {
  name: string
  email: string
  phone: string
  company: string
  service: string
  message: string
  source: ContactSource
}

function isValidSource(value: unknown): value is ContactSource {
  return typeof value === 'string' && (VALID_SOURCES as readonly string[]).includes(value)
}

function validate(body: Record<string, unknown>): { data: ValidatedContact; errors: null } | { data: null; errors: Record<string, string> } {
  const errors: Record<string, string> = {}

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const phoneDigits = typeof body.phone === 'string' ? body.phone.replace(/[\s\-().+]/g, '') : ''
  const company = typeof body.company === 'string' ? body.company.trim() : ''
  const service = typeof body.service === 'string' ? body.service.trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''

  if (!name || name.length < 2) errors.name = 'Please enter a valid full name.'
  if (!email || !EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.'
  if (!phoneDigits || !PHONE_RE.test(phoneDigits)) errors.phone = 'Please enter a valid phone number.'
  if (!service) errors.service = 'Please select a service.'
  if (!message || message.length < 10) errors.message = 'Message must be at least 10 characters.'
  if (!isValidSource(body.source)) errors.source = 'Invalid submission source.'

  if (Object.keys(errors).length > 0) return { data: null, errors }

  return {
    data: { name, email, phone: phoneDigits, company, service, message, source: body.source as ContactSource },
    errors: null,
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid request body.' }, { status: 400 })
  }

  const { data, errors } = validate(body)
  if (!data) {
    return NextResponse.json({ success: false, error: 'Please check the form and try again.', errors }, { status: 400 })
  }

  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL
  if (!webhookUrl) {
    console.error('[api/contact] GOOGLE_SHEET_WEBHOOK_URL is not set.')
    return NextResponse.json({ success: false, error: 'Contact form is temporarily unavailable.' }, { status: 500 })
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 10_000)

  try {
    const upstream = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, submittedAt: new Date().toISOString() }),
      signal: controller.signal,
    })

    const rawBody = await upstream.text()
    let upstreamData: unknown = null
    try {
      upstreamData = JSON.parse(rawBody)
    } catch {
      // Apps Script can return non-JSON HTML on error even with a 200 status.
    }

    const upstreamOk =
      upstream.ok &&
      typeof upstreamData === 'object' &&
      upstreamData !== null &&
      (upstreamData as { success?: unknown }).success === true

    if (!upstreamOk) {
      console.error('[api/contact] Webhook did not confirm success:', upstream.status, rawBody.slice(0, 500))
      return NextResponse.json(
        { success: false, error: 'Could not submit your message. Please try again shortly.' },
        { status: 502 }
      )
    }

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error('[api/contact] Failed to reach webhook:', error)
    return NextResponse.json(
      { success: false, error: 'Could not submit your message. Please try again shortly.' },
      { status: 502 }
    )
  } finally {
    clearTimeout(timeoutId)
  }
}
