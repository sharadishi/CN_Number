import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";
import ContactForm from "@/components/staff-augmentation/ContactForm";
import DevelopmentCenters from "@/components/staff-augmentation/DevelopmentCenters";
import EngagementModels from "@/components/staff-augmentation/EngagementModels";
import FAQ from "@/components/staff-augmentation/FAQ";
import Hero from "@/components/staff-augmentation/Hero";
import HowItWorks from "@/components/staff-augmentation/HowItWorks";
import Industries from "@/components/staff-augmentation/Industries";
import TechStack from "@/components/staff-augmentation/TechStack";
import Testimonials from "@/components/staff-augmentation/Testimonials";
import WhyChooseUs from "@/components/staff-augmentation/WhyChooseUs";
import TrustedBy from "@/components/shared/trusted-clients";

export default function staffAugmentation() {
  return (
    <main>
      <HeaderNavigation />
      <div>
        <Hero />
        <TrustedBy />
        <WhyChooseUs />
        <EngagementModels />
        <HowItWorks />
        <Industries />
        <TechStack />
        <DevelopmentCenters />
        <Testimonials />
        <ContactForm />
        <FAQ />
      </div>
      <Footer />
    </main>
  );
}
