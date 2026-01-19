import Hero from "@/components/csr/hero";
import Footer from "@/components/layout/Footer";
import LatestEvents from "@/components/csr/latest-events";
import ConcentrationEfforts from "@/components/csr/concentration-efforts";
import TeamSection from "@/components/csr/team";
import ThinkGreen from "@/components/csr/think-green";
import AwardsSection from "@/components/csr/awards";
import ContactSection from "@/components/csr/contact-form";
import HeaderNavigation from "@/components/layout/header-navigation";

export default function CSR() {
 return (
        <main className="min-h-screen bg-[#F5F5F5] ">
             <HeaderNavigation />
        <div className="">
            <Hero />
           <LatestEvents />
           <ConcentrationEfforts />
           <TeamSection />
           <ThinkGreen />
           <ContactSection />
           <AwardsSection />
            <Footer />
       </div>
    </main>
    );
}