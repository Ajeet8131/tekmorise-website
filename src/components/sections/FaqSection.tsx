import { FaqAccordion } from '@/components/ui/FaqAccordion'
import type { FaqItem } from '@/components/ui/FaqAccordion'

// ─── FAQ data ─────────────────────────────────────────────────────────────────

export const FAQS: FaqItem[] = [
  {
    question: 'What services does Tekmorise provide?',
    answer:
      'Tekmorise offers Workflow Automation, Website Development, AI Solutions, WhatsApp Business API, Cloud Telephony, RCS Messaging, Bulk SMS, Bulk E-mail, and CRM solutions for businesses across India.',
  },
  {
    question: 'Do you provide custom business solutions?',
    answer:
      'Yes. Every business has unique requirements, and we design customized solutions based on your business goals, industry, and operational needs.',
  },
  {
    question: 'Can you integrate with our existing CRM or software?',
    answer:
      'Yes. Our solutions are designed to integrate with existing business applications, CRMs, APIs, and third-party platforms wherever possible.',
  },
  {
    question: 'How long does implementation take?',
    answer:
      'Implementation timelines depend on the selected solution. Simple deployments can be completed quickly, while enterprise projects may require additional planning and integration.',
  },
  {
    question: 'Do you provide post-launch support?',
    answer:
      'Yes. We provide technical support, maintenance, optimization, and guidance after deployment to ensure long-term success.',
  },
  {
    question: 'Which industries do you serve?',
    answer:
      'We work with Retail, Healthcare, Banking & Finance, Education, Logistics, Real Estate, Travel & Hospitality, E-commerce, and many other industries.',
  },
  {
    question: 'Why should I choose Tekmorise?',
    answer:
      'We combine AI-powered automation, modern communication platforms, and business-focused technology solutions to help organizations improve efficiency, customer engagement, and growth.',
  },
  {
    question: 'How can I get started?',
    answer:
      'Simply contact our team through the Contact Sales button or the contact form. We’ll understand your requirements and recommend the right solution for your business.',
  },
]

// ─── FAQ Section ──────────────────────────────────────────────────────────────

export function FaqSection() {
  return (
    <section
      className="border-t border-slate-200 bg-white py-24 lg:py-32"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">

        {/* Section header */}
        <div className="mb-16 text-center lg:mb-20">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              FAQ
            </span>
          </div>

          <h2
            id="faq-heading"
            className="mb-4 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Frequently Asked Questions
          </h2>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600">
            Find answers to the most common questions about our AI-powered communication,
            automation, and digital business solutions.
          </p>
        </div>

        <FaqAccordion faqs={FAQS} idPrefix="faq" />

      </div>
    </section>
  )
}
