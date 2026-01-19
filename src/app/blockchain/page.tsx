import ContactForm from "@/components/blockchain/ContactForm";
import DevelopmentProcess from "@/components/blockchain/DevelopmentProcess";
import EngagementModels from "@/components/blockchain/EngagementModels";
import FAQ from "@/components/blockchain/FAQ";
import Hero from "@/components/blockchain/Hero";
import NetworkSolutions from "@/components/blockchain/NetworkSolutions";
import ServiceCards from "@/components/blockchain/ServiceCards";
import TechStack from "@/components/blockchain/TechStack";
import TestimonialsSection from "@/components/blockchain/Testimonials";
import TrustLogos from "@/components/blockchain/TrustLogos";
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";

export default function Blockchain() {
    return (
      <main>
        <HeaderNavigation />
        <div >
              <Hero />
      <ServiceCards />
      <DevelopmentProcess />
      <TrustLogos />
      <NetworkSolutions />
      <TechStack />
      <EngagementModels />
      <TestimonialsSection />
      <ContactForm />
      <FAQ />
        </div>
        <Footer />
      </main>
    );
}