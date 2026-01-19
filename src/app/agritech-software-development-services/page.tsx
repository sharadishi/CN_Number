import ChallengesGrid from "@/components/agritech-software-development-services/challenges-grid";
import ContactForm from "@/components/agritech-software-development-services/contact-form";
import FAQSection from "@/components/agritech-software-development-services/faq";
import HeroSection from "@/components/agritech-software-development-services/hero";
import IndustriesServed from "@/components/agritech-software-development-services/industries-served";
import InnovativeAgritechSolutions from "@/components/agritech-software-development-services/innovative-solutions";
import ProvenProcess from "@/components/agritech-software-development-services/proven-process";
import ServiceOfferings from "@/components/agritech-software-development-services/service-offerings";
import StatsAndClients from "@/components/agritech-software-development-services/stats-and-clients";
import SuccessStories from "@/components/agritech-software-development-services/success-stories";
import TechStack from "@/components/agritech-software-development-services/tech-stack";
import Testimonials from "@/components/agritech-software-development-services/testimonials";
import WhitepaperCTA from "@/components/agritech-software-development-services/whitepaper-cta";
import WhyChooseUs from "@/components/agritech-software-development-services/why-choose-us";
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";

export default function AgritechSoftwareDevelopmentServices() {
    return (
       <main>
        <HeaderNavigation />
        <div>
             <HeroSection />
        <StatsAndClients />
        <InnovativeAgritechSolutions  />
        <ServiceOfferings />
        <ChallengesGrid />
        <ProvenProcess />
        <IndustriesServed />
        <WhitepaperCTA />
        <WhyChooseUs  />
        <TechStack />
        <SuccessStories />
        <Testimonials />
        <ContactForm />
        <FAQSection />
        </div>
        <Footer />
       </main>
    );
}