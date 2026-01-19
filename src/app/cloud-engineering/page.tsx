import AdditionalServices from "@/components/cloud-engineering/additional-services";
import BlogInsights from "@/components/cloud-engineering/blog-insights";
import CaseStudiesSlider from "@/components/cloud-engineering/case-studies-slider";
import CoreExpertise from "@/components/cloud-engineering/core-expertise";
import CTABanner from "@/components/cloud-engineering/cta-banner";
import DeploymentModels from "@/components/cloud-engineering/deployment-models";
import FAQAccordion from "@/components/cloud-engineering/faq";
import HeroSection from "@/components/cloud-engineering/hero";
import LeadFormSection from "@/components/cloud-engineering/lead-form";
import ProcessSection from "@/components/cloud-engineering/process";
import RecognitionBadges from "@/components/cloud-engineering/recognition-badges";
import ServicesGrid from "@/components/cloud-engineering/services-grid";
import TechStackTabs from "@/components/cloud-engineering/tech-stack-tabs";
import Testimonials from "@/components/cloud-engineering/testimonials";
import TrustedBy from "@/components/cloud-engineering/trusted-by";
import WhyChooseUs from "@/components/cloud-engineering/why-choose-us";
import EngagementModels from "@/components/cloud-engineering/engagement-models";
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";

export default function CloudEngineering() {
    return (
      <main>
        <HeaderNavigation />
        <div className="">
        <HeroSection />
        <TrustedBy />
        <ServicesGrid />
        <ProcessSection />
        <CTABanner  />
        <CoreExpertise />
        <TechStackTabs />
        <CaseStudiesSlider />
        <DeploymentModels />
        <EngagementModels />
        <AdditionalServices />
        <RecognitionBadges />
        <Testimonials />
        <WhyChooseUs />
        <LeadFormSection />
        <BlogInsights />
        <FAQAccordion />
        </div>
        <Footer />
      </main>
    );
}