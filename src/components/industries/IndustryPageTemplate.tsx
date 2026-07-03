import type { IndustryConfig } from '@/types/industry'
import { breadcrumbSchema, serviceSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/JsonLd'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { RevealSection } from '@/components/ui/RevealSection'
import { BackToTop } from '@/components/ui/BackToTop'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { RelatedSolutions } from '@/components/sections/RelatedSolutions'
import { IndustryHero } from './IndustryHero'
import { IndustryChallenges } from './IndustryChallenges'
import { IndustryHowWeHelp } from './IndustryHowWeHelp'
import { IndustrySolutions } from './IndustrySolutions'
import { IndustryUseCases } from './IndustryUseCases'
import { IndustryMetrics } from './IndustryMetrics'
import { IndustryRelated } from './IndustryRelated'
import { IndustryCta } from './IndustryCta'

/**
 * Renders a full industry solution page from a single IndustryConfig object.
 * Adding a new industry page is: create a config in src/data/industries/,
 * then a page.tsx that passes it to this template — no markup duplication.
 */
export function IndustryPageTemplate({ industry }: { industry: IndustryConfig }) {
  const canonicalUrl = industry.seo.canonical ?? `/solutions/${industry.slug}`
  const description = industry.seo.description ?? ''

  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: industry.breadcrumbLabel, url: canonicalUrl },
        ])}
      />
      <JsonLd
        schema={serviceSchema({
          name: industry.name,
          description,
          url: canonicalUrl,
        })}
      />
      <ScrollProgress />
      <BackToTop />
      <main>
        <Breadcrumb items={[{ label: 'Solutions' }, { label: industry.breadcrumbLabel }]} />
        <IndustryHero industry={industry} />
        <RevealSection>
          <IndustryChallenges industry={industry} />
        </RevealSection>
        <RevealSection>
          <IndustryHowWeHelp industry={industry} />
        </RevealSection>
        <RevealSection>
          <IndustrySolutions industry={industry} />
        </RevealSection>
        <RevealSection>
          <IndustryUseCases industry={industry} />
        </RevealSection>
        <RevealSection>
          <IndustryMetrics industry={industry} />
        </RevealSection>
        <RevealSection>
          <RelatedSolutions slugs={industry.relatedSolutionSlugs} />
        </RevealSection>
        <RevealSection>
          <IndustryRelated industry={industry} />
        </RevealSection>
        <IndustryCta industry={industry} />
      </main>
    </>
  )
}
