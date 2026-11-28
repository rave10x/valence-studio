import { HeroSection } from "@/components/sections/hero-section";
import { TrustIntroSection } from "@/components/sections/trust-intro-section";
import { ServicesSection } from "@/components/sections/services-section";
import { WorkSection } from "@/components/sections/work-section";
import { WhyChooseUsSection } from "@/components/sections/why-choose-us-section";
import { ProcessSection } from "@/components/sections/process-section";
import { StatsSection } from "@/components/sections/stats-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { FaqSection } from "@/components/sections/faq-section";
import { ContactCtaSection } from "@/components/sections/contact-cta-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustIntroSection />
      <WorkSection />
      <ServicesSection />
      <StatsSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <TestimonialsSection />
      <PricingSection />
      <FaqSection />
      <ContactCtaSection />
    </>
  );
}
