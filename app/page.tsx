import { SiteHeader } from '@/components/site-header'
import { HeroSection } from '@/components/hero-section'
import { TrustStrip } from '@/components/trust-strip'
import { SolutionsSection } from '@/components/solutions-section'
import { CapabilitiesSection } from '@/components/capabilities-section'
import { StaffingPreviewSection } from '@/components/staffing-preview-section'
import { IndustriesSection } from '@/components/industries-section'
import { EngagementModelsSection } from '@/components/engagement-models-section'
import { AboutPreviewSection } from '@/components/about-preview-section'
import { CareersPreviewSection } from '@/components/careers-preview-section'
import { FinalCtaSection } from '@/components/final-cta-section'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <TrustStrip />
        <SolutionsSection />
        <CapabilitiesSection />
        <StaffingPreviewSection />
        <IndustriesSection />
        <EngagementModelsSection />
        <AboutPreviewSection />
        <CareersPreviewSection />
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </>
  )
}
