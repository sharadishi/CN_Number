"use client";

import AwardsSection from "@/components/csr/awards";
import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";
import CitySelector from "@/components/our-offices/city-selector";
import ContactForm from "@/components/our-offices/contact-form";
import Hero from "@/components/our-offices/hero";
import IndustryRecognition from "@/components/our-offices/industry-recognition";
import InfrastructureGallery from "@/components/our-offices/infrastructure-gallery";
import KolkataOffice from "@/components/our-offices/kolkata-office";
import LocationSelector from "@/components/our-offices/location-selector";
import Testimonials from "@/components/our-offices/testimonials";

export default function OurOffices() {
  return (
    <>
        <main className="min-h-screen">
             <HeaderNavigation />
             <div className="">
        <Hero />
        <LocationSelector />
        <InfrastructureGallery />
        <Testimonials />
        <ContactForm />
        <AwardsSection />
        <Footer />
        </div>
        </main>
    </>
  );
}           