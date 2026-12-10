'use client';

import type { DemoRequestPayload } from '@/lib/pricing';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { PainPointsSection } from './PainPointsSection';
import { HowItWorksSection } from './HowItWorksSection';
import { UseCasesSection } from './UseCasesSection';
import { FeaturesSection } from './FeaturesSection';
import { TrustSection } from './TrustSection';
import { EnterpriseSection } from './EnterpriseSection';
import { Footer } from './Footer';

const DEFAULT_DEMO_REQUEST: DemoRequestPayload = {
  bracket: '5-20',
  requestId: 0,
};

export function LandingPageClient() {
  return (
    <div className="min-h-screen bg-white text-brand-body">
      <Navbar />
      <main>
        <HeroSection />
        <PainPointsSection />
        <HowItWorksSection />
        <UseCasesSection />
        <FeaturesSection />
        <TrustSection />
        <EnterpriseSection demoRequest={DEFAULT_DEMO_REQUEST} />
      </main>
      <Footer />
    </div>
  );
}
