import React, { useEffect, useState, useRef } from "react";
import { Head } from "@inertiajs/react";
import Navbar from "../../Components/Navbar";
import ModalBooking from "../../Components/ModalBooking";
import Testimonials from "../../Components/Testimonies";
import Footer from "../../Components/Footer";
import CtaBookingBtn from "../../Components/CtaBookingBtn";
import CookieConsent from '../../Components/CookieConsent';
import "./css/Villette.css";

// Import statico traduzioni per evitare dynamic import problematici in build
import itVillette from "../../../i18n/it/villette.json";
import enVillette from "../../../i18n/en/villette.json";
import frVillette from "../../../i18n/fr/villette.json";
import deVillette from "../../../i18n/de/villette.json";

const translationsMap = {
  it: itVillette,
  en: enVillette,
  fr: frVillette,
  de: deVillette,
};


const Primitivo = () => {
    const [translations, setTranslations] = useState(translationsMap.it || {});
    const [lightbox, setLightbox] = useState({ open: false, src: "" });
    const [currentLocale, setCurrentLocale] = useState("it");
    const sliderRef = useRef(null);

    // Carica traduzioni in base alla lingua
    const loadTranslations = (locale) => {
        setTranslations(translationsMap[locale] || {});
        setCurrentLocale(locale);
    };

    // Ascolta evento cambio lingua globale
    useEffect(() => {
        const handleLangChange = (e) => {
            const locale = e.detail?.locale;
            if (!locale) return;
            loadTranslations(locale);
        };

        window.addEventListener("languageChanged", handleLangChange);
        return () =>
            window.removeEventListener("languageChanged", handleLangChange);
    }, []);

    // Immagini slider
    const images = [
        "/images/primitivo/01-thb.jpg",
        "/images/primitivo/02-thb.jpg",
        "/images/primitivo/03-thb.jpg",
        "/images/primitivo/04-thb.jpg",
        "/images/primitivo/05-thb.jpg",
        "/images/primitivo/06-thb.jpg",
        "images/primitivo/07-thb.jpg",
        "/images/primitivo/08-thb.jpg",
        "/images/primitivo/09-thb.jpg",
        "/images/primitivo/10-thb.jpg",
        "/images/primitivo/11-thb.jpg",
        "/images/primitivo/12-thb.jpg",
        "/images/primitivo/13-thb.jpg",
        "/images/primitivo/14-thb.jpg",
        "/images/primitivo/15-thb.jpg",
        "/images/primitivo/16-thb.jpg",
    ];

    // Slider infinito
    useEffect(() => {
        if (!sliderRef.current) return;
        const slider = sliderRef.current;
        let scrollAmount = 0;
        const speed = 1;
        let requestId;

        const animate = () => {
            scrollAmount += speed;
            if (scrollAmount >= slider.scrollWidth / 3) scrollAmount = 0;
            slider.scrollLeft = scrollAmount;
            requestId = requestAnimationFrame(animate);
        };

        animate();

        const pause = () => cancelAnimationFrame(requestId);
        const resume = () => animate();

        slider.addEventListener("mouseenter", pause);
        slider.addEventListener("mouseleave", resume);

        return () => {
            cancelAnimationFrame(requestId);
            slider.removeEventListener("mouseenter", pause);
            slider.removeEventListener("mouseleave", resume);
        };
    }, []);

    const openLightbox = (src) => setLightbox({ open: true, src });
    const closeLightbox = (e) => {
        e.stopPropagation();
        setLightbox({ open: false, src: "" });
    };

    return (
        <>
            <Head title="Methe Resort - Primitivo" />
            <Navbar />
            <ModalBooking />
            <CtaBookingBtn />
            <CookieConsent />

            {/* HERO */}
            <section
                className="section-hero"
                style={{ backgroundImage: "url('/images/primitivo.jpg')" }}
            >
                <div className="villetta-hero-overlay"></div>
                <div className="villetta-hero-content text-center">
                    <h1>
                        {translations.primitivo_hero_title ||
                            "Villetta Primitivo"}
                    </h1>
                    <p className="subtitle">
                        {translations.primitivo_hero_subtitle ||
                            "Un’oasi immersa nella natura pugliese"}
                    </p>
                </div>
            </section>

            {/* CARDS */}
            <section className="villetta-services py-5">
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="section-title">
                            {translations.primitivo_caratteristiche_title ||
                                "Caratteristiche"}
                        </h2>
                        <p className="section-subtitle">
                            {translations.primitivo_caratteristiche_desc || ""}
                        </p>
                    </div>

                    <div className="row g-4 justify-content-center">
                        <div className="col-md-6 col-lg-4">
                            <div className="villetta-card text-center h-100">
                                <div className="card-icon mb-3">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="50"
                                        height="50"
                                        fill="#bfad89"
                                        className="bi bi-brightness-high"
                                        viewBox="0 0 16 16"
                                    >
                                        <path d="M8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6m0 1a4 4 0 1 0 0-8 4 4 0 0 0 0 8M8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0m0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13m8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5M3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8m10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0m-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0m9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707M4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708" />
                                    </svg>
                                </div>
                                <h4 className="card-title">
                                    {translations.primitivo_card1_title || ""}
                                </h4>
                                <p className="card-text">
                                    {translations.primitivo_card1_text || ""}
                                </p>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-4">
                            <div className="villetta-card text-center h-100">
                                <div className="card-icon mb-3">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="50"
                                        height="50"
                                        fill="#bfad89"
                                        className="bi bi-lamp"
                                        viewBox="0 0 16 16"
                                    >
                                        <path
                                            fill-rule="evenodd"
                                            d="M5.04.303A.5.5 0 0 1 5.5 0h5c.2 0 .38.12.46.303l3 7a.5.5 0 0 1-.363.687h-.002q-.225.044-.45.081a33 33 0 0 1-4.645.425V13.5a.5.5 0 1 1-1 0V8.495a33 33 0 0 1-4.645-.425q-.225-.036-.45-.08h-.003a.5.5 0 0 1-.362-.688l3-7ZM3.21 7.116A31 31 0 0 0 8 7.5a31 31 0 0 0 4.791-.384L10.171 1H5.83z"
                                        />
                                        <path d="M6.493 12.574a.5.5 0 0 1-.411.575c-.712.118-1.28.295-1.655.493a1.3 1.3 0 0 0-.37.265.3.3 0 0 0-.052.075l-.001.004-.004.01V14l.002.008.016.033a.6.6 0 0 0 .145.15c.165.13.435.27.813.395.751.25 1.82.414 3.024.414s2.273-.163 3.024-.414c.378-.126.648-.265.813-.395a.6.6 0 0 0 .146-.15l.015-.033L12 14v-.004a.3.3 0 0 0-.057-.09 1.3 1.3 0 0 0-.37-.264c-.376-.198-.943-.375-1.655-.493a.5.5 0 1 1 .164-.986c.77.127 1.452.328 1.957.594C12.5 13 13 13.4 13 14c0 .426-.26.752-.544.977-.29.228-.68.413-1.116.558-.878.293-2.059.465-3.34.465s-2.462-.172-3.34-.465c-.436-.145-.826-.33-1.116-.558C3.26 14.752 3 14.426 3 14c0-.599.5-1 .961-1.243.505-.266 1.187-.467 1.957-.594a.5.5 0 0 1 .575.411" />
                                    </svg>
                                </div>
                                <h4 className="card-title">
                                    {translations.primitivo_card2_title || ""}
                                </h4>
                                <ul className="card-text list-unstyled mb-0">
                                    {Array.from({ length: 7 }, (_, i) => (
                                        <li key={i}>
                                            {translations[
                                                `primitivo_card2_item${i + 1}`
                                            ] || ""}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* INTERNI / ESTERNI */}
            <section className="villetta-image-text py-5">
                <div className="container">
                    <div className="row align-items-center mb-5">
                        <div className="col-lg-6 mb-4 mb-lg-0">
                            <div className="image-wrapper rounded-4 overflow-hidden shadow-lg">
                                <img
                                    src="/images/primitivo/01-thb.jpg"
                                    alt="Villetta Primitivo esterno"
                                    className="img-fluid w-100"
                                />
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="text-content ps-lg-5">
                                <h3 className="mb-4">
                                    {translations.primitivo_title_esterni ||
                                        "Villetta Primitivo - Esterno"}
                                </h3>
                                <p className="mb-0">
                                    {translations.primitivo_subtitle_esterni ||
                                        "Una vista panoramica della Villetta Primitivo immersa nel verde."}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="row align-items-center flex-lg-row-reverse">
                        <div className="col-lg-6 mb-4 mb-lg-0">
                            <div className="image-wrapper rounded-4 overflow-hidden shadow-lg">
                                <img
                                    src="images/primitivo/03-thb.jpg"
                                    alt="Villetta Primitivo interno"
                                    className="img-fluid w-100"
                                />
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="text-content pe-lg-5">
                                <h3 className="mb-4">
                                    {translations.primitivo_title_interni ||
                                        "Interni e Comfort"}
                                </h3>
                                <p className="mb-0">
                                    {translations.primitivo_subtitle_interni ||
                                        "Interni arredati con stile e comfort moderni."}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Testimonials />

            {/* SLIDER FOTO */}
            <section className="foto-slider py-5">
                <div className="slider-header">
                    <h2 className="text-center">
                        {translations.foto_title || "Foto"}
                    </h2>
                    <div className="foto-lines">
                        <span></span>
                        <span></span>
                    </div>

                    <div
                        className="slider-container d-flex overflow-hidden"
                        ref={sliderRef}
                        style={{ gap: "20px" }}
                    >
                        {[...images, ...images, ...images].map((src, i) => (
                            <div
                                key={i}
                                className="foto-slide"
                                style={{
                                    minWidth: "260px",
                                    cursor: "pointer",
                                    position: "relative",
                                }}
                                onClick={() => openLightbox(src)}
                            >
                                <img
                                    src={src}
                                    alt={`Primitivo ${i + 1}`}
                                    className="img-fluid"
                                    loading="lazy"
                                />
                                <div className="overlay">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="40"
                                        height="40"
                                        fill="#fff"
                                        className="bi bi-card-image"
                                        viewBox="0 0 16 16"
                                    >
                                        <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0" />
                                        <path d="M1.5 2A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2zm13 1a.5.5 0 0 1 .5.5v6l-3.775-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12v.54L1 12.5v-9a.5.5 0 0 1 .5-.5z" />
                                    </svg>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {lightbox.open && (
                    <div className="lightbox" onClick={closeLightbox}>
                        <img src={lightbox.src} alt="Lightbox" />
                        <button
                            className="lightbox-close"
                            onClick={closeLightbox}
                        >
                            ×
                        </button>
                    </div>
                )}
            </section>

            <Footer />
        </>
    );
};

export default Primitivo;
