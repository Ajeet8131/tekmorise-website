import type { FaqItem } from '@/components/ui/FaqAccordion'

// Top 10 launch FAQs. FaqAccordion itself has no length limit — this array
// can grow to any size as the Help Center expands.
export const HELP_CENTER_FAQS: FaqItem[] = [
  {
    question: 'How do I get started with Tekmorise?',
    answer:
      'Once your account is set up, the Getting Started guide above walks you through your dashboard, your first integration, and where to find each product area.',
  },
  {
    question: 'How do I connect my WhatsApp Business number?',
    answer:
      'Go to WhatsApp Business API settings, verify your business number, and submit it for approval. Most numbers are approved within a few business days.',
  },
  {
    question: 'Can I import existing contacts into the CRM?',
    answer:
      'Yes. You can import contacts via CSV or sync them directly from an existing CRM or spreadsheet using the import tool in CRM settings.',
  },
  {
    question: 'How do workflow automation triggers work?',
    answer:
      'A workflow starts with a trigger (like a new contact or an incoming message), followed by conditions and actions you configure — no code required.',
  },
  {
    question: 'What happens if I exceed my monthly message limit?',
    answer:
      'You will be notified as you approach your plan limit. You can upgrade your plan or purchase additional message credits at any time from Account & Billing.',
  },
  {
    question: 'How do I add teammates to my account?',
    answer:
      'From Account & Billing, go to Team Members and send an invite by email. You can assign roles and permissions per teammate.',
  },
  {
    question: 'Can I customize my cloud telephony call flows?',
    answer:
      'Yes. Call flows are built visually — you can route by time of day, caller data, or team availability without contacting support.',
  },
  {
    question: 'How do I update billing information or view invoices?',
    answer:
      'Billing details, payment methods, and past invoices are all available under Account & Billing in your dashboard.',
  },
  {
    question: 'Is there a sandbox environment for testing?',
    answer:
      'Yes. Most products include a sandbox or test mode so you can try message templates, workflows, and integrations before going live.',
  },
  {
    question: 'How do I contact support if I need more help?',
    answer:
      'Use the Contact Support option at the bottom of this page, or reach out directly through the Contact Us page — our team typically responds within one business day.',
  },
]
