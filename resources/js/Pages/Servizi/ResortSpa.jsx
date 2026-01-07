import React, { useState, useEffect } from 'react';
import { Head } from "@inertiajs/react";
import Navbar from "../../Components/Navbar";
import ModalBooking from "../../Components/ModalBooking";
import Footer from "../../Components/Footer";
import CtaBookingBtn from "../../Components/CtaBookingBtn";
import CookieConsent from '../../Components/CookieConsent';
import './css/ResortSpaPage.css';

// Import dei file di traduzione
import itServizi from "../../../i18n/it/servizi.json";
import enServizi from "../../../i18n/en/servizi.json";
import frServizi from "../../../i18n/fr/servizi.json";
import deServizi from "../../../i18n/de/servizi.json";

const translationsMap = { it: itServizi, en: enServizi, fr: frServizi, de: deServizi };

const ResortSpa = () => {
  const [activeTreatment, setActiveTreatment] = useState(null);
  const [activeGallery, setActiveGallery] = useState(0);
  const [translations, setTranslations] = useState(translationsMap.it);
  const [currentLocale, setCurrentLocale] = useState("it");

  // Cambio lingua
  const loadTranslations = (locale) => {
    setTranslations(translationsMap[locale] || translationsMap.it);
    setCurrentLocale(locale);
    // Quando cambia lingua, resetta gli stati
    setActiveTreatment(null);
    setActiveGallery(0);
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

  return (
    <div className="spa-resort-page">
      <Head title={translations.spa_page_title || "Methe Resort - Spa & Benessere"} />
      <Navbar />
      <ModalBooking />
      <CtaBookingBtn />
      <CookieConsent />

      {/* Hero Section */}
      <section className="spa-hero">
        <div className="spa-hero-overlay"></div>
        <div className="container">
          <div className="spa-hero-content">
            <h1 className="spa-hero-title">{translations.spa_hero_title || "Oasi di Benessere"}</h1>
            <p className="spa-hero-subtitle">
              {translations.spa_hero_subtitle || "Un santuario dedicato al tuo equilibrio interiore, dove ogni trattamento è un viaggio verso l'armonia"}
            </p>
          </div>
        </div>
      </section>

      {/* Introduzione */}
      <section className="spa-intro py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="spa-intro-text">
                <h2 className="spa-section-title mb-4">
                  <span className="spa-title-accent">{translations.spa_title_accent}</span>
                  {translations.spa_intro_title || "Filosofia del Benessere"}
                </h2>
                <div className="spa-title-underline"></div>
                <p className="spa-intro-paragraph">
                  {translations.spa_intro_paragraph_1 || "Nel cuore del Methe Resort, la nostra spa è concepita come un santuario dove corpo, mente e spirito ritrovano il loro equilibrio naturale. Ogni dettaglio, dall'architettura ai trattamenti, è studiato per creare un'esperienza di totale rigenerazione."}
                </p>
                <p className="spa-intro-paragraph">
                  {translations.spa_intro_paragraph_2 || "Ispirati dalle antiche tradizioni termali e arricchiti dalle più moderne tecnologie del benessere, i nostri terapeuti creano percorsi personalizzati che si adattano alle esigenze di ogni ospite."}
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="spa-intro-image">
                <img 
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                  alt={translations.spa_image_alt?.spa_interior || "Spa interior design"} 
                  className="img-fluid rounded"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trattamenti Principali */}
      <section className="spa-treatments py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="spa-section-title">{translations.spa_treatments_title || "Trattamenti Esclusivi"}</h2>
            <div className="spa-title-underline mx-auto"></div>
            <p className="spa-section-subtitle">{translations.spa_treatments_subtitle || "Percorsi di benessere curati nei minimi dettagli per un'esperienza unica"}</p>
          </div>

          <div className="row g-4">
            {translations.spa_treatments?.map((treatment) => (
              <div key={treatment.id} className="col-md-6 col-lg-4">
                <div 
                  className={`spa-treatment-card ${activeTreatment === treatment.id ? 'spa-active' : ''}`}
                  onClick={() => setActiveTreatment(activeTreatment === treatment.id ? null : treatment.id)}
                >
                  <div className="spa-treatment-icon">
                    <i className={`bi ${treatment.id === 1 ? 'bi-droplet' : treatment.id === 2 ? 'bi-thermometer-sun' : 'bi-flower2'}`}></i>
                  </div>
                  <h3 className="spa-treatment-title">{treatment.title}</h3>
                  <p className="spa-treatment-desc">{treatment.description}</p>
                  
                  {activeTreatment === treatment.id && (
                    <div className="spa-treatment-details">
                      <div className="spa-detail-item">
                        <i className="bi bi-clock me-2"></i>
                        <span>{treatment.duration}</span>
                      </div>
                      {treatment.therapist && (
                        <div className="spa-detail-item">
                          <i className="bi bi-person-check me-2"></i>
                          <span>{treatment.therapist}</span>
                        </div>
                      )}
                      {treatment.products && (
                        <div className="spa-detail-item">
                          <i className="bi bi-flower1 me-2"></i>
                          <span>{treatment.products}</span>
                        </div>
                      )}
                      {treatment.effect && (
                        <div className="spa-detail-item">
                          <i className="bi bi-brightness-high me-2"></i>
                          <span>{treatment.effect}</span>
                        </div>
                      )}
                      {treatment.stones && (
                        <div className="spa-detail-item">
                          <i className="bi bi-gem me-2"></i>
                          <span>{treatment.stones}</span>
                        </div>
                      )}
                      <button className="spa-btn-spa-secondary mt-3">
                        <i className="bi bi-plus-circle me-2"></i>
                        {treatment.learn_more || "Scopri di più"}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strutture Spa */}
      <section className="spa-facilities py-5">
        <div className="container">
          <div className="row align-items-center mb-5">
            <div className="col-lg-5">
              <h2 className="spa-section-title mb-4">
                <span className="spa-title-accent">{translations.spa_title_accent_2}</span>
                {translations.spa_facilities_title || "Strutture"}
              </h2>
              <div className="spa-title-underline"></div>
              <p className="spa-facilities-intro">
                {translations.spa_facilities_intro || "Ambienti progettati per massimizzare il relax e il benessere, dove ogni spazio racconta un'esperienza sensoriale unica."}
              </p>
            </div>
            <div className="col-lg-7">
              <div className="spa-facilities-highlights">
                <div className="row g-3">
                  {translations.spa_facilities?.map((facility, index) => (
                    <div key={index} className="col-md-6">
                      <div className="spa-facility-item">
                        <i className={`bi ${
                          index === 0 ? 'bi-water' : 
                          index === 1 ? 'bi-cloud-sun' : 
                          index === 2 ? 'bi-fire' : 'bi-droplet-half'
                        } spa-facility-icon`}></i>
                        <div>
                          <h5>{facility.title}</h5>
                          <p className="mb-0">{facility.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galleria */}
      <section className="spa-gallery py-5">
        <div className="container">
          <h2 className="spa-section-title text-center mb-5">
            {translations.spa_gallery_title || "Esplora la nostra Spa"}
          </h2>
          
          <div className="spa-gallery-container">
            <div className="row g-0">
              <div className="col-md-8">
                <div className="spa-gallery-main">
                  <img 
                    src="https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                    alt={translations.spa_image_alt?.spa_interior || "Spa interior"} 
                    className="img-fluid"
                  />
                </div>
              </div>
              <div className="col-md-4">
                <div className="spa-gallery-side">
                  {[
                    { src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80", alt: "Treatment room" },
                    { src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80", alt: "Relax area" },
                    { src: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80", alt: "Pool area" }
                  ].map((image, index) => (
                    <div 
                      key={index}
                      className={`spa-gallery-thumb ${activeGallery === index ? 'spa-active' : ''}`}
                      onClick={() => setActiveGallery(index)}
                    >
                      <img 
                        src={image.src} 
                        alt={translations.spa_image_alt?.[index === 0 ? 'treatment_room' : index === 1 ? 'relax_area' : 'pool_area'] || image.alt} 
                      />
                      <div className="spa-thumb-overlay">
                        <i className="bi bi-zoom-in"></i>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ResortSpa;