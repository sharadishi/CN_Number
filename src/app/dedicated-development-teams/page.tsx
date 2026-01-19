import CompanyStats from "@/components/dedicated-development-teams/company-stats";
import ContactFormSection from "@/components/dedicated-development-teams/contact-form-section";
import FAQSection from "@/components/dedicated-development-teams/faq-section";
import GlobalExpertiseList from "@/components/dedicated-development-teams/global-expertise-list";
import HeroSection from "@/components/dedicated-development-teams/hero";
import ProcessSteps from "@/components/dedicated-development-teams/process-steps";
import StartSmallScaleFast from "@/components/dedicated-development-teams/start-small-scale-fast";
import TechnologyStack from "@/components/dedicated-development-teams/technology-stack";
import TestimonialsSection from "@/components/dedicated-development-teams/testimonials";
import TrustedBrands from "@/components/dedicated-development-teams/trusted-brands";
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";

export default function DedicatedDevelopmentTeams() {
    return(
        <main>
            <HeaderNavigation />
            <div className="">
                   <HeroSection />
        <StartSmallScaleFast />
        <GlobalExpertiseList />
        <TrustedBrands />
        <ProcessSteps />
        <TechnologyStack />
        <CompanyStats />
        <TestimonialsSection />
        <ContactFormSection />
        <FAQSection />
            </div>
            <Footer />
        </main>
    );
}