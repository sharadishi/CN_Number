import CaseStudiesCarousel from "@/components/e-commerce/case-studies-carousel";
import ClientsLogoCloud from "@/components/e-commerce/clients-logo-cloud";
import ContactFormSection from "@/components/e-commerce/contact-form";
import EmergingTechSection from "@/components/e-commerce/emerging-tech";
import EngagementModels from "@/components/e-commerce/engagement-models";
import FAQ from "@/components/e-commerce/faq";
import HeroSection from "@/components/e-commerce/hero";
import PlatformsGrid from "@/components/e-commerce/platforms-grid";
import ProcessSteps from "@/components/e-commerce/process-steps";
import ServicesGrid from "@/components/e-commerce/services-grid";
import Testimonials from "@/components/e-commerce/testimonials";
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";

export default function ECommerce() {
    return (
        <main>
            <HeaderNavigation />
        <div>
        <HeroSection />
        <ServicesGrid />
        <ProcessSteps />
        <ClientsLogoCloud />
        <CaseStudiesCarousel />
        <PlatformsGrid />
        <EmergingTechSection />
        <EngagementModels />
        <Testimonials />
        <ContactFormSection />
        <FAQ />
        </div>
            <Footer />
        </main>
    );
}