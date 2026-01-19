import BenefitsSection from "@/components/data-engineering/benefits";
import CaseStudies from "@/components/data-engineering/case-studies";
import ComprehensiveServices from "@/components/data-engineering/comprehensive-services";
import ContactFormSection from "@/components/data-engineering/contact-form";
import CustomerReviews from "@/components/data-engineering/customer-reviews";
import DiscussProjectSection from "@/components/data-engineering/discuss-project";
import EmergingTechSection from "@/components/data-engineering/emerging-tech";
import EngagementModels from "@/components/data-engineering/engagement-models";
import FAQSection from "@/components/data-engineering/faq";
import HeroSection from "@/components/data-engineering/hero";
import ProcessSection from "@/components/data-engineering/process";
import TechStackExplorer from "@/components/data-engineering/tech-stack";
import TrustLogos from "@/components/shared/trusted-clients";
import WhyChooseUs from "@/components/data-engineering/why-choose-us";
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";

export default function DataEngineering() {
  return (
    <main>
      <HeaderNavigation />
      <div>
        <HeroSection />
        <BenefitsSection />
        <ComprehensiveServices />
        <ProcessSection />
        <TrustLogos />
        <DiscussProjectSection />
        <TechStackExplorer />
        <CaseStudies />
        <EmergingTechSection />
        <EngagementModels />
        <CustomerReviews />
        <WhyChooseUs />
        <ContactFormSection />
        <FAQSection />
      </div>
      <Footer />
    </main>
  );
}
