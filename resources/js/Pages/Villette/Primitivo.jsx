import React, { useEffect, useState } from "react";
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
  const [lightbox, setLightbox] = useState({ 
    open: false, 
    src: "", 
    currentIndex: 0 
  });
  const [currentLocale, setCurrentLocale] = useState("it");

  // Immagini galleria
  const images = [
    "/images/primitivo/01-thb.jpg",
    "/images/primitivo/02-thb.jpg",
    "/images/primitivo/03-thb.jpg",
    "/images/primitivo/04-thb.jpg",
    "/images/primitivo/05-thb.jpg",
    "/images/primitivo/06-thb.jpg",
    "/images/primitivo/07-thb.jpg",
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

  // Calcola rotazioni per polaroid
  const getRotation = (index) => {
    const rotations = [-3, 2, -1, 1, -2, 3, -1, 0, 2, -3, 1, 2, -2, 1, 0, -1];
    return rotations[index % rotations.length];
  };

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

  const openLightbox = (src, index) => {
    setLightbox({ 
      open: true, 
      src, 
      currentIndex: index 
    });
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = (e) => {
    if (e) e.stopPropagation();
    setLightbox({ open: false, src: "", currentIndex: 0 });
    document.body.style.overflow = "auto";
  };

  const handleLightboxClick = (e) => {
    if (e.target.classList.contains('villette-lightbox') || 
        e.target.classList.contains('lightbox-close')) {
      closeLightbox(e);
    }
  };

  const navigateLightbox = (direction) => {
    let newIndex = lightbox.currentIndex + direction;
    if (newIndex < 0) newIndex = images.length - 1;
    if (newIndex >= images.length) newIndex = 0;
    
    setLightbox({ 
      open: true, 
      src: images[newIndex], 
      currentIndex: newIndex 
    });
  };

  // ESC chiude lightbox
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && lightbox.open) {
        closeLightbox();
      }
    };
    
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [lightbox.open]);

  // Pre-carica immagini
  useEffect(() => {
    images.forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  return (
    <>
      <Head title="Methe Resort - Villetta Primitivo" />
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
            {translations.primitivo_hero_title || "Villetta Primitivo"}
          </h1>
          <p className="subtitle">
            {translations.primitivo_hero_subtitle || "Un'oasi immersa nella natura pugliese"}
          </p>
        </div>
      </section>

      {/* CARDS CARATTERISTICHE */}
      <section className="villetta-services py-5" style={{ background: 'linear-gradient(135deg, #f9f5f0 0%, #f2ede5 100%)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="villette-title">
              {translations.primitivo_caratteristiche_title || "Caratteristiche"}
            </h2>
            <div className="villette-lines mx-auto">
              <span></span>
              <span></span>
            </div>
            <p className="villette-subtitle">
              {translations.primitivo_caratteristiche_desc || "Tutto il comfort che desideri per la tua vacanza"}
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
                  {translations.primitivo_card1_title || "Ambiente Luminoso"}
                </h4>
                <p className="card-text">
                  {translations.primitivo_card1_text || "Ambienti luminosi e spaziosi, arredati con cura per offrirti il massimo comfort durante il tuo soggiorno."}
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
                      fillRule="evenodd"
                      d="M5.04.303A.5.5 0 0 1 5.5 0h5c.2 0 .38.12.46.303l3 7a.5.5 0 0 1-.363.687h-.002q-.225.044-.45.081a33 33 0 0 1-4.645.425V13.5a.5.5 0 1 1-1 0V8.495a33 33 0 0 1-4.645-.425q-.225-.036-.45-.08h-.003a.5.5 0 0 1-.362-.688l3-7ZM3.21 7.116A31 31 0 0 0 8 7.5a31 31 0 0 0 4.791-.384L10.171 1H5.83z"
                    />
                    <path d="M6.493 12.574a.5.5 0 0 1-.411.575c-.712.118-1.28.295-1.655.493a1.3 1.3 0 0 0-.37.265.3.3 0 0 0-.052.075l-.001.004-.004.01V14l.002.008.016.033a.6.6 0 0 0 .145.15c.165.13.435.27.813.395.751.25 1.82.414 3.024.414s2.273-.163 3.024-.414c.378-.126.648-.265.813-.395a.6.6 0 0 0 .146-.15l.015-.033L12 14v-.004a.3.3 0 0 0-.057-.09 1.3 1.3 0 0 0-.37-.264c-.376-.198-.943-.375-1.655-.493a.5.5 0 1 1 .164-.986c.77.127 1.452.328 1.957.594C12.5 13 13 13.4 13 14c0 .426-.26.752-.544.977-.29.228-.68.413-1.116.558-.878.293-2.059.465-3.34.465s-2.462-.172-3.34-.465c-.436-.145-.826-.33-1.116-.558C3.26 14.752 3 14.426 3 14c0-.599.5-1 .961-1.243.505-.266 1.187-.467 1.957-.594a.5.5 0 0 1 .575.411" />
                  </svg>
                </div>
                <h4 className="card-title">
                  {translations.primitivo_card2_title || "Servizi Inclusi"}
                </h4>
                <ul className="card-text list-unstyled mb-0">
                  {Array.from({ length: 7 }, (_, i) => (
                    <li key={i} className="mb-1">
                      • {translations[`primitivo_card2_item${i + 1}`] || 
                        ["Wi-Fi gratuito", "Aria condizionata", "TV satellitare", 
                         "Cucina attrezzata", "Bagno privato", "Terrazzo", 
                         "Parcheggio privato"][i]}
                    </li>
                  ))}
                </ul>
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
                    className="bi bi-tree"
                    viewBox="0 0 16 16"
                  >
                    <path d="M8.416.223a.5.5 0 0 0-.832 0l-3 4.5A.5.5 0 0 0 5 5.5h.098L3.076 8.735A.5.5 0 0 0 3.5 9.5h.191l-1.638 3.276a.5.5 0 0 0 .447.724H7V16h2v-2.5h4.5a.5.5 0 0 0 .447-.724L12.31 9.5h.191a.5.5 0 0 0 .424-.765L10.902 5.5H11a.5.5 0 0 0 .416-.777l-3-4.5zM6.437 4.758A.5.5 0 0 0 6 4.5h-.066L8 1.401 10.066 4.5H10a.5.5 0 0 0-.424.765L11.598 8.5H11.5a.5.5 0 0 0-.447.724L12.69 12.5H3.309l1.638-3.276A.5.5 0 0 0 4.5 8.5h-.098l2.022-3.235a.5.5 0 0 0 .013-.507z"/>
                  </svg>
                </div>
                <h4 className="card-title">
                  {translations.primitivo_card3_title || "Giardino Privato"}
                </h4>
                <p className="card-text">
                  {translations.primitivo_card3_text || "Goditi il relax nel tuo giardino privato, perfetto per colazioni all'aperto e momenti di tranquillità."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERNI / ESTERNI */}
      <section className="villetta-image-text py-5" style={{ background: 'linear-gradient(135deg, #fdfaf6 0%, #f9f6f1 100%)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="villette-title">
              {translations.primitivo_gallery_title || "Gli Spazi"}
            </h2>
            <div className="villette-lines mx-auto">
              <span></span>
              <span></span>
            </div>
          </div>

          <div className="row align-items-center mb-5">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="image-wrapper rounded-4 overflow-hidden shadow-lg">
                <img
                  src="/images/primitivo/01-thb.jpg"
                  alt="Villetta Primitivo esterno"
                  className="img-fluid w-100"
                  style={{ height: '400px', objectFit: 'cover' }}
                />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="text-content ps-lg-5">
                <h3 className="mb-4">
                  {translations.primitivo_title_esterni || "L'Esterno"}
                </h3>
                <p className="mb-0 fs-5">
                  {translations.primitivo_subtitle_esterni || 
                    "La Villetta Primitivo si trova in una posizione privilegiata, circondata dalla tipica vegetazione mediterranea. Il giardino privato offre un angolo di pace perfetto per godersi il sole pugliese."}
                </p>
              </div>
            </div>
          </div>

          <div className="row align-items-center flex-lg-row-reverse">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="image-wrapper rounded-4 overflow-hidden shadow-lg">
                <img
                  src="/images/primitivo/03-thb.jpg"
                  alt="Villetta Primitivo interno"
                  className="img-fluid w-100"
                  style={{ height: '400px', objectFit: 'cover' }}
                />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="text-content pe-lg-5">
                <h3 className="mb-4">
                  {translations.primitivo_title_interni || "Gli Interni"}
                </h3>
                <p className="mb-0 fs-5">
                  {translations.primitivo_subtitle_interni || 
                    "Interni moderni e accoglienti, arredati con gusto e attenzione ai dettagli. Ogni ambiente è stato pensato per garantire il massimo comfort durante il vostro soggiorno."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* GALLERIA FOTO POLAROID */}
      <section className="py-5" style={{ background: 'linear-gradient(135deg, #f9f5f0 0%, #f2ede5 100%)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="villette-title">
              {translations.primitivo_foto_title || "Galleria Fotografica"}
            </h2>
            <div className="villette-lines mx-auto">
              <span></span>
              <span></span>
            </div>
            <p className="villette-subtitle">
              {translations.primitivo_foto_subtitle || "Scopri tutti gli angoli della Villetta Primitivo"}
            </p>
          </div>

          {/* Galleria Polaroid */}
          <div className="villette-polaroid-gallery">
            {images.map((src, index) => (
              <div 
                className="villette-polaroid"
                style={{
                  '--rotation': `${getRotation(index)}deg`,
                  '--delay': `${index * 0.06}s`
                }}
                key={index}
                onClick={() => openLightbox(src, index)}
              >
                <div className="villette-polaroid-inner">
                  <img
                    src={src}
                    alt={`Villetta Primitivo - Foto ${index + 1}`}
                    loading="lazy"
                    className="villette-polaroid-image"
                  />
                  <div className="villette-polaroid-caption">
                    <div className="villette-polaroid-date">Primitivo {index + 1}</div>
                    <div className="polaroid-stain">
                        <i className="bi bi-camera2"></i>
                    </div>
                  </div>
                  <div className="villette-polaroid-shadow"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lightbox */}
        {lightbox.open && (
          <div 
            className="villette-lightbox" 
            onClick={handleLightboxClick}
          >
            <button className="lightbox-close" onClick={closeLightbox}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            
            <div className="villette-lightbox-content">
              <img 
                src={lightbox.src} 
                alt="Villetta Primitivo"
                className="villette-lightbox-image"
              />
            </div>
            
            {/* Navigazione lightbox */}
            <div className="lightbox-navigation">
              <button 
                className="nav-btn prev-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateLightbox(-1);
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </button>
              
              <div className="image-counter">
                {lightbox.currentIndex + 1} / {images.length}
              </div>
              
              <button 
                className="nav-btn next-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateLightbox(1);
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
            </div>
          </div>
        )}
      </section>

      <Footer />
    </>
  );
};

export default Primitivo;