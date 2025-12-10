import React, { useEffect, useState, useRef } from "react";
import { Head } from "@inertiajs/react";
import Navbar from "../../Components/Navbar";
import ModalBooking from "../../Components/ModalBooking";
import Testimonials from "../../Components/Testimonies";
import Footer from "../../Components/Footer";
import "./css/Malvasia.css";

const Malvasia = ({ currentLocale = "it", villaName = "malvasia" }) => {
    const [translations, setTranslations] = useState({});
    const sliderRef = useRef(null);
    const [lightbox, setLightbox] = useState({ open: false, src: "" });

    // Funzione per caricare traduzioni da villette.json
    const loadTranslations = async (locale) => {
        try {
            const data = await import(`../../../i18n/${locale}/villette.json`);
            setTranslations(data.default || data);
        } catch (err) {
            console.error("Errore caricamento villette.json:", err);
            // Fallback italiano
            try {
                const fallbackData = await import(`../../../i18n/it/villette.json`);
                setTranslations(fallbackData.default || fallbackData);
            } catch (fallbackErr) {
                console.error("Errore caricamento fallback italiano:", fallbackErr);
            }
        }
    };

    // Carica traduzioni iniziali
    useEffect(() => {
        loadTranslations(currentLocale);
        
        // Ascolta cambio lingua
        const handleLangChange = (e) => {
            const locale = e.detail?.locale;
            if (locale) {
                loadTranslations(locale);
            }
        };

        window.addEventListener("languageChanged", handleLangChange);
        return () =>
            window.removeEventListener("languageChanged", handleLangChange);
    }, [currentLocale]);

    // Immagini slider
    const images = [
        "/images/malvasia/01-thb.jpg",
        "/images/malvasia/02-thb.jpg",
        "/images/malvasia/03-thb.jpg",
        "/images/malvasia/04-thb.jpg",
        "/images/malvasia/05-thb.jpg",
        "/images/malvasia/06-thb.jpg",
        "/images/malvasia/07-thb.jpg",
        "/images/malvasia/08-thb.jpg",
        "/images/malvasia/09-thb.jpg",
    ];

    // Slider infinito
    useEffect(() => {
        if (!sliderRef.current) return;
        const slider = sliderRef.current;
        let scrollAmount = 0;
        const speed = 0.5; // Più lento per migliore UX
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
        slider.addEventListener("touchstart", pause);
        slider.addEventListener("touchend", resume);

        return () => {
            cancelAnimationFrame(requestId);
            slider.removeEventListener("mouseenter", pause);
            slider.removeEventListener("mouseleave", resume);
            slider.removeEventListener("touchstart", pause);
            slider.removeEventListener("touchend", resume);
        };
    }, []);

    const openLightbox = (src) => {
        setLightbox({ open: true, src });
        document.body.style.overflow = "hidden"; // Disabilita scroll
    };

    const closeLightbox = (e) => {
        if (e) e.stopPropagation();
        setLightbox({ open: false, src: "" });
        document.body.style.overflow = ""; // Riabilita scroll
    };

    // Tasto ESC per chiudere lightbox
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === "Escape" && lightbox.open) {
                closeLightbox();
            }
        };
        
        if (lightbox.open) {
            document.addEventListener("keydown", handleEsc);
        }
        
        return () => {
            document.removeEventListener("keydown", handleEsc);
        };
    }, [lightbox.open]);

    return (
        <>
            <Head title={`Villetta Malvasia - Methe Resort`} />
            <Navbar currentLocale={currentLocale} />
            <ModalBooking />

            {/* HERO */}
            <section
                className="malvasia-hero"
                style={{ backgroundImage: "url('/images/malvasia.jpg')" }}
            >
                <div className="malvasia-hero-overlay"></div>
                <div className="malvasia-hero-content text-center">
                    <h1>
                        {translations.malvasia_hero_title ||
                            "Villetta Malvasia"}
                    </h1>
                    <p className="subtitle">
                        {translations.malvasia_hero_subtitle ||
                            "Un'oasi immersa nella natura pugliese"}
                    </p>
                </div>
            </section>

            {/* CARDS */}
            <section className="malvasia-services py-5">
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="section-title">
                            {translations.malvasia_caratteristiche_title ||
                                "Caratteristiche"}
                        </h2>
                        <p className="section-subtitle">
                            {translations.malvasia_caratteristiche_desc || 
                                "Scopri le caratteristiche uniche della Villetta Malvasia"}
                        </p>
                    </div>

                    <div className="row g-4 justify-content-center">
                        <div className="col-md-6 col-lg-4">
                            <div className="malvasia-card text-center h-100">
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
                                    {translations.malvasia_card1_title || "Posizione Soleggiata"}
                                </h4>
                                <p className="card-text">
                                    {translations.malvasia_card1_text || 
                                        "La Villetta Malvasia gode di un'esposizione ottimale al sole per tutto il giorno, garantendo ambienti luminosi e accoglienti."}
                                </p>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-4">
                            <div className="malvasia-card text-center h-100">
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
                                            fillRule="evenodd"
                                            d="M5.04.303A.5.5 0 0 1 5.5 0h5c.2 0 .38.12.46.303l3 7a.5.5 0 0 1-.363.687h-.002q-.225.044-.45.081a33 33 0 0 1-4.645.425V13.5a.5.5 0 1 1-1 0V8.495a33 33 0 0 1-4.645-.425q-.225-.036-.45-.08h-.003a.5.5 0 0 1-.362-.688l3-7ZM3.21 7.116A31 31 0 0 0 8 7.5a31 31 0 0 0 4.791-.384L10.171 1H5.83z"
                                        />
                                        <path d="M6.493 12.574a.5.5 0 0 1-.411.575c-.712.118-1.28.295-1.655.493a1.3 1.3 0 0 0-.37.265.3.3 0 0 0-.052.075l-.001.004-.004.01V14l.002.008.016.033a.6.6 0 0 0 .145.15c.165.13.435.27.813.395.751.25 1.82.414 3.024.414s2.273-.163 3.024-.414c.378-.126.648-.265.813-.395a.6.6 0 0 0 .146-.15l.015-.033L12 14v-.004a.3.3 0 0 0-.057-.09 1.3 1.3 0 0 0-.37-.264c-.376-.198-.943-.375-1.655-.493a.5.5 0 1 1 .164-.986c.77.127 1.452.328 1.957.594C12.5 13 13 13.4 13 14c0 .426-.26.752-.544.977-.29.228-.68.413-1.116.558-.878.293-2.059.465-3.34.465s-2.462-.172-3.34-.465c-.436-.145-.826-.33-1.116-.558C3.26 14.752 3 14.426 3 14c0-.599.5-1 .961-1.243.505-.266 1.187-.467 1.957-.594a.5.5 0 0 1 .575.411"
                                        />
                                    </svg>
                                </div>
                                <h4 className="card-title">
                                    {translations.malvasia_card2_title || "Arredamento e Servizi"}
                                </h4>
                                <ul className="card-text list-unstyled mb-0">
                                    <li>{translations.malvasia_card2_item1 || "Camera matrimoniale con bagno privato"}</li>
                                    <li>{translations.malvasia_card2_item2 || "Aria condizionata e riscaldamento"}</li>
                                    <li>{translations.malvasia_card2_item3 || "Wi-Fi ad alta velocità"}</li>
                                    <li>{translations.malvasia_card2_item4 || "TV Smart 43''"}</li>
                                    <li>{translations.malvasia_card2_item5 || "Cucina attrezzata completa"}</li>
                                    <li>{translations.malvasia_card2_item6 || "Terrazza privata con vista"}</li>
                                    <li>{translations.malvasia_card2_item7 || "Parcheggio privato"}</li>
                                </ul>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-4">
                            <div className="malvasia-card text-center h-100">
                                <div className="card-icon mb-3">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="50"
                                        height="50"
                                        fill="#bfad89"
                                        className="bi bi-people"
                                        viewBox="0 0 16 16"
                                    >
                                        <path d="M15 14s1 0 1-1-1-4-5-4-5 3-5 4 1 1 1 1h8Zm-7.978-1A.261.261 0 0 1 7 12.996c.001-.264.167-1.03.76-1.72C8.312 10.629 9.282 10 11 10c1.717 0 2.687.63 3.24 1.276.593.69.758 1.457.76 1.72l-.008.002a.274.274 0 0 1-.014.002H7.022ZM11 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm3-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM6.936 9.28a5.88 5.88 0 0 0-1.23-.247A7.35 7.35 0 0 0 5 9c-4 0-5 3-5 4 0 .667.333 1 1 1h4.216A2.238 2.238 0 0 1 5 13c0-1.01.377-2.042 1.09-2.904.243-.294.526-.569.846-.816ZM4.92 10A5.493 5.493 0 0 0 4 13H1c0-.26.164-1.03.76-1.724.545-.636 1.492-1.256 3.16-1.275ZM1.5 5.5a3 3 0 1 1 6 0 3 3 0 0 1-6 0Zm3-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
                                    </svg>
                                </div>
                                <h4 className="card-title">
                                    {translations.malvasia_card3_title || "Capacità"}
                                </h4>
                                <p className="card-text">
                                    {translations.malvasia_card3_text || 
                                        "Perfetta per coppie o famiglie fino a 4 persone. Ideale per chi cerca privacy e comfort in un ambiente esclusivo."}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* INTERNI / ESTERNI */}
            <section className="malvasia-image-text py-5 bg-light">
                <div className="container">
                    <div className="row align-items-center mb-5">
                        <div className="col-lg-6 mb-4 mb-lg-0">
                            <div className="image-wrapper rounded-4 overflow-hidden shadow-lg">
                                <img
                                    src="/images/malvasia.jpg"
                                    alt="Villetta Malvasia esterno"
                                    className="img-fluid w-100"
                                    style={{ height: "400px", objectFit: "cover" }}
                                />
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="text-content ps-lg-5">
                                <h3 className="mb-4">
                                    {translations.malvasia_title_esterni ||
                                        "Villetta Malvasia - Esterno"}
                                </h3>
                                <p className="mb-0">
                                    {translations.malvasia_subtitle_esterni ||
                                        "Una vista panoramica della Villetta Malvasia immersa nel verde. La struttura si distingue per la sua architettura tipica pugliese con muretti a secco e una vegetazione rigogliosa che garantisce privacy e relax."}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="row align-items-center flex-lg-row-reverse">
                        <div className="col-lg-6 mb-4 mb-lg-0">
                            <div className="image-wrapper rounded-4 overflow-hidden shadow-lg">
                                <img
                                    src="/images/malvasia/05-thb.jpg"
                                    alt="Villetta Malvasia interno"
                                    className="img-fluid w-100"
                                    style={{ height: "400px", objectFit: "cover" }}
                                />
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="text-content pe-lg-5">
                                <h3 className="mb-4">
                                    {translations.malvasia_title_interni ||
                                        "Interni e Comfort"}
                                </h3>
                                <p className="mb-0">
                                    {translations.malvasia_subtitle_interni ||
                                        "Interni arredati con stile e comfort moderni. Ampio soggiorno con zona living e cucina completamente attrezzata. I materiali naturali e i colori caldi creano un'atmosfera accogliente e raffinata."}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* TESTIMONIALS */}
            <Testimonials />

            {/* SLIDER FOTO */}
            <section className="foto-slider py-5">
                <div className="container">
                    <div className="slider-header mb-5">
                        <h2 className="text-center">
                            {translations.foto_title || "Galleria Fotografica"}
                        </h2>
                        <div className="foto-lines">
                            <span></span>
                            <span></span>
                        </div>
                        <p className="text-center mt-3">
                            {translations.foto_subtitle || 
                                "Scopri tutti gli angoli della Villetta Malvasia attraverso le nostre foto"}
                        </p>
                    </div>

                    <div className="position-relative">
                        <div
                            className="slider-container d-flex overflow-hidden"
                            ref={sliderRef}
                            style={{ gap: "15px" }}
                        >
                            {[...images, ...images, ...images].map((src, i) => (
                                <div
                                    key={i}
                                    className="foto-slide"
                                    style={{
                                        minWidth: "280px",
                                        cursor: "pointer",
                                        position: "relative",
                                        flexShrink: 0,
                                    }}
                                    onClick={() => openLightbox(src)}
                                >
                                    <img
                                        src={src}
                                        alt={`Malvasia ${(i % images.length) + 1}`}
                                        className="img-fluid rounded-3"
                                        style={{ 
                                            height: "200px", 
                                            width: "100%",
                                            objectFit: "cover" 
                                        }}
                                        loading="lazy"
                                    />
                                    <div className="foto-overlay">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="30"
                                            height="30"
                                            fill="#fff"
                                            className="bi bi-zoom-in"
                                            viewBox="0 0 16 16"
                                        >
                                            <path fillRule="evenodd" d="M6.5 12a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11zM13 6.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0z"/>
                                            <path d="M10.344 11.742c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1 6.538 6.538 0 0 1-1.398 1.4z"/>
                                            <path fillRule="evenodd" d="M6.5 3a.5.5 0 0 1 .5.5V6h2.5a.5.5 0 0 1 0 1H7v2.5a.5.5 0 0 1-1 0V7H3.5a.5.5 0 0 1 0-1H6V3.5a.5.5 0 0 1 .5-.5z"/>
                                        </svg>
                                    </div>
                                </div>
                            ))}
                        </div>
                        
                        {/* Indicatore che è uno slider */}
                        <div className="text-center mt-3 text-muted">
                            <small>Scorri orizzontalmente per vedere tutte le foto</small>
                        </div>
                    </div>
                </div>

                {/* LIGHTBOX */}
                {lightbox.open && (
                    <div 
                        className="lightbox" 
                        onClick={closeLightbox}
                        style={{
                            position: "fixed",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            backgroundColor: "rgba(0,0,0,0.9)",
                            zIndex: 9999,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                        }}
                    >
                        <div 
                            className="lightbox-content"
                            onClick={(e) => e.stopPropagation()}
                            style={{
                                position: "relative",
                                maxWidth: "90%",
                                maxHeight: "90%"
                            }}
                        >
                            <img 
                                src={lightbox.src} 
                                alt="Lightbox" 
                                style={{
                                    maxWidth: "100%",
                                    maxHeight: "100%",
                                    borderRadius: "8px"
                                }}
                            />
                            <button
                                className="lightbox-close"
                                onClick={closeLightbox}
                                style={{
                                    position: "absolute",
                                    top: "-40px",
                                    right: "0",
                                    background: "none",
                                    border: "none",
                                    color: "white",
                                    fontSize: "40px",
                                    cursor: "pointer",
                                    padding: "5px 15px"
                                }}
                            >
                                ×
                            </button>
                        </div>
                    </div>
                )}
            </section>

            {/* CTA PRENOTA */}
            <section className="malvasia-cta py-5 bg-dark text-white">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-8">
                            <h3>
                                {translations.cta_title || "Pronto a prenotare la tua vacanza?"}
                            </h3>
                            <p className="mb-0">
                                {translations.cta_subtitle || 
                                    "La Villetta Malvasia ti aspetta per un soggiorno indimenticabile"}
                            </p>
                        </div>
                        <div className="col-lg-4 text-lg-end">
                            <a 
                                href="#" 
                                className="btn btn-light btn-lg"
                                data-bs-toggle="modal" 
                                data-bs-target="#prenotaModal"
                            >
                                {translations.cta_button || "Prenota Ora"}
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
};

export default Malvasia;