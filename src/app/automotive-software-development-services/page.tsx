import CaseStudies from "@/components/automotive-software-development-services/CaseStudies";
import Certifications from "@/components/automotive-software-development-services/Certifications";
import ClientLogos from "@/components/automotive-software-development-services/ClientLogos";
import ContactForm from "@/components/automotive-software-development-services/ContactForm";
import FAQ from "@/components/automotive-software-development-services/FAQ";
import Hero from "@/components/automotive-software-development-services/Hero";
import IndustriesServed from "@/components/automotive-software-development-services/IndustriesServed";
import PainPoints from "@/components/automotive-software-development-services/PainPoints";
import ProcessTimeline from "@/components/automotive-software-development-services/ProcessTimeline";
import ServicesGrid from "@/components/automotive-software-development-services/ServicesGrid";
import TechStack from "@/components/automotive-software-development-services/TechStack";
import Testimonials from "@/components/automotive-software-development-services/Testimonials";
import TransformSolutions from "@/components/automotive-software-development-services/TransformSolutions";
import TrustStats from "@/components/automotive-software-development-services/TrustStats";
import ValueProposition from "@/components/automotive-software-development-services/ValueProposition";
import WhitepaperCTA from "@/components/automotive-software-development-services/WhitepaperCTA";
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";

export default function AutomotiveSoftwareDevelopmentServices() {
  return (
    <main>
      <HeaderNavigation />
      <div>
        <Hero />
        <TrustStats />
        <ClientLogos />
        <TransformSolutions />
        <ServicesGrid />
        <PainPoints />
        <ProcessTimeline />
        <IndustriesServed />
        <WhitepaperCTA />
        <ValueProposition />
        <TechStack />
        <CaseStudies />
        <Testimonials />
        <ContactForm />
        <FAQ />
        <Certifications />
      </div>
      <Footer />
    </main>
  );
}
