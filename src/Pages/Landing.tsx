import DoctorSection from "../Components/Doctors.tsx";
import PricingSection from "../Components/PricingPlan.tsx";
import Contact from "../Components/Contact.tsx";
import AboutUs from "../Components/AboutUs.tsx";
import ServiceCards from "../Components/ServiceCards.tsx";
import ServiceText from "../Components/ServiceText.tsx";
import Hero from "../Components/Hero.tsx";
import TestimonialSection from "../Components/Testimonials.tsx";
import Footer from "../Components/Footer.tsx";
import ProductBanner from "../Components/ProductBanner.tsx";
import Faq from "../Components/Faq.tsx";
import Scrolltotopbutton from "../Components/Scrolltotopbutton.tsx";


function LandingPage() {
    return (
        <>
            <div id="HOME"><Hero/></div>
            <div id="SERVICES"><ServiceText/><ServiceCards/></div>
            <div id="ABOUT"><AboutUs/></div>
            <div><ProductBanner/></div>
            <div id="DOCTORS"><DoctorSection/></div>
            <div id="CONTACT"><Contact/></div>
            <div id="PRICING"><PricingSection/></div>
            <Faq/>
            <TestimonialSection/>
            <Footer/>

            {/* Fixed Scroll-to-Top Button */}
            <Scrolltotopbutton />
        </>
    )
}

export default LandingPage;
