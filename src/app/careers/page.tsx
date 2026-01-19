import HeaderNavigation from "@/components/layout/header-navigation";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/carrer/hero";
import OpenPositions from "@/components/carrer/open-positions";
import KeyFigures from "@/components/carrer/key-figures";
import BenefitsSection from "@/components/carrer/benefits";
import Awards from "@/components/carrer/awards";
import CtaContact from "@/components/carrer/cta-contact";

export default function Careers() {
 return (
        <>
         <main className="min-h-screen">
        <HeaderNavigation />
        <div className="">
          <HeroSection />
          <OpenPositions />
          <KeyFigures />
          <BenefitsSection/>
          <Awards />
          <CtaContact />
        <Footer />
        </div>
        </main>
        </>
    );
}