import React from "react";
import { Head } from "@inertiajs/react";
import Navbar from "../Components/Navbar";
import ModalBooking from "../Components/ModalBooking";
import Hero from "../Components/Hero";
import About from "../Components/About";
import Services from "../Components/Services";
import Villette from "../Components/Villette";
import Testimonials from "../Components/Testimonies";
import FotoPolaroid from "../Components/FotoSlider";
import Footer from "../Components/Footer";
import CtaBookingBtn from "../Components/CtaBookingBtn";
// import AuthBtn from "../Components/AuthBtn";
import CookieConsent from '../Components/CookieConsent';
import '../Components/css/variabili.css'

export default function Welcome() {
    return (
        <>
            <Head title="Methe Resort" /> 
            <Navbar />
            <ModalBooking />
            <Hero />
            <About />
            <Services />
            <Villette />
            <Testimonials />
            <FotoPolaroid />
            <Footer />
            <CtaBookingBtn />
            {/* <AuthBtn /> */}
            <CookieConsent />
        </>
    );
}
