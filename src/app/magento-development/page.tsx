"use client"
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";
import FAQSection from "@/components/magento-development/faq";
import HeroSection from "@/components/magento-development/hero";
import IntegrationSolutions from "@/components/magento-development/integration-solutions";
import ProcessSteps from "@/components/magento-development/process-steps";
import ServicesGrid from "@/components/magento-development/services-grid";

import CloudExpertise from "@/components/salesforce-development/cloud-expertise";
import IndustriesCatered from "@/components/salesforce-development/industries-catered";
import TrustedEnterprises from "@/components/salesforce-development/trusted-enterprises";

export default function MagentoDevelopment() {
    return (
       <main>
        <HeaderNavigation />
        <div>
              <HeroSection />
        <TrustedEnterprises />
        <ServicesGrid />
        <ProcessSteps />
        <CloudExpertise />
        <IntegrationSolutions />
        <IndustriesCatered />
      
        <FAQSection />
        </div>
        <Footer />

       </main>
    );
}