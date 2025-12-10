// import React from "react";
// import { Head } from "@inertiajs/react";
// import Navbar from "../Components/Navbar";
// import ModalBooking from "../Components/ModalBooking";
// import Hero from "../Components/Hero";
// import About from "../Components/About";
// import Services from "../Components/Services";
// import Villette from "../Components/Villette";
// import Testimonials from "../Components/Testimonies";
// import FotoSlider from "../Components/FotoSlider";
// import Footer from "../Components/Footer";

// export default function Welcome() {
//     return (
//         <>
//             <Head title="Methe Resort" />
//             <Navbar />
//             <ModalBooking />
//             <Hero />
//             <About />
//             <Services />
//             <Villette />
//             <Testimonials />
//             <FotoSlider />
//             <Footer />
//         </>
//     );
// }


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

export default function Welcome({ currentLocale }) {
    return (
        <>
            <Head title="Methe Resort" />
            <Navbar currentLocale={currentLocale} />
            <ModalBooking />
            <Hero />
            <About />
            <Services />
            <Villette />
            <Testimonials />
            <FotoSlider />
            <Footer />
        </>
    );
}