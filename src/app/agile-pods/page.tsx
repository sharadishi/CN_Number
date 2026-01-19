import AwardsSection from "@/components/agile-pods/awards";
import BenefitsSection from "@/components/agile-pods/benefits";
import BillingModelsSection from "@/components/agile-pods/billing-models";
// import ComparisonTable from "@/components/agile-pods/comparison-table";
import FAQ from "@/components/agile-pods/faq";
import HeroSection from "@/components/agile-pods/hero";
import IPProtectionSection from "@/components/agile-pods/ip-protection";
import OurApproach from "@/components/agile-pods/our-approach";
import RatingsBar from "@/components/agile-pods/ratings-bar";
import ReadyCTA from "@/components/agile-pods/ready-cta";
import SamplePods from "@/components/agile-pods/sample-pods";
import WhatAreAgilePods from "@/components/agile-pods/what-are-agile-pods";
import WhyChoosePods from "@/components/agile-pods/why-choose";
import ComparisonTable from "@/components/fixed-cost/comparison-table";
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";

export default function AgilePods() {
  return (
    <main>
      <HeaderNavigation />
        <div className="">
        <HeroSection />
        <RatingsBar />
        <WhatAreAgilePods />
        <WhyChoosePods />
        <SamplePods />  
        <BillingModelsSection />
        {/* <ComparisonTable /> */}
        <ComparisonTable />
        <OurApproach />
        <IPProtectionSection />
        <BenefitsSection />
        <ReadyCTA />
        <AwardsSection />
        <FAQ />
      </div>
      <Footer />
    </main>
  );
}
