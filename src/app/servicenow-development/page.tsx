"use client"

import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";
import DevelopmentProcess from "@/components/servicenow-development/DevelopmentProcess";
import ExpertiseModules from "@/components/servicenow-development/expertise-modules";
import HeroSection from "@/components/servicenow-development/Hero";    
import ProjectCallout from "@/components/servicenow-development/project-callout";
import TrustedPartners from "@/components/shared/trusted-clients";
import Benefits from "@/components/servicenow-development/Benefits"; 
import IndustriesWeServe from "@/components/servicenow-development/industries";
import EngagementModels from "@/components/servicenow-development/EngagementModels";``
import CustomerReviews from "@/components/servicenow-development/customer-reviews";
import FAQ from "@/components/servicenow-development/FAQ";
import ContactForm from "@/components/servicenow-development/ContactForm";
import ServicesGrid from "@/components/servicenow-development/services-grid";

export default function ServiceNowDevelopment() {
    return (
      <main>
        <HeaderNavigation />
        <div>
        <HeroSection />                 
        <TrustedPartners />
        <ServicesGrid />
        <DevelopmentProcess />
        <ProjectCallout />
        <ExpertiseModules />
        <Benefits />
        <IndustriesWeServe />
        <EngagementModels />
        <CustomerReviews  />
        <FAQ />
        <ContactForm />
        </div>
        <Footer />
      </main>
    );
}