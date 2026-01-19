import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";
import AwardsAndFooter from "@/components/work-with-the-top-developers/awards-and-footer";
import ContactForm from "@/components/work-with-the-top-developers/contact-form";
import HeroSection from "@/components/work-with-the-top-developers/hero";
import Hero from "@/components/work-with-the-top-developers/hero";
import HiringProcess from "@/components/work-with-the-top-developers/hiring-process";
import KeyTraits from "@/components/work-with-the-top-developers/key-traits";
import ProjectCTA from "@/components/work-with-the-top-developers/project-cta";
import Testimonials from "@/components/work-with-the-top-developers/testimonials";

export default function workWithTheTopDevelopers(){
    return(
         <main className="flex flex-col min-h-screen">
      <HeaderNavigation />
      <div className="flex-grow ">
        <HeroSection />
        <HiringProcess />
        <ProjectCTA />
        <KeyTraits  />
        <Testimonials  />
        <ContactForm />
        <AwardsAndFooter />
      </div>
      <Footer />
    </main>
    )
}