
import HeroBanner from '@/components/home/hero-banner';
import TrustedClients from '@/components/common/trusted-clients';
import ExcellenceRecognition from '@/components/common/excellence-recognition';
import CompanyStory from '@/components/common/company-story';
import EvolutionTimeline from '@/components/common/evolution-timeline';
import TailoredServices from '@/components/common/tailored-services';
import PartnershipModels from '@/components/common/partnership-models';
import WhyCapitalNumbers from '@/components/common/why-capital-numbers';
import LeadershipTeam from '@/components/common/leadership-team';
import AwardsRecognition from '@/components/common/awards-recognition';
import ContactFormSection from '@/components/common/contact-form-section';
import CustomerReviews from '@/components/home/customer-reviews';
import ContactCTASection from '@/components/home/contact-cta-section';
import FAQContent from '@/components/common/faq-section';

export default function ProfilePage() {
  return (
    <>
        {/* <HeaderNavigation /> */}
         <HeroBanner />
        <TrustedClients  />
        <ExcellenceRecognition />
        <CompanyStory />
        <EvolutionTimeline />
        <TailoredServices /> 
        <PartnershipModels />
        <WhyCapitalNumbers />
        <LeadershipTeam />
         <AwardsRecognition />
        <ContactFormSection />
        <CustomerReviews />
        <ContactCTASection />
        <FAQContent />
    </>
  );
}
