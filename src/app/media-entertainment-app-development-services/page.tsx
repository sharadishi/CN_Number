import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";
import ContactForm from "@/components/media-entertainment-app-development-services/contact-form";
import FAQ from "@/components/media-entertainment-app-development-services/faq";
import Hero from "@/components/media-entertainment-app-development-services/hero";
import IndustriesServed from "@/components/media-entertainment-app-development-services/industries-served";
import PainPoints from "@/components/media-entertainment-app-development-services/pain-points";
import ProcessSteps from "@/components/media-entertainment-app-development-services/process-steps";
import ServicesList from "@/components/media-entertainment-app-development-services/services-list";
import StatsAndClients from "@/components/media-entertainment-app-development-services/stats-and-clients";
import TechnologyStack from "@/components/media-entertainment-app-development-services/technology-stack";
import TestimonialsSection from "@/components/media-entertainment-app-development-services/testimonials";
import UnlockPossibilities from "@/components/media-entertainment-app-development-services/unlock-possibilities";
import WhitepaperCTA from "@/components/media-entertainment-app-development-services/whitepaper-cta";
import WhyChooseUs from "@/components/media-entertainment-app-development-services/why-choose-us";
import SuccessStories from "@/components/media-entertainment-app-development-services/success-stories";

export default function MediaEntertainmentAppDevelopmentServices() {
    return (
       <main>
        <HeaderNavigation />
        <div>
           <Hero />
        <StatsAndClients />
        <UnlockPossibilities />
        <ServicesList />
        <PainPoints />
        <ProcessSteps />
        <IndustriesServed />
        <WhitepaperCTA />
        <WhyChooseUs />
        <TechnologyStack />
        <SuccessStories />
        <TestimonialsSection />
        <ContactForm />
        <FAQ />
        </div>
        <Footer />
       </main>
    )
}