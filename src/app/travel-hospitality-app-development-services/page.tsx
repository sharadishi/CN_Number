import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";
import AwardsStrip from "@/components/travel-hospitality-app-development-services/awards-strip";
import ClientLogos from "@/components/travel-hospitality-app-development-services/client-logos";
import ComprehensiveServices from "@/components/travel-hospitality-app-development-services/comprehensive-services";
import ContactFormSection from "@/components/travel-hospitality-app-development-services/contact-form";
import FAQ from "@/components/travel-hospitality-app-development-services/faq";
import HeroSection from "@/components/travel-hospitality-app-development-services/hero";
import HowWeDeliver from "@/components/travel-hospitality-app-development-services/how-we-deliver";
import IndustriesServedSection from "@/components/travel-hospitality-app-development-services/industries-served";
import IndustryChallenges from "@/components/travel-hospitality-app-development-services/industry-challenges";
import PersonalizedExperiences from "@/components/travel-hospitality-app-development-services/personalized-experiences";
import SuccessStories from "@/components/travel-hospitality-app-development-services/success-stories";
import TechnologyStack from "@/components/travel-hospitality-app-development-services/technology-stack";
import TestimonialsSection from "@/components/travel-hospitality-app-development-services/testimonials";
import TrustStats from "@/components/travel-hospitality-app-development-services/trust-stats";
import WhitepaperBanner from "@/components/travel-hospitality-app-development-services/whitepaper-banner";
import WhyChooseUsSection from "@/components/travel-hospitality-app-development-services/why-choose-us";

export default function TravelHospitalityAppDevelopmentServices() {
    return (
        <main>
            <HeaderNavigation />
            <div>
             <HeroSection />
        <TrustStats />
        <ClientLogos />
        <PersonalizedExperiences />
        <ComprehensiveServices />
        <IndustryChallenges />
        <HowWeDeliver />
        <IndustriesServedSection />
        <WhitepaperBanner />
        <WhyChooseUsSection />
        <TechnologyStack />
        <SuccessStories />
        <TestimonialsSection />
        <ContactFormSection />
        <FAQ />
        <AwardsStrip />
            </div>
            <Footer />
        </main>
    )
}