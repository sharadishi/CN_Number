import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";
import TrustLogos from "@/components/mobile-app/trust-logos";
import AwardsBar from "@/components/testing-qa/AwardsBar";
import ContactForm from "@/components/testing-qa/ContactForm";
import DiscussionCallout from "@/components/testing-qa/DiscussionCallout";
import EngagementModels from "@/components/testing-qa/EngagementModels";
import FAQ from "@/components/testing-qa/FAQ";
import Hero from "@/components/testing-qa/Hero";
import LatestBlogs from "@/components/testing-qa/LatestBlogs";
import OnboardingSteps from "@/components/testing-qa/OnboardingSteps";
import QAProcess from "@/components/testing-qa/QAProcess";
import ServicesGrid from "@/components/testing-qa/ServicesGrid";
import TestimonialSection from "@/components/testing-qa/Testimonials";
import ToolsUsed from "@/components/testing-qa/ToolsUsed";
import WhyHireUs from "@/components/testing-qa/WhyHireUs";

export default function TestingQA() {
  return (
    <main>
      <HeaderNavigation />
      <div>
        <Hero />
        <ServicesGrid />
        <QAProcess />
        <DiscussionCallout />
        <TrustLogos />
        <ToolsUsed />
        <EngagementModels />
        <OnboardingSteps />
        <AwardsBar />
        <TestimonialSection />
        <WhyHireUs />
        <ContactForm />
        <LatestBlogs />
        <FAQ />
      </div>
      <Footer />
    </main>
  );
}
