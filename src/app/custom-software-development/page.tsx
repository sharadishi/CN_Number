import CaseStudies from "@/components/custom-software-development/CaseStudies";
import Challenges from "@/components/custom-software-development/Challenges";
import FAQ from "@/components/custom-software-development/FAQ";
import FinalCTA from "@/components/custom-software-development/FinalCTA";
import Hero from "@/components/custom-software-development/Hero";
import Process from "@/components/custom-software-development/Process";
import Testimonials from "@/components/custom-software-development/Testimonials";
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";

export default function CustomSoftwareDevelopment() {
  return (
    <main>
      <HeaderNavigation />
      <div className="pt-16">
        <Hero />
        <Challenges />
        <Process />
        <CaseStudies />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </div>
      <Footer />
    </main>
  );
}
