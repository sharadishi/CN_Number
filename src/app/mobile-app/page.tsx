import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";
import CaseStudiesCarousel from "@/components/mobile-app/case-studies-carousel";
import ContactForm from "@/components/mobile-app/contact-form";
import CostCalculator from "@/components/mobile-app/cost-calculator";
import EmergingTech from "@/components/mobile-app/emerging-tech";
import EngagementModels from "@/components/mobile-app/engagement-models";
import FAQSection from "@/components/mobile-app/faq";
import HeroSection from "@/components/mobile-app/hero";
import HiringSteps from "@/components/mobile-app/hiring-steps";
import IndustryAwards from "@/components/mobile-app/industry-awards";
import MethodologiesSection from "@/components/mobile-app/methodologies";
import ProcessSteps from "@/components/mobile-app/process-steps";
import ServicesGrid from "@/components/mobile-app/services-grid";
import TechStackTabbed from "@/components/mobile-app/tech-stack-tabbed";
import TestimonialsSection from "@/components/mobile-app/testimonials";
import TrustLogos from "@/components/mobile-app/trust-logos";

export default function MobileApp() {
  return (
    <main>
      <HeaderNavigation />
      <div>
        <HeroSection />
        <ServicesGrid />
        <ProcessSteps />
        <TrustLogos />
        <MethodologiesSection />
        <CaseStudiesCarousel />
        <TechStackTabbed />
        <EmergingTech />
        <EngagementModels />
        <CostCalculator />
        <HiringSteps />
        <IndustryAwards />
        <TestimonialsSection />
        <ContactForm />
        <FAQSection />
      </div>
      <Footer />
    </main>
  );
}
