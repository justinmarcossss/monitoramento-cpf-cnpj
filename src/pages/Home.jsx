import React from 'react';
import HeroSection from '@/components/landing-v2/HeroSection';
import MonitoringInfoSection from '@/components/landing-v2/MonitoringInfoSection';
import WhyMonitorSection from '@/components/landing-v2/WhyMonitorSection';
import QuizSection from '@/components/landing-v2/QuizSection';
import FeaturesSection from '@/components/landing-v2/FeaturesSection';

import Footer from '@/components/landing-v2/Footer';

export default function Home() {
  return (
    <main className="bg-[#F7F8FA] min-h-screen" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Hero com efeito Antigravity */}
      <HeroSection />

      <section className="pt-0 mt-0 mb-20">
        <QuizSection />
      </section>

      <section className="pt-4 pb-16">
        <MonitoringInfoSection />
      </section>

      <section className="pt-4 pb-16">
        <WhyMonitorSection />
      </section>

      <section className="pt-4 pb-16">
        <FeaturesSection />
      </section>

      <Footer />
    </main>
  );
}
