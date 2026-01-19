import Awards from "@/components/fixed-cost/awards";
import YourBenefits from "@/components/fixed-cost/benefits";
import ComparisonTable from "@/components/fixed-cost/comparison-table";
import CTABanner from "@/components/fixed-cost/cta-banner";
import DevelopmentPathSection from "@/components/fixed-cost/development-path";
import FAQ from "@/components/fixed-cost/faq";
import Hero from "@/components/fixed-cost/hero";
import HowWeWork from "@/components/fixed-cost/how-we-work";
import Introduction from "@/components/fixed-cost/introduction";
import IPProtectionSection from "@/components/fixed-cost/ip-protection";
import Offerings from "@/components/fixed-cost/offerings";
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";

export default function FixedCost() {
  return (
    <main>
      <HeaderNavigation />
      <div className="">
        <Hero />
        <Introduction />
        <Offerings />
        <DevelopmentPathSection />
        <ComparisonTable />
        <HowWeWork />
        <IPProtectionSection />
        <YourBenefits />
        <CTABanner />
        <Awards />
        <FAQ />
      </div>
      <Footer />
    </main>
  );
}
