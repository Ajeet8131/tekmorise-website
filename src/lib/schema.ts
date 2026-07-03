import { siteConfig } from '@/lib/metadata'

type SchemaObject = Record<string, unknown>

export function organizationSchema(): SchemaObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: {
      '@type': 'ImageObject',
      url: `${siteConfig.url}/images/logos/tekmorise-logo.png`,
      width: 200,
      height: 40,
    },
    description: siteConfig.description,
    sameAs: [siteConfig.linkedIn, siteConfig.github],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: 'sales@tekmorise.com',
        availableLanguage: 'English',
      },
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'support@tekmorise.com',
        availableLanguage: 'English',
      },
    ],
  }
}

export function websiteSchema(): SchemaObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    publisher: { '@id': `${siteConfig.url}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteConfig.url}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function breadcrumbSchema(
  items: Array<{ name: string; url: string }>
): SchemaObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${siteConfig.url}${item.url}`,
    })),
  }
}

export function faqSchema(faqs: Array<{ question: string; answer: string }>): SchemaObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function blogPostingSchema(post: {
  title: string
  description: string
  url: string
  publishedAt: string
  updatedAt: string
  image: string
  authorName: string
  authorUrl?: string
}): SchemaObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    url: post.url.startsWith('http') ? post.url : `${siteConfig.url}${post.url}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    image: post.image.startsWith('http') ? post.image : `${siteConfig.url}${post.image}`,
    author: {
      '@type': 'Person',
      name: post.authorName,
      url: post.authorUrl,
    },
    publisher: { '@id': `${siteConfig.url}/#organization` },
  }
}

export function serviceSchema(service: {
  name: string
  description: string
  url: string
}): SchemaObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    url: service.url.startsWith('http') ? service.url : `${siteConfig.url}${service.url}`,
    provider: { '@id': `${siteConfig.url}/#organization` },
  }
}

/* Shared base for the single-page schema types below — all describe "this page"
   and link back to the site-wide WebSite node rather than repeating it. */
function pageSchemaBase(
  type: string,
  page: { name: string; description: string; url: string }
): SchemaObject {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    name: page.name,
    description: page.description,
    url: page.url.startsWith('http') ? page.url : `${siteConfig.url}${page.url}`,
    isPartOf: { '@id': `${siteConfig.url}/#website` },
  }
}

export function webPageSchema(page: {
  name: string
  description: string
  url: string
}): SchemaObject {
  return pageSchemaBase('WebPage', page)
}

export function contactPageSchema(page: {
  name: string
  description: string
  url: string
}): SchemaObject {
  return pageSchemaBase('ContactPage', page)
}

// AboutPage links to the site's Organization node via mainEntity instead of
// re-emitting a duplicate Organization block (organizationSchema() already
// renders globally in the root layout on every page).
export function aboutPageSchema(page: {
  name: string
  description: string
  url: string
}): SchemaObject {
  return {
    ...pageSchemaBase('AboutPage', page),
    mainEntity: { '@id': `${siteConfig.url}/#organization` },
  }
}
