import React, { useState, useEffect } from 'react';
import { Head } from "@inertiajs/react";
import Navbar from "../../Components/Navbar";
import ModalBooking from "../../Components/ModalBooking";
import Footer from "../../Components/Footer";
import CtaBookingBtn from "../../Components/CtaBookingBtn";
import CookieConsent from '../../Components/CookieConsent';
import './css/Matrimoni.css'

// Import dei file di traduzione
import itServizi from "../../../i18n/it/servizi.json";
import enServizi from "../../../i18n/en/servizi.json";
import frServizi from "../../../i18n/fr/servizi.json";
import deServizi from "../../../i18n/de/servizi.json";

const translationsMap = { it: itServizi, en: enServizi, fr: frServizi, de: deServizi };

const Matrimoni = () => {
  const [translations, setTranslations] = useState(translationsMap.it);
  const [currentLocale, setCurrentLocale] = useState("it");
  const [activeGallery, setActiveGallery] = useState('cerimonia');

  // Cambio lingua
  const loadTranslations = (locale) => {
    setTranslations(translationsMap[locale] || translationsMap.it);
    setCurrentLocale(locale);
  };

  useEffect(() => {
    const handleLangChange = (e) => {
      const locale = e.detail?.locale;
      if (locale) {
        loadTranslations(locale);
      }
    };
    window.addEventListener("languageChanged", handleLangChange);
    
    return () => window.removeEventListener("languageChanged", handleLangChange);
  }, []);

  const fotoGalleria = {
    cerimonia: [
      { id: 1, src: '/images/matrimonio/cerimonia1.avif', alt: 'Cerimonia sala vigneto' },
      { id: 2, src: '/images/matrimonio/cerimonia2.avif', alt: 'Altare decorato' },
      { id: 3, src: '/images/matrimonio/cerimonia3.avif', alt: 'Scambio degli anelli' },
    ],
    ricevimento: [
      { id: 4, src: '/images/matrimonio/ricevimento1.avif', alt: 'Sala ricevimenti' },
      { id: 5, src: '/images/matrimonio/matrimonio_hero.avif', alt: 'Tavolo apparecchiato' },
      { id: 6, src: '/images/matrimonio/matrimonio1.avif', alt: 'Torta nuziale' },
    ],
    location: [
      { id: 7, src: '/images/matrimonio/location.avif', alt: 'Vista vigneto' },
      { id: 8, src: '/images/matrimonio/location2.jpeg', alt: 'Vista vigneto' },
      { id: 9, src: '/images/matrimonio/location3.jpeg', alt: 'Vista vigneto' },
    ]
  };

  return (
    <div className="matrimoni-container">
      <Head title="Methe Resort - Matrimoni" />
      <Navbar />
      <ModalBooking />
      <CtaBookingBtn />
      <CookieConsent />
      
      {/* Hero Section - Bootstrap Responsive */}
      <section className="matrimoni-hero-section vh-100 position-relative">
        <div className="matrimoni-hero-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-12 col-md-10 col-lg-8 text-center">
                <h1 className="matrimoni-hero-title display-3 display-md-2 display-lg-1 fw-light mb-4 mb-md-5">
                  Matrimoni da Sogno
                </h1>
                <p className="matrimoni-hero-subtitle fs-4 fs-md-3 fs-lg-2 fw-light mb-4 mb-md-5">
                  Il resort perfetto per celebrare il vostro amore
                </p>
                <div className="matrimoni-hero-buttons d-flex flex-column flex-sm-row justify-content-center gap-3 gap-md-4">
                  <a href='#info' className="btn btn-light px-4 px-md-5 py-3 py-md-4 fs-5 fs-md-4">
                    Richiedi informazioni
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sezione Introduzione - Bootstrap Responsive */}
      <section className="intro-section py-5 py-md-6 py-lg-7">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-6">
              <div className="intro-image ratio ratio-16x9">
                <img 
                  src="/images/matrimonio/cerimonia1.avif" 
                  alt="Resort di lusso per matrimoni" 
                  className="img-fluid object-fit-cover w-100 h-100"
                />
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="intro-text">
                <h2 className="section-title display-5 display-md-4 display-lg-3 fw-light mb-4 mb-md-5">
                  Un giorno indimenticabile
                </h2>
                <p className="section-text fs-6 fs-md-5 mb-4 mb-md-5">
                  Il nostro resort di lusso offre l'ambientazione perfetta per celebrare il vostro matrimonio. 
                  Con spiagge private, giardini rigogliosi e un servizio impeccabile, trasformiamo il vostro sogno in realtà.
                </p>
                <p className="section-text fs-6 fs-md-5 mb-4 mb-md-5">
                  Ogni dettaglio è curato con la massima attenzione, dalla cerimonia al ricevimento, 
                  per garantire un'esperienza unica e memorabile nel nostro esclusivo resort.
                </p>
                <div className="separator w-25 mx-0"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sezione Galleria Foto - Bootstrap Responsive */}
      <section className="galleria-section py-5 py-md-6 py-lg-7 bg-light">
        <div className="container">
          <div className="row justify-content-center mb-5">
            <div className="col-12 col-md-10 col-lg-8 text-center">
              <h2 className="section-title display-5 display-md-4 display-lg-3 fw-light mb-3 mb-md-4">
                Galleria
              </h2>
              <p className="section-text fs-6 fs-md-5">
                Immergetevi nell'atmosfera del nostro resort
              </p>
            </div>
          </div>
          
          <div className="row justify-content-center mb-5">
            <div className="col-12 col-md-10 col-lg-8">
              <div className="galleria-filtri d-flex flex-wrap justify-content-center gap-2 gap-md-3">
                <button 
                  className={`filtro-btn btn ${activeGallery === 'cerimonia' ? 'btn-dark' : 'btn-outline-dark'} px-4 py-2 px-md-5 py-md-3`}
                  onClick={() => setActiveGallery('cerimonia')}
                >
                  Cerimonia
                </button>
                <button 
                  className={`filtro-btn btn ${activeGallery === 'ricevimento' ? 'btn-dark' : 'btn-outline-dark'} px-4 py-2 px-md-5 py-md-3`}
                  onClick={() => setActiveGallery('ricevimento')}
                >
                  Ricevimento
                </button>
                <button 
                  className={`filtro-btn btn ${activeGallery === 'location' ? 'btn-dark' : 'btn-outline-dark'} px-4 py-2 px-md-5 py-md-3`}
                  onClick={() => setActiveGallery('location')}
                >
                  Location
                </button>
              </div>
            </div>
          </div>
          
          <div className="row g-3 g-md-4">
            {fotoGalleria[activeGallery].map(foto => (
              <div className="col-12 col-md-6 col-lg-4" key={foto.id}>
                <div className="galleria-item ratio ratio-16x9 position-relative overflow-hidden">
                  <img 
                    src={foto.src} 
                    alt={foto.alt} 
                    className={`img-fluid object-fit-cover w-100 h-100 ${foto.id === 7 ? 'object-fit-contain' : ''}`}
                  />
                  <div className="galleria-overlay position-absolute bottom-0 start-0 end-0 bg-dark bg-opacity-75 p-3 translate-y-100 transition-all">
                    <p className="galleria-caption text-white mb-0 text-center small">{foto.alt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sezione Contatti - Bootstrap Responsive */}
      <section id='info' className="contatti-section py-5 py-md-6 py-lg-7">
        <div className="container">
          <div className="row g-5 g-lg-6">
            <div className="col-12 col-lg-6">
              <div className="contatti-info">
                <h2 className="section-title display-5 display-md-4 display-lg-3 fw-light mb-4 mb-md-5">
                  Pianifichiamo insieme il vostro giorno speciale
                </h2>
                <p className="section-text fs-6 fs-md-5 mb-4 mb-md-5">
                  Il nostro team di wedding planner è a vostra disposizione per creare un'esperienza personalizzata che rifletta la vostra storia d'amore.
                </p>
                <div className="separator w-25 mb-4 mb-md-5"></div>
                <p className="section-text fs-6 fs-md-5">
                  Saremo lieti di mostrarvi le nostre location e discutere ogni dettaglio per rendere il vostro matrimonio un evento indimenticabile.
                </p>
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="contatti-form bg-light p-4 p-md-5">
                <h3 className="form-title display-6 display-md-5 fw-light mb-4 mb-md-5 text-center">
                  Richiedi informazioni
                </h3>
                
                <div className="contatti-dettagli-box mb-4 mb-md-5 pb-4 border-bottom">
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <div className="contatto-item">
                        <h4 className="h6 fw-bold mb-2">Telefono</h4>
                        <p className="mb-0 fs-6">+39 327 375 2236</p>
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="contatto-item">
                        <h4 className="h6 fw-bold mb-2">Email</h4>
                        <p className="mb-0 fs-6">info@metheresort.it</p>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="contatto-item">
                        <h4 className="h6 fw-bold mb-2">Indirizzo</h4>
                        <p className="mb-0 fs-6">Via Enrico Galvaligi, 74020 Lizzano (TA)</p>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="contatto-item">
                        <h4 className="h6 fw-bold mb-2">Orari ufficio</h4>
                        <p className="mb-0 fs-6">Estivo: 08:00-20:00</p>
                        <p className="mb-0 fs-6">Invernale: 08:00-18:00</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="text-center">
                  <a href="tel:+393273752236" className="btn btn-call btn-dark px-5 py-3 fs-5">
                    Chiama ora
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Matrimoni;