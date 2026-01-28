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

  // Dati per la galleria
  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      alt: "spa_interior",
      title: translations.spa_gallery_titles?.main || "Wellness Area"
    },
    {
      src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      alt: "treatment_room",
      title: translations.spa_gallery_titles?.treatment || "Treatment Room"
    },
    {
      src: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      alt: "pool_area",
      title: translations.spa_gallery_titles?.pool || "Infinity Pool"
    }
  ];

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
            <h1 className="spa-hero-title">{translations.spa_hero_title}</h1>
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
                  {translations.spa_intro_title}
                </h2>

                <p className="spa-intro-paragraph">
                  {translations.spa_intro_paragraph_1}
                </p>
                <p className="spa-intro-paragraph">
                  {translations.spa_intro_paragraph_2}
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="spa-intro-image">
                <img 
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                  alt={translations.spa_image_alt?.spa_interior} 
                  className="img-fluid"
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
            <h2 className="spa-section-title">{translations.spa_treatments_title}</h2>
            <div className="spa-lines mx-auto">
              <span></span>
              <span></span>
            </div>
            <p className="spa-section-subtitle">{translations.spa_treatments_subtitle}</p>
          </div>

          <div className="row g-4">
            {translations.spa_treatments?.map((treatment) => (
              <div key={treatment.id} className="col-md-6 col-lg-4">
                <div 
                  className={`spa-treatment-card ${activeTreatment === treatment.id ? 'spa-active' : ''}`}
                >
                  <div className="spa-treatment-icon">
                    <i className={`bi ${treatment.id === 1 ? 'bi-droplet' : treatment.id === 2 ? 'bi-thermometer-sun' : 'bi-flower2'}`}></i>
                  </div>
                  <h3 className="spa-treatment-title">{treatment.title}</h3>
                  <p className="spa-treatment-desc">{treatment.description}</p>
                  
                  {/* Nuovo pulsante "Mostra" con chevron */}
                  <button 
                    className="spa-show-more-btn"
                    onClick={() => setActiveTreatment(activeTreatment === treatment.id ? null : treatment.id)}
                  >
                    <div className="chevron-text">
                      <span>
                        {activeTreatment === treatment.id 
                          ? (translations.hide_details) 
                          : (translations.show_details)}
                      </span>
                      <i className="bi bi-chevron-down"></i>
                    </div>
                  </button>
                  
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
                {translations.spa_facilities_title}
              </h2>
              <p className="spa-facilities-intro">
                {translations.spa_facilities_intro}
              </p>
            </div>
            <div className="col-lg-7">
              <div className="spa-facilities-highlights">
                <div className="row">
                  {translations.spa_facilities?.map((facility, index) => (
                    <div key={index} className="col-md-6">
                      <div className="spa-facility-item">
                        <i className={`bi ${
                          index === 0 ? 'bi-water' : 
                          index === 1 ? 'bi-cloud-sun' : 
                          index === 2 ? 'bi-leaf-fill' : 'bi-droplet-half'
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

      {/* Galleria Migliorata */}
      <section className="spa-gallery py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="spa-section-title">
              {translations.spa_gallery_title || "Esplora la nostra Spa"}
            </h2>
            <div className="spa-lines mx-auto">
              <span></span>
              <span></span>
            </div>
            <p className="spa-section-subtitle">
              {translations.spa_gallery_subtitle || "Scopri gli ambienti dedicati al tuo benessere"}
            </p>
          </div>
          
          <div className="spa-gallery-container">
            <div className="row g-0">
              {/* Immagine principale */}
              <div className="col-lg-8">
                <div className="spa-gallery-main">
                  <div className="spa-gallery-main-inner">
                    <img 
                      src={galleryImages[activeGallery].src} 
                      alt={translations.spa_image_alt?.[galleryImages[activeGallery].alt] || galleryImages[activeGallery].alt} 
                      className="img-fluid"
                    />
                    <div className="spa-gallery-caption">
                      <h3>{galleryImages[activeGallery].title}</h3>
                      <div className="spa-gallery-indicators">
                        {galleryImages.map((_, index) => (
                          <button
                            key={index}
                            className={`spa-gallery-indicator ${activeGallery === index ? 'active' : ''}`}
                            onClick={() => setActiveGallery(index)}
                            aria-label={`Mostra immagine ${index + 1}`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Thumbnails */}
              <div className="col-lg-4">
                <div className="spa-gallery-side">
                  {galleryImages.map((image, index) => (
                    <div 
                      key={index}
                      className={`spa-gallery-thumb ${activeGallery === index ? 'spa-active' : ''}`}
                      onClick={() => setActiveGallery(index)}
                    >
                      <div className="spa-gallery-thumb-inner">
                        <img 
                          src={image.src} 
                          alt={translations.spa_image_alt?.[image.alt] || image.alt} 
                        />
                        <div className="spa-thumb-overlay">
                          <i className="bi bi-zoom-in"></i>
                        </div>
                      </div>
                      <div className="spa-thumb-caption">
                        <span>{image.title}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Descrizione galleria */}
            <div className="spa-gallery-description mt-4">
              <div className="row align-items-center">
                <div className="col-lg-8">
                  <p className="spa-gallery-text">
                    {translations.spa_gallery_description}
                  </p>
                </div>
                <div className="col-lg-4 text-lg-end">
                  <button className="spa-btn-spa-secondary" onClick={() => setActiveGallery((prev) => (prev + 1) % galleryImages.length)}>
                    <i className="bi bi-arrow-clockwise me-2"></i>
                    {translations.spa_gallery_next}
                  </button>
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