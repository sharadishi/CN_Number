'use client';
import AwardsBanner from "@/components/elearning-software-development-services/AwardsBanner";
import CaseStudies from "@/components/elearning-software-development-services/CaseStudies";
import ChallengesGrid from "@/components/elearning-software-development-services/ChallengesGrid";
import ClientLogos from "@/components/shared/trusted-clients";
import ContactForm from "@/components/elearning-software-development-services/ContactForm";
import DevelopmentProcess from "@/components/elearning-software-development-services/DevelopmentProcess";
import FAQ from "@/components/elearning-software-development-services/FAQ";
import Hero from "@/components/elearning-software-development-services/Hero";
import IndustriesGrid from "@/components/elearning-software-development-services/IndustriesGrid";
import IntroContent from "@/components/elearning-software-development-services/IntroContent";
import ServicesList from "@/components/elearning-software-development-services/ServicesList";
import StatsBanner from "@/components/elearning-software-development-services/StatsBanner";
import TechStack from "@/components/elearning-software-development-services/TechStack";
import Testimonials from "@/components/elearning-software-development-services/Testimonials";
import WhitepaperCTA from "@/components/elearning-software-development-services/WhitepaperCTA";
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";

export default function ElearningSoftwareDevelopmentServices() {
  return (
    <main>
      <HeaderNavigation />
      <div>
        <Hero />
        <StatsBanner />
        <ClientLogos />
        <IntroContent />
        <ServicesList />
        <ChallengesGrid />
        <DevelopmentProcess />
        <IndustriesGrid />
        <WhitepaperCTA />
        <TechStack />
        <CaseStudies />
        <Testimonials />
        <ContactForm />
        <FAQ />
        <AwardsBanner />
      </div>
      <Footer />
    </main>
  );
}
