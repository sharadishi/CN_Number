import Footer from "@/components/layout/Footer";
import HeaderNavigation from "@/components/layout/header-navigation";
import Hero from "../../components/events/Hero";
import EventsStatus from "../../components/events/EventsStatus";
import ContactForm from "../../components/events/ContactForm";
import CustomerReviews from "../../components/events/CustomerReviews";
import AwardsJourney from "../../components/events/AwardsJourney";

export default function Events() {
    return(
          <main className="min-h-screen bg-[#F5F5F5] ">
                     <HeaderNavigation />
                <div className="">
                    <Hero />
                    <EventsStatus />
                    <ContactForm />
                    <CustomerReviews />
                    <AwardsJourney />
                    <Footer />
                </div>
            </main>
    )
}