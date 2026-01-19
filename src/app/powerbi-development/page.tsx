import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";
import CustomSolutions from "@/components/powerbi-development/CustomSolutions";
import HeroSection from "@/components/powerbi-development/Hero";
import ImplementationApproach from "@/components/powerbi-development/ImplementationApproach";
import ClientLogos from "@/components/powerbi-development/ClientLogos";
import CaseStudies from "@/components/powerbi-development/CaseStudies";
import DiscussProject from "@/components/powerbi-development/DiscussProject";
import DeveloperExpertise from "@/components/powerbi-development/DeveloperExpertise";
import IndustryExpertise from "@/components/powerbi-development/IndustryExpertise";
import EngagementModels from "@/components/powerbi-development/EngagementModels";
import AwardsAndReviews from "@/components/powerbi-development/awards-recognition";
import WhyChooseUs from "@/components/powerbi-development/WhyChooseUs";
import LeadForm from "@/components/powerbi-development/LeadForm";
import FAQ from "@/components/powerbi-development/FAQ";
export default function PowerBiDevelopment() {
    return (
        <main>
            <HeaderNavigation />
            <div>
              <HeroSection />
        <CustomSolutions />
        <ImplementationApproach />
        <ClientLogos />
        <CaseStudies />
        <DiscussProject />
        <DeveloperExpertise />
        <IndustryExpertise />
        <EngagementModels />
        <AwardsAndReviews />
        <WhyChooseUs />
        <LeadForm />
        <FAQ />
            </div>
            <Footer />
        </main>
    );
}