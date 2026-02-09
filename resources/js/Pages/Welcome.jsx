import React from "react";
import { Head } from "@inertiajs/react";
import Navbar from "../Components/Navbar";
import ModalBooking from "../Components/ModalBooking";
import Hero from "../Components/Hero";
import About from "../Components/About";
import Services from "../Components/Services";
import Villette from "../Components/Villette";
import Testimonials from "../Components/Testimonies";
import GalleriaFoto from "../Components/GalleriaFoto";
import Footer from "../Components/Footer";
import CtaBookingBtn from "../Components/CtaBookingBtn";
import CookieConsent from "../Components/CookieConsent";

export default function Welcome() {
    const title = "Methe Resort";
    const description =
        "Methe Resort è un resort di lusso immerso nella natura con spa, villette private, ristorante gourmet e servizi esclusivi. Prenota la tua esperienza unica.";
    const url = "http://test.metheresort.it"; // CAMBIA con dominio reale
    const image = `${url}/images/og-home.jpg`;

    return (
        <>
            <Head>
                <title>{title}</title>

                {/* Primary SEO */}
                <meta name="description" content={description} />
                <link rel="canonical" href={url} />

                {/* Open Graph */}
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={url} />
                <meta property="og:image" content={image} />
                <meta property="og:site_name" content="Methe Resort" />

                {/* Twitter */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={title} />
                <meta name="twitter:description" content={description} />
                <meta name="twitter:image" content={image} />
            </Head>

            <Navbar />
            <ModalBooking />
            <Hero />
            <About />
            <Services />
            <Villette />
            <Testimonials />
            <GalleriaFoto />
            <Footer />
            <CtaBookingBtn />
            <CookieConsent />
        </>
    );
}
