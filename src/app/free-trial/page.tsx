import ExperienceService from "@/components/free-trial/experience-service";
import FinalCTAForm from "@/components/free-trial/final-cta-form";
import HeroSection from "@/components/free-trial/hero";
import HowItWorks from "@/components/free-trial/how-it-works";
import TechStack from "@/components/free-trial/tech-stack";
import TermsAndConditions from "@/components/free-trial/terms-conditions";
import Testimonials from "@/components/free-trial/testimonials";
import TrustLogos from "@/components/free-trial/trust-logos";
import WhoIsItFor from "@/components/free-trial/who-is-it-for";
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";

export default function FreeTrial() {
    return (
        <main>
            <HeaderNavigation />
            <div className="">
                <HeroSection />
                <TrustLogos />
                <HowItWorks />
                <WhoIsItFor />
                <ExperienceService />
                <TechStack />
                <TermsAndConditions />
                <Testimonials />
                <FinalCTAForm />
            </div>
            <Footer />
        </main>
    )
}
