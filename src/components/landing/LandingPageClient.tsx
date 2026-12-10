'use client';

import { useState } from 'react';
import type { DemoRequestPayload, TeamSizeBracket } from '@/lib/pricing';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { PainPointsSection } from './PainPointsSection';
import { HowItWorksSection } from './HowItWorksSection';
import { UseCasesSection } from './UseCasesSection';
import { FeaturesSection } from './FeaturesSection';
import { TrustSection } from './TrustSection';
import { PricingSection } from './PricingSection';
import { EnterpriseSection } from './EnterpriseSection';
import { Footer } from './Footer';

export function LandingPageClient() {
  const [demoRequest, setDemoRequest] = useState<DemoRequestPayload>({
    bracket: '5-20',
    requestId: 0,
  });

  const handleRequestDemo = (bracket: TeamSizeBracket) => {
    setDemoRequest((prev) => ({
      bracket,
      requestId: prev.requestId + 1,
    }));
    const target = document.getElementById('doanh-nghiep');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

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
        <PricingSection onRequestDemo={handleRequestDemo} />
        <EnterpriseSection demoRequest={demoRequest} />
      </main>
      <Footer />
    </div>
  );
}
