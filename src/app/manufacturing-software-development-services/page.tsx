import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";
import ClientLogos from "@/components/shared/trusted-clients";
import EngagementModels from "@/components/manufacturing-software-development-services/engagement-models";
import FAQSection from "@/components/manufacturing-software-development-services/faq";
import Hero from "@/components/manufacturing-software-development-services/hero";
import ImplementationProcess from "@/components/manufacturing-software-development-services/implementation-process";
import IndustriesServed from "@/components/manufacturing-software-development-services/industries-served";
import IndustryTrends from "@/components/manufacturing-software-development-services/industry-trends";
import IntroContent from "@/components/manufacturing-software-development-services/intro-content";
import ServicesGrid from "@/components/manufacturing-software-development-services/services-grid";
import SuccessStories from "@/components/manufacturing-software-development-services/success-stories";
import TechStackTabs from "@/components/manufacturing-software-development-services/tech-stack-tabs";
import Testimonials from "@/components/manufacturing-software-development-services/testimonials";
import TrustStats from "@/components/manufacturing-software-development-services/trust-stats";
import WhitepaperBanner from "@/components/manufacturing-software-development-services/whitepaper-banner";
import WhyChooseUsSection from "@/components/manufacturing-software-development-services/why-choose-us";
import ContactForm from "@/components/manufacturing-software-development-services/contact-form";

export default function ManufacturingSoftwareDevelopmentServices() {
  return (
    <main>
      <HeaderNavigation />
      <div>
        <Hero />
        <TrustStats />
        <ClientLogos />
        <IntroContent />
        <ServicesGrid />
        <ImplementationProcess />
        <IndustriesServed />
        <WhitepaperBanner />
        <WhyChooseUsSection />
        <EngagementModels />
        <TechStackTabs />
        <IndustryTrends />
        <SuccessStories />
        <FAQSection />
        <Testimonials />
        <ContactForm />
      </div>
      <Footer />
    </main>
  );
}
