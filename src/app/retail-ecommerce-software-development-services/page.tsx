import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";
import ClientLogos from "@/components/retail-ecommerce-software-development-services/client-logos";
import ContactForm from "@/components/retail-ecommerce-software-development-services/contact-form";
import DevelopmentApproach from "@/components/retail-ecommerce-software-development-services/development-approach";
import FAQs from "@/components/retail-ecommerce-software-development-services/faqs";
import Hero from "@/components/retail-ecommerce-software-development-services/hero";
import IndustriesServe from "@/components/retail-ecommerce-software-development-services/industries-serve";
import KeyFeatures from "@/components/retail-ecommerce-software-development-services/key-features";
import PartnerInnovation from "@/components/retail-ecommerce-software-development-services/partner-innovation";
import ServicesList from "@/components/retail-ecommerce-software-development-services/services-list";
import SuccessStories from "@/components/retail-ecommerce-software-development-services/success-stories";
import TechExpertise from "@/components/retail-ecommerce-software-development-services/tech-expertise";
import Testimonials from "@/components/retail-ecommerce-software-development-services/testimonials";
import TrustStats from "@/components/retail-ecommerce-software-development-services/trust-stats";
import WhitepaperBanner from "@/components/retail-ecommerce-software-development-services/whitepaper-banner";
import WhyTrustUs from "@/components/retail-ecommerce-software-development-services/why-trust-us";

export default function RetailEcommerceSoftwareDevelopmentServices() {
    return (
        <main>
            <HeaderNavigation />
            <div>
        <Hero />
        <TrustStats />
        <ClientLogos />
        <PartnerInnovation />
        <ServicesList />
        <KeyFeatures />
        <DevelopmentApproach />
        <TechExpertise />
        <IndustriesServe />
        <WhitepaperBanner />
        <WhyTrustUs />
        <SuccessStories />
        <Testimonials />
        <ContactForm />
        <FAQs />
            </div>
            <Footer />  
        </main>
    );
}