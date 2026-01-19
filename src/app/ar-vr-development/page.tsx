import ClientsLogo from "@/components/shared/trusted-clients";
import ContactForm from "@/components/ar-vr-development/ContactForm";
import DevelopmentProcess from "@/components/ar-vr-development/DevelopmentProcess";
import EngagementModels from "@/components/ar-vr-development/EngagementModels";
import FAQ from "@/components/ar-vr-development/FAQ";
import Hero from "@/components/ar-vr-development/Hero";
import IndustrySolutions from "@/components/ar-vr-development/IndustrySolutions";
import ServicesGrid from "@/components/ar-vr-development/ServicesGrid";
import TechnicalExpertise from "@/components/ar-vr-development/TechnicalExpertise";
import Testimonials from "@/components/ar-vr-development/Testimonials";
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";

export default function ARVRDevelopment() {
  return (
    <main>
      <HeaderNavigation />
      <div>
        <Hero />
        <ServicesGrid />
        <DevelopmentProcess />
        <ClientsLogo />
        <TechnicalExpertise />
        <IndustrySolutions />
        <EngagementModels />
        <Testimonials />
        <ContactForm />
        <FAQ />
      </div>
      <Footer />
    </main>
  );
}
