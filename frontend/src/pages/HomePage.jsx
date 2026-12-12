import React from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import Hero from '../components/Hero';
import CapabilitiesTicker from '../components/home/CapabilitiesTicker';
import ProblemsSection from '../components/home/ProblemsSection';
import HomeServicesSection from '../components/home/HomeServicesSection';
import HomeWebServicesSection from '../components/home/HomeWebServicesSection';
import IndustriesSection from '../components/home/IndustriesSection';
import WhyChooseUs from '../components/WhyChooseUs';
import HomeWorkSection from '../components/home/HomeWorkSection';
import WhyPartnerSection from '../components/home/WhyPartnerSection';
import Testimonials from '../components/Testimonials';
import AuditCTASection from '../components/home/AuditCTASection';
import HomeFAQSection from '../components/home/HomeFAQSection';
import ContactCTASection from '../components/home/ContactCTASection';
import LocationSection from '../components/home/LocationSection';

/**
 * HomePage Component (Route: /)
 * Clean alternating surface rhythm (#080A0D / #0E1318) with layered floating UI,
 * border-minimal cards, verified client testimonials, and un-boxed FAQ section.
 */
export default function HomePage({ onOpenConsultation }) {
  usePageMeta(
    'Performance Marketing & Modern Web Development',
    'GoHy Digitals helps businesses grow through data-driven digital marketing campaigns, high-converting websites, and structured performance funnels in Hyderabad and beyond.'
  );

  return (
    <div className="home-page">
      {/* 1. Hero Section & Layered Campaign Dashboard */}
      <Hero onOpenConsultation={onOpenConsultation} />

      {/* 2. Capabilities Strip */}
      <CapabilitiesTicker />

      {/* 3. Problems & The Fix */}
      <ProblemsSection onOpenConsultation={onOpenConsultation} />

      {/* 4. 10 Digital Marketing Services */}
      <HomeServicesSection onOpenConsultation={onOpenConsultation} />

      {/* 5. 8 Web Services */}
      <HomeWebServicesSection onOpenConsultation={onOpenConsultation} />

      {/* 6. 10 Industry Verticals */}
      <IndustriesSection />

      {/* 7. 4-Step Strategic Growth Framework */}
      <WhyChooseUs />

      {/* 8. Strategic Work Outcomes */}
      <HomeWorkSection onOpenConsultation={onOpenConsultation} />

      {/* 9. Why Partner With GoHy Digitals */}
      <WhyPartnerSection />

      {/* 10. Verified Client Testimonials */}
      <Testimonials />

      {/* 11. Free Marketing Audit CTA */}
      <AuditCTASection onOpenConsultation={onOpenConsultation} />

      {/* 12. Editorial FAQ Accordion */}
      <HomeFAQSection />

      {/* 13. Closing Contact CTA Banner */}
      <ContactCTASection onOpenConsultation={onOpenConsultation} />

      {/* 14. Hyderabad Office Location & Map */}
      <LocationSection />
    </div>
  );
}
