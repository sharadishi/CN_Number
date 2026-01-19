import ContactForm from "@/components/events/ContactForm";
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";
import ExperienceService from "@/components/technologies/experience-service";
import FAQAccordion from "@/components/technologies/faq";
import HeroSection from "@/components/technologies/hero";
import SuccessStories from "@/components/technologies/success-stories";
import TechnologyTabs from "@/components/technologies/technology-tabs";
import TrustedBy from "@/components/shared/trusted-clients";

export default function Technologies() {
  return (
    <>
         <main className="min-h-screen">
        <HeaderNavigation />
        <div className="">
          <HeroSection />
          <TrustedBy />
          <TechnologyTabs />
          <ExperienceService />
          <SuccessStories />
          <ContactForm />
          <FAQAccordion />
        <Footer />
        </div>
        </main>
    </>
  );
}   