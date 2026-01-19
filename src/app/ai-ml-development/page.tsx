import CaseStudiesSlider from "@/components/ai-ml-development/case-studies-slider";
import Challenges from "@/components/ai-ml-development/challenges";
import ContactFormSection from "@/components/ai-ml-development/contact-form-section";
import CustomerReviews from "@/components/ai-ml-development/customer-reviews";
import EngagementModels from "@/components/ai-ml-development/engagement-models";
import FAQSection from "@/components/ai-ml-development/faq";
import HeroSection from "@/components/ai-ml-development/hero";
import IndustryUseCases from "@/components/ai-ml-development/industry-use-cases";
import ProcessSteps from "@/components/ai-ml-development/process-steps";
import SolutionsGrid from "@/components/ai-ml-development/solutions-grid";
import TechStack from "@/components/ai-ml-development/tech-stack";
import TechnicalSkills from "@/components/ai-ml-development/technical-skills";
import ClientLogos from "@/components/shared/trusted-clients";
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";

export default function AI_ML() {
    return (
       <main>
        <HeaderNavigation />
        <div>
        <HeroSection />
        <ClientLogos />
        <Challenges />
        <SolutionsGrid />
        <TechnicalSkills />
        <ProcessSteps />
        <CaseStudiesSlider />
        <IndustryUseCases />
        <TechStack />
        <EngagementModels/>
        <CustomerReviews />
        <FAQSection />
        <ContactFormSection />
        </div>
        <Footer />

       </main>
    );
}