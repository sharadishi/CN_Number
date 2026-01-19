import ExcellenceRecognition from '@/components/common/excellence-recognition'
import FAQSection from '@/components/common/faq-section'
import TrustedClients from '@/components/common/trusted-clients'
import CaseStudiesCarousel from '@/components/home/case-studies-carousel'
import ContactCTASection from '@/components/home/contact-cta-section'
import CustomerReviews from '@/components/home/customer-reviews'
import DevelopmentInsights from '@/components/home/development-insights'
import EmployeesSpeakSection from '@/components/home/employees-speak'
import EngagementModels from '@/components/home/engagement-models'
import FullStackDevelopment from '@/components/home/fullstack-development'
import HeroBanner from '@/components/home/hero-banner'
import PlatformSolutions from '@/components/home/platform-solutions'
import SoftwareDevelopmentServices from '@/components/home/software-development-services'
import TechEvents from '@/components/home/tech-events'
import React from 'react'

const page = () => {
  return (
    <div className=''>
      <HeroBanner />
        <TrustedClients />
        <SoftwareDevelopmentServices />
        <PlatformSolutions />
        <FullStackDevelopment />
        <ExcellenceRecognition />
        <EngagementModels />
        <TechEvents />
        <CaseStudiesCarousel/>
        <CustomerReviews />
        <EmployeesSpeakSection/>
        <DevelopmentInsights />
        <ContactCTASection />
        <FAQSection />
    </div>
  )
}

export default page