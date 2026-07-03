/**
 * Shared client-side contract for both lead-capture forms (Contact page,
 * homepage Contact section). Each form keeps its own local field names and
 * validation — this only defines the wire payload sent to /api/contact and
 * the fetch call itself, so the two forms don't duplicate that logic a
 * third time.
 */

export type ContactSource = 'contact-page' | 'homepage'

export type ContactFormPayload = {
  name: string
  email: string
  phone: string
  company: string
  service: string
  message: string
  source: ContactSource
}

export class ContactSubmissionError extends Error {}

export async function submitContactForm(payload: ContactFormPayload): Promise<void> {
  let response: Response
  try {
    response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  } catch {
    throw new ContactSubmissionError('Network error. Please check your connection and try again.')
  }

  if (!response.ok) {
    const data = await response.json().catch(() => null)
    throw new ContactSubmissionError(
      (data && typeof data.error === 'string' && data.error) ||
        'Something went wrong. Please try again in a moment.'
    )
  }
}
