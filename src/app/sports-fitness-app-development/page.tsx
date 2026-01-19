'use client';
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";
import AwardsCertifications from "@/components/sports-fitness-app-development/AwardsCertifications";
import ChallengesSection from "@/components/sports-fitness-app-development/ChallengesSection";
import ClientLogos from "@/components/shared/trusted-clients";
import ContactForm from "@/components/sports-fitness-app-development/ContactForm";
import DevelopmentProcess from "@/components/sports-fitness-app-development/DevelopmentProcess";
import HeroSection from "@/components/sports-fitness-app-development/Hero";
import IndustriesServed from "@/components/sports-fitness-app-development/IndustriesServed";
import ServicesGrid from "@/components/sports-fitness-app-development/ServicesGrid";
import StatsBanner from "@/components/sports-fitness-app-development/StatsBanner";
import SuccessStories from "@/components/sports-fitness-app-development/SuccessStories";
import TechnologyTabs from "@/components/sports-fitness-app-development/TechnologyTabs";
import WhitepaperCTA from "@/components/sports-fitness-app-development/WhitepaperCTA";
import WhyChooseUs from "@/components/sports-fitness-app-development/WhyChooseUs";
import PoweringExperiences from "@/components/sports-fitness-app-development/PoweringExperiences";
import Reviews from "@/components/sports-fitness-app-development/Reviews";
import FAQ from "@/components/sports-fitness-app-development/FAQ";

export default function SportsFitnessAppDevelopment() {
  return (
    <main>
      <HeaderNavigation />
      <div>
        <HeroSection />
        <StatsBanner />
        <ClientLogos />
        <PoweringExperiences />
        <ServicesGrid />
        <ChallengesSection />
        <DevelopmentProcess />
        <IndustriesServed />
        <WhitepaperCTA />
        <WhyChooseUs />
        <TechnologyTabs />
        <SuccessStories />
        <Reviews />
        <ContactForm />
        <FAQ />
        <AwardsCertifications />
      </div>
      <Footer />
    </main>
  );
}
