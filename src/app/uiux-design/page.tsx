"use client"
import ClientLogos from "@/components/howWeWork/client-logos";
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";
import ContactForm from "@/components/technologies/contact-form";
import CaseStudies from "@/components/uiux-design/CaseStudies";
import ComprehensiveServices from "@/components/uiux-design/comprehensiveServices";
import CoreElements from "@/components/uiux-design/coreElements";
import DesignApproach from "@/components/uiux-design/designApproach";
import EngagementModels from "@/components/uiux-design/EngagementModels";
import FAQ from "@/components/uiux-design/FAQ";
import Hero from "@/components/uiux-design/hero";
import HeroSection from "@/components/uiux-design/hero";
import LeadGeneration from "@/components/uiux-design/leadGeneration";
import PortfolioGallery from "@/components/uiux-design/PortfolioGallery";
import TechStack from "@/components/uiux-design/TechStack";
import Testimonials from "@/components/uiux-design/testimonials";

export default function UiUxDesign() {
    return (
        <div className="flex min-h-screen flex-col bg-white">
      <HeaderNavigation />
      <main>
       <Hero />
        <ComprehensiveServices />
        <DesignApproach />
        <ClientLogos />
        <LeadGeneration />
        <CoreElements />
        <TechStack />
        <CaseStudies />
        <EngagementModels />
        <Testimonials />
        <PortfolioGallery />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
    </div>
    )
}