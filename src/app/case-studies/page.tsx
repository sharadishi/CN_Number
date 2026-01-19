import HeroSection from '@/components/case-studies/hero';
import FilterSection from '@/components/case-studies/filter-section';
import CaseStudiesGrid from '@/components/sections/case-studies-grid';
import PaginationSection from '@/components/shared/pagination-section';
import TestimonialsSection from '@/components/shared/testimonials-section';
import FooterCTA from '@/components/shared/footer-cta';
import Footer from '@/components/layout/Footer';
import HeaderNavigation from '@/components/layout/header-navigation';
import ContactSection from '../../components/csr/contact-form';
import AwardsSection from '../../components/csr/awards';

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen">
      <HeaderNavigation />
      <div className="">
        <HeroSection />
        <FilterSection />
        <CaseStudiesGrid />
        <PaginationSection />
        <TestimonialsSection />
        <ContactSection />
        <AwardsSection />
        <FooterCTA />
        <Footer />
      </div>
    </main>
  );
}