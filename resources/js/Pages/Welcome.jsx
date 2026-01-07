import React from "react";
import { Head } from "@inertiajs/react";
import Navbar from "../Components/Navbar";
import ModalBooking from "../Components/ModalBooking";
import Hero from "../Components/Hero";
import About from "../Components/About";
import Services from "../Components/Services";
import Villette from "../Components/Villette";
import Testimonials from "../Components/Testimonies";
import FotoSlider from "../Components/FotoSlider";
import Footer from "../Components/Footer";
import CtaBookingBtn from "../Components/CtaBookingBtn";
// import AuthBtn from "../Components/AuthBtn";
import CookieConsent from '../Components/CookieConsent';

export default function Welcome() {
    return (
        <>
            {/* <Head title="Methe Resort" /> */}
            <Head>
                {/* 🟢 TITLE (max ~60 caratteri) */}
                <title>Methe Resort</title>

                {/* 🟢 META DESCRIPTION (max ~155 caratteri) */}
                <meta
                    name="description"
                    content="Methe Resort offre villette di lusso immerse nella natura. Relax, comfort e vacanze esclusive in una location unica."
                />

                {/* 🟢 META KEYWORDS (non fondamentali ma utili) */}
                <meta
                    name="keywords"
                    content="resort di lusso, villette vacanza, resort natura, vacanze relax, methe resort"
                />

                {/* 🟢 ROBOTS */}
                <meta name="robots" content="index, follow" />

                {/* 🟢 CANONICAL */}
                <link
                    rel="canonical"
                    href="https://www.metheresort.it/"
                />

                {/* 🟢 OPEN GRAPH (Facebook, WhatsApp, LinkedIn) */}
                <meta property="og:title" content="Methe Resort | Ville di Lusso" />
                <meta
                    property="og:description"
                    content="Scopri Methe Resort: villette eleganti, natura e relax per una vacanza esclusiva."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.metheresort.it/" />
                <meta
                    property="og:image"
                    content="https://www.metheresort.it/images/og-home.jpg"
                />

                {/* 🟢 TWITTER CARD */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Methe Resort" />
                <meta
                    name="twitter:description"
                    content="Ville di lusso immerse nella natura per vacanze indimenticabili."
                />
                <meta
                    name="twitter:image"
                    content="https://www.metheresort.it/images/og-home.jpg"
                />
            </Head>

            <Navbar />
            <ModalBooking />
            <Hero />
            <About />
            <Services />
            <Villette />
            <Testimonials />
            <FotoSlider />
            <Footer />
            <CtaBookingBtn />
            {/* <AuthBtn /> */}
            <CookieConsent />
        </>
    );
}
