import Footer from "@/components/layout/footer"
import HeaderNavigation from "@/components/layout/header-navigation"
import CollaborationCommunication from "@/components/office-and-infrastructure/collaboration-communication"
import ContactForm from "@/components/office-and-infrastructure/contact-form"
import FAQAccordion from "@/components/office-and-infrastructure/faq-accordion"
import Hero from "@/components/office-and-infrastructure/hero"
import InfrastructureBanner from "@/components/office-and-infrastructure/infrastructure-banner"
import OfficeDesignInfo from "@/components/office-and-infrastructure/office-design-info"
import OfficeIntroGrid from "@/components/office-and-infrastructure/office-intro-grid"
import OfficePhilosophyBanner from "@/components/office-and-infrastructure/office-philosophy-banner"
import OpenOfficeDetails from "@/components/office-and-infrastructure/open-office-details"
import PowerRoutingDetails from "@/components/office-and-infrastructure/power-routing-details"
import SecurityDetails from "@/components/office-and-infrastructure/security-details"
import Testimonials from "@/components/office-and-infrastructure/testimonials"

export default function officeAndInfrastructure () {
    return(
        <main>
            <HeaderNavigation />
            <div className="">
            <Hero />
            <OfficeIntroGrid />
            <OfficeDesignInfo />
            <OfficePhilosophyBanner />
            <OpenOfficeDetails />
            <CollaborationCommunication />
            <InfrastructureBanner />
            <SecurityDetails />
            <PowerRoutingDetails />
            <FAQAccordion />
            <Testimonials />
            <ContactForm />
            </div>
            <Footer />
        </main>

    )
}