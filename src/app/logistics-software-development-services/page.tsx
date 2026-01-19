import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";
import Advantage from "@/components/logistics-software-development-services/Advantage";
import Hero from "@/components/logistics-software-development-services/Hero";
import { DeliveryProcess, ExcellenceFeatures, Faq, IndustriesServed, SuccessStories, TrustStats, WhitepaperCTA, WhyTrustUs, ContactForm, Testimonials } from "@/components/logistics-software-development-services/MainContent";
import ServiceList from "@/components/logistics-software-development-services/ServiceList";
import TechStack from "@/components/logistics-software-development-services/TechStack";

export default function LogisticsSoftwareDevelopmentServices() {
    return (
       <main>
        <HeaderNavigation />
        <div>
             <Hero />
        <TrustStats />
        <Advantage />
        <ServiceList />
        <ExcellenceFeatures />
        <DeliveryProcess />
        <IndustriesServed  />
        <WhitepaperCTA />
        <WhyTrustUs />
        <TechStack />
        <SuccessStories />
        <Testimonials />
        <ContactForm />
        <Faq />
        </div>
        <Footer />
       </main>
    );
}