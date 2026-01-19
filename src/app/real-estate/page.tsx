'use client';

import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";
import AdvancedTechGrid from "@/components/real-estate/advanced-tech-grid";
import AdvantageCards from "@/components/real-estate/advantage-cards";
import ContactFooterForm from "@/components/real-estate/contact-footer-form";
import EndToEndSolutions from "@/components/real-estate/end-to-end-solutions";
import HeroSection from "@/components/real-estate/hero";
import IndustriesServe from "@/components/real-estate/industries-serve";
import InnovationPartner from "@/components/real-estate/innovation-partner";
import ProcessSteps from "@/components/real-estate/process-steps";
import ServicesAccordion from "@/components/real-estate/services-accordion";
import StatsAndClients from "@/components/real-estate/stats-and-clients";
import SuccessStories from "@/components/real-estate/success-stories";
import TestimmionalsSection from "@/components/real-estate/testimonials";
import WhitepaperCTA from "@/components/real-estate/whitepaper-cta";
import WhyPropTech from "@/components/real-estate/why-proptech";

export default function RealEstate() {
    return (
 <main>
    <HeaderNavigation />
    <div>
         <HeroSection />
        <StatsAndClients />
        <WhyPropTech />
        <InnovationPartner />
        <ServicesAccordion />
        <AdvantageCards />
        <EndToEndSolutions />
        <IndustriesServe />
        <WhitepaperCTA />
        <ProcessSteps />
        <AdvancedTechGrid />
        <SuccessStories />
        <TestimmionalsSection />
        <ContactFooterForm />
    </div>
    <Footer />
 </main>
    );
}