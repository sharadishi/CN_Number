import AwardsRecognition from "@/components/healthcare-software-development-services/AwardsRecognition";
import CaseStudies from "@/components/healthcare-software-development-services/CaseStudies";
import ClientLogos from "@/components/healthcare-software-development-services/StatsAndClients";
import ComplianceInfo from "@/components/healthcare-software-development-services/ComplianceInfo";
import ContactForm from "@/components/healthcare-software-development-services/ContactForm";
import FAQ from "@/components/healthcare-software-development-services/FAQ";
import Hero from "@/components/healthcare-software-development-services/Hero";
import IndustriesServed from "@/components/healthcare-software-development-services/IndustriesServed";
import KeyFeatures from "@/components/healthcare-software-development-services/KeyFeatures";
import PartnershipModels from "@/components/healthcare-software-development-services/PartnershipModels";
import ServicesGrid from "@/components/healthcare-software-development-services/ServicesGrid";
import StatsBanner from "@/components/healthcare-software-development-services/StatsBanner";
import TechStack from "@/components/healthcare-software-development-services/TechStack";
import Testimonials from "@/components/healthcare-software-development-services/Testimonials";
import WhitepaperCTA from "@/components/healthcare-software-development-services/WhitepaperCTA";
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";
import StatsAndClients from "@/components/healthcare-software-development-services/StatsAndClients";
import HealthcareServicesList from "@/components/healthcare-software-development-services/healthcare-services-list";

export default function HealthcareSoftwareDevelopmentServices() {
    return(
        <main>
            <HeaderNavigation />
            <div>
                    <Hero />
                    <StatsAndClients />
                    <HealthcareServicesList />
                    <ComplianceInfo />
                    <KeyFeatures />
                    {/* <StatsBanner /> */}
                    <IndustriesServed />
                    <WhitepaperCTA />
                    <PartnershipModels />
                    <AwardsRecognition />
                    <ServicesGrid />
                    <CaseStudies />
                    <TechStack />
                    <Testimonials />   
                    <ContactForm />
                    <FAQ />


        <ContactForm />
        <FAQ />
            </div>
            <Footer />
        </main>
    );
}