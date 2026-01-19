import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";
import Advantage from "@/components/s1000d-dita/Advantage";
import ContactForm from "@/components/s1000d-dita/ContactForm";
import ContentDelivery from "@/components/s1000d-dita/ContentDelivery";
import EngagementModels from "@/components/s1000d-dita/EngagementModels";
import Expertise from "@/components/s1000d-dita/Expertise";
import FAQs from "@/components/s1000d-dita/FAQs";
import Hero from "@/components/s1000d-dita/Hero";
import Industries from "@/components/s1000d-dita/Industries";
import KeyBenefits from "@/components/s1000d-dita/KeyBenefits";
import MobilePromotion from "@/components/s1000d-dita/MobilePromotion";
import RecognitionAndReviews from "@/components/s1000d-dita/RecognitionAndReviews";
import ServicesGrid from "@/components/s1000d-dita/ServicesGrid";
import TransformBanner from "@/components/s1000d-dita/TransformBanner";
import WorkflowSolution from "@/components/s1000d-dita/WorkflowSolution";

export default function SDData() {
  return (
    <main>
      <HeaderNavigation />
      <div className="">
        <Hero />
        <Advantage />
        <Expertise />
        <KeyBenefits />
        <ServicesGrid />
        <WorkflowSolution />
        <MobilePromotion />
        <ContentDelivery />
        <EngagementModels />
        <Industries />
        <TransformBanner />
        <RecognitionAndReviews />
        <ContactForm />
        <FAQs />
      </div>
      <Footer />
    </main>
  );
}
