'use client';
import BFSIServices from "@/components/banking-finance-insurance-software-development-services/BFSIServices";
import ClientLogos from "@/components/banking-finance-insurance-software-development-services/ClientLogos";
import ContactForm from "@/components/banking-finance-insurance-software-development-services/ContactForm";
import DevelopmentProcess from "@/components/banking-finance-insurance-software-development-services/DevelopmentProcess";
import EngagementModels from "@/components/banking-finance-insurance-software-development-services/EngagementModels";
import Hero from "@/components/banking-finance-insurance-software-development-services/Hero";
import IndustriesCards from "@/components/banking-finance-insurance-software-development-services/IndustriesCards";
import ReviewsSection from "@/components/banking-finance-insurance-software-development-services/ReviewsSection";
import ServiceOverview from "@/components/banking-finance-insurance-software-development-services/ServiceOverview";
import SuccessStories from "@/components/banking-finance-insurance-software-development-services/SuccessStories";
import TechStack from "@/components/banking-finance-insurance-software-development-services/TechStack";
import TrustStats from "@/components/banking-finance-insurance-software-development-services/TrustStats";
import WhitepaperCTA from "@/components/banking-finance-insurance-software-development-services/WhitepaperCTA";
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";

export default function BankingFinanceInsuranceSoftwareDevelopmentServices() {
    return (
 <main>
    <HeaderNavigation />
    <div>
         <Hero />
        <TrustStats />
        <ClientLogos />
        <ServiceOverview />
        <BFSIServices />
        <DevelopmentProcess />
        <IndustriesCards />
        <WhitepaperCTA />
        <EngagementModels />
        <TechStack />
        <SuccessStories />
        <ReviewsSection />
        <ContactForm />
    </div>
    <Footer />
 </main>

    )
}