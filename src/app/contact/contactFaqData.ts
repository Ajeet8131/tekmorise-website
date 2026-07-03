// ─── FAQ data — top 5 contact-related questions ───────────────────────────────
// Kept out of ContactFaq.tsx ('use client') so it can also be imported by the
// server-rendered page.tsx for JSON-LD — every export of a client module is
// replaced by an opaque client reference when imported into a Server Component.

export type FaqItem = { question: string; answer: string }

export const CONTACT_FAQS: FaqItem[] = [
  {
    question: 'How quickly will I hear back after reaching out?',
    answer:
      'Our team typically responds within one business day. For urgent enquiries, calling us directly during business hours is the fastest way to reach a specialist.',
  },
  {
    question: 'Can I schedule a call with a specialist instead of filling out the form?',
    answer:
      'Yes. Select the option that best matches your need in the contact form and mention your preferred time in the message — we will follow up to schedule a call.',
  },
  {
    question: 'Do you offer a free initial consultation?',
    answer:
      'Yes. Every new enquiry starts with a free, no-obligation consultation to understand your business goals before we recommend any solution.',
  },
  {
    question: 'What information should I include in my message?',
    answer:
      'Share your business goals, the challenge you are trying to solve, and any systems you already use. The more context you provide, the faster we can match you with the right solution.',
  },
  {
    question: 'Which team should I contact for support vs. sales enquiries?',
    answer:
      'Use the Contact Options above to reach the right team directly — Sales for new business, Technical Support for existing customers, or General Enquiries if you are unsure.',
  },
]
