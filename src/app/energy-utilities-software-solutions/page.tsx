'use client';

import ClientLogoSection from "@/components/energy-utilities-software-solutions/client-logos";
import ContactForm from "@/components/energy-utilities-software-solutions/contact-form";
import DigitalExcellence from "@/components/energy-utilities-software-solutions/digital-excellence";
import FAQSection from "@/components/energy-utilities-software-solutions/faq";
import HeroSection from "@/components/energy-utilities-software-solutions/hero";
import IndustriesServed from "@/components/energy-utilities-software-solutions/industries-served";
import IndustrySolutions from "@/components/energy-utilities-software-solutions/industry-solutions";
import PainPoints from "@/components/energy-utilities-software-solutions/pain-points";
import ProcessFlow from "@/components/energy-utilities-software-solutions/process-flow";
import StatisticsBar from "@/components/energy-utilities-software-solutions/statistics-bar";
import SuccessStories from "@/components/energy-utilities-software-solutions/success-stories";
import TechStack from "@/components/energy-utilities-software-solutions/tech-stack";
import Testimonials from "@/components/energy-utilities-software-solutions/testimonials";
import WhitepaperBanner from "@/components/energy-utilities-software-solutions/whitepaper-banner";
import WhyChooseUs from "@/components/energy-utilities-software-solutions/why-choose-us";
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";

export default function EnergyUtilitiesSoftwareSolutions() {
    return (
       <main>
        <HeaderNavigation />
        <div>
        <HeroSection />
        <StatisticsBar />
        <ClientLogoSection />
        <DigitalExcellence />
        <IndustrySolutions />
        <PainPoints />
        <ProcessFlow />
        <IndustriesServed />
        <WhitepaperBanner />
        <WhyChooseUs />
        <TechStack />
        <SuccessStories />
        <Testimonials />
        <ContactForm />
        <FAQSection />
        </div>
        <Footer />
       </main>
    )
}