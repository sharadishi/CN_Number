import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation"
import CloudExpertise from "@/components/salesforce-development/cloud-expertise";
import ContactFormSection from "@/components/salesforce-development/contact-form";
import CustomerReviewsSection from "@/components/salesforce-development/customer-reviews";
import FAQ from "@/components/salesforce-development/faq";
import Hero from "@/components/salesforce-development/hero";
import IndustriesCatered from "@/components/salesforce-development/industries-catered";
import IntegrationSolutions from "@/components/salesforce-development/integration-solutions";
import LatestBlogs from "@/components/salesforce-development/latest-blogs";
import PartnershipModels from "@/components/salesforce-development/partnership-models";
import ProcessSteps from "@/components/salesforce-development/process-steps";
import ServicesGrid from "@/components/salesforce-development/services-grid";
import TrustedEnterprises from "@/components/shared/trusted-clients";

export default function SalesforceDevelopment() {
    return (
        <main>
            <HeaderNavigation />
        <div>
              <Hero />
        <TrustedEnterprises />
        <ServicesGrid />
        <ProcessSteps />
        <CloudExpertise />
        <IntegrationSolutions />
        <IndustriesCatered />
        <PartnershipModels />
        <CustomerReviewsSection />
        <ContactFormSection />
        <LatestBlogs />
        <FAQ />
        </div>
        <Footer />
        </main>
    );
}