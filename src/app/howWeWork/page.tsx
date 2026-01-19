import Footer from '@/components/layout/Footer';
import HeaderNavigation from '@/components/layout/header-navigation';
import ClientLogos from '@/components/shared/trusted-clients';
import HeroBanner from '@/components/howWeWork/hero-banner';
import CompanyStatsBlue from '../../components/howWeWork/company-stats-blue';
import CookieBanner from '../../components/howWeWork/cookie-banner';
import CtaSeamlessCollaboration from '../../components/howWeWork/cta-seamless-collaboration';
import CtaEngagementButton from '../../components/howWeWork/cta-engagement-button';
import CustomerReviews from '../../components/howWeWork/customer-reviews';
import HowItWorksProcess from '../../components/howWeWork/how-it-works-process';
import TailoredSolutions from '../../components/howWeWork/tailored-solutions';
import Hero from '../../components/howWeWork/hero';

export default function HowWeWork() {
    return (
        <>
            <HeaderNavigation />
            {/* <HeroBanner /> */}
            <Hero />
            <CompanyStatsBlue />
            <CookieBanner />
            <CtaSeamlessCollaboration />
            <CtaEngagementButton />
            <CustomerReviews />
            <HowItWorksProcess />
            <TailoredSolutions />
            <ClientLogos />
            <Footer />
        </>
    );
}
