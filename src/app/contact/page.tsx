"use client";
import ContactHero from '@/components/contact/hero';
import ContactFormMain from '@/components/contact/contact-form-main';
import AwardsRecognition from '@/components/shared/awards-recognition';
import LocationsSection from '@/components/shared/locations-section';
import OfficePhotos from '@/components/shared/office-photos';
import TeamStatsSection from '@/components/shared/team-stats-section';
import Footer from '@/components/layout/Footer';
import HeaderNavigation from '@/components/layout/header-navigation';
import HeroContact from '../../components/contact/hero-contact';
import StatsGrid from '../../components/contact/stats-grid';
import LocationsRecognition from '../../components/contact/locations-recognition';
import OfficeGallery from '../../components/contact/office-gallery';
import CookieBanner from '../../components/contact/cookie-banner';

export default function ContactPage() {
  return (
    <main className="min-h-screen">
        <HeaderNavigation />
        <div className="">
          <HeroContact />
          <StatsGrid />
          <LocationsRecognition />
          <OfficeGallery />
          <CookieBanner />
      <ContactHero />
      <ContactFormMain />
      <AwardsRecognition />
      <LocationsSection />
      <OfficePhotos />
      <TeamStatsSection />
      <Footer />
        </div>
    </main>
  );
}