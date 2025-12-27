import React, { useState, useEffect } from 'react';
import { Head } from "@inertiajs/react";
import Navbar from "../../Components/Navbar";
import ModalBooking from "../../Components/ModalBooking";
import Footer from "../../Components/Footer";
import CtaBookingBtn from "../../Components/CtaBookingBtn";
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

      {/* Hero Section */}
      <section className="spa-hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">{translations.spa_hero_title || "Oasi di Benessere"}</h1>
            <p className="hero-subtitle">
              {translations.spa_hero_subtitle || "Un santuario dedicato al tuo equilibrio interiore, dove ogni trattamento è un viaggio verso l'armonia"}
            </p>
            <a href="#prenota" className="btn-spa-primary">
              <i className="bi bi-calendar-plus me-2"></i>
              {translations.spa_book_button || "Prenota la tua esperienza"}
            </a>
          </div>
        </div>
      </section>

      {/* Introduzione */}
      <section className="spa-intro py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="intro-text">
                <h2 className="section-title mb-4">
                  <span className="title-accent">{translations.spa_title_accent}</span>
                  {translations.spa_intro_title || "Filosofia del Benessere"}
                </h2>
                <div className="title-underline"></div>
                <p className="intro-paragraph">
                  {translations.spa_intro_paragraph_1 || "Nel cuore del Methe Resort, la nostra spa è concepita come un santuario dove corpo, mente e spirito ritrovano il loro equilibrio naturale. Ogni dettaglio, dall'architettura ai trattamenti, è studiato per creare un'esperienza di totale rigenerazione."}
                </p>
                <p className="intro-paragraph">
                  {translations.spa_intro_paragraph_2 || "Ispirati dalle antiche tradizioni termali e arricchiti dalle più moderne tecnologie del benessere, i nostri terapeuti creano percorsi personalizzati che si adattano alle esigenze di ogni ospite."}
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="intro-image">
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
            <h2 className="section-title">{translations.spa_treatments_title || "Trattamenti Esclusivi"}</h2>
            <div className="title-underline mx-auto"></div>
            <p className="section-subtitle">{translations.spa_treatments_subtitle || "Percorsi di benessere curati nei minimi dettagli per un'esperienza unica"}</p>
          </div>

          <div className="row g-4">
            {translations.spa_treatments?.map((treatment) => (
              <div key={treatment.id} className="col-md-6 col-lg-4">
                <div 
                  className={`treatment-card ${activeTreatment === treatment.id ? 'active' : ''}`}
                  onClick={() => setActiveTreatment(activeTreatment === treatment.id ? null : treatment.id)}
                >
                  <div className="treatment-icon">
                    <i className={`bi ${treatment.id === 1 ? 'bi-droplet' : treatment.id === 2 ? 'bi-thermometer-sun' : 'bi-flower2'}`}></i>
                  </div>
                  <h3 className="treatment-title">{treatment.title}</h3>
                  <p className="treatment-desc">{treatment.description}</p>
                  
                  {activeTreatment === treatment.id && (
                    <div className="treatment-details">
                      <div className="detail-item">
                        <i className="bi bi-clock me-2"></i>
                        <span>{treatment.duration}</span>
                      </div>
                      {treatment.therapist && (
                        <div className="detail-item">
                          <i className="bi bi-person-check me-2"></i>
                          <span>{treatment.therapist}</span>
                        </div>
                      )}
                      {treatment.products && (
                        <div className="detail-item">
                          <i className="bi bi-flower1 me-2"></i>
                          <span>{treatment.products}</span>
                        </div>
                      )}
                      {treatment.effect && (
                        <div className="detail-item">
                          <i className="bi bi-brightness-high me-2"></i>
                          <span>{treatment.effect}</span>
                        </div>
                      )}
                      {treatment.stones && (
                        <div className="detail-item">
                          <i className="bi bi-gem me-2"></i>
                          <span>{treatment.stones}</span>
                        </div>
                      )}
                      <button className="btn-spa-secondary mt-3">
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
              <h2 className="section-title mb-4">
                <span className="title-accent">{translations.spa_title_accent_2}</span>
                {translations.spa_facilities_title || "Strutture"}
              </h2>
              <div className="title-underline"></div>
              <p className="facilities-intro">
                {translations.spa_facilities_intro || "Ambienti progettati per massimizzare il relax e il benessere, dove ogni spazio racconta un'esperienza sensoriale unica."}
              </p>
            </div>
            <div className="col-lg-7">
              <div className="facilities-highlights">
                <div className="row g-3">
                  {translations.spa_facilities?.map((facility, index) => (
                    <div key={index} className="col-md-6">
                      <div className="facility-item">
                        <i className={`bi ${
                          index === 0 ? 'bi-water' : 
                          index === 1 ? 'bi-cloud-sun' : 
                          index === 2 ? 'bi-fire' : 'bi-droplet-half'
                        } facility-icon`}></i>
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
          <h2 className="section-title text-center mb-5">
            {translations.spa_gallery_title || "Esplora la nostra Spa"}
          </h2>
          
          <div className="gallery-container">
            <div className="row g-0">
              <div className="col-md-8">
                <div className="gallery-main">
                  <img 
                    src="https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                    alt={translations.spa_image_alt?.spa_interior || "Spa interior"} 
                    className="img-fluid"
                  />
                </div>
              </div>
              <div className="col-md-4">
                <div className="gallery-side">
                  {[
                    { src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80", alt: "Treatment room" },
                    { src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80", alt: "Relax area" },
                    { src: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80", alt: "Pool area" }
                  ].map((image, index) => (
                    <div 
                      key={index}
                      className={`gallery-thumb ${activeGallery === index ? 'active' : ''}`}
                      onClick={() => setActiveGallery(index)}
                    >
                      <img 
                        src={image.src} 
                        alt={translations.spa_image_alt?.[index === 0 ? 'treatment_room' : index === 1 ? 'relax_area' : 'pool_area'] || image.alt} 
                      />
                      <div className="thumb-overlay">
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

      {/* Prenotazione */}
      <section className="spa-booking py-5" id="prenota">
        <div className="container">
          <div className="booking-card">
            <div className="row align-items-center">
              <div className="col-lg-7">
                <div className="booking-content">
                  <h2 className="booking-title">
                    {translations.spa_booking_title || "Prenota la tua Esperienza di Benessere"}
                  </h2>
                  <p className="booking-text">
                    {translations.spa_booking_text || "I nostri consulenti del benessere sono a tua disposizione per creare un percorso personalizzato che risponda alle tue esigenze specifiche. Scegli tra i nostri pacchetti esclusivi o lascia che ti guidiamo nella scoperta del trattamento perfetto per te."}
                  </p>
                  <div className="booking-features">
                    {translations.spa_booking_features?.map((feature, index) => (
                      <div key={index} className="feature-item">
                        <i className="bi bi-check-circle-fill"></i>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="col-lg-5">
                <div className="booking-form">
                  <h4 className="form-title">
                    <i className="bi bi-calendar2-check me-2"></i>
                    {translations.spa_booking_form_title || "Richiedi Informazioni"}
                  </h4>
                  <form>
                    <div className="mb-3">
                      <input 
                        type="text" 
                        className="form-control" 
                        placeholder={translations.spa_form_placeholder_name || "Nome e Cognome"} 
                      />
                    </div>
                    <div className="mb-3">
                      <input 
                        type="email" 
                        className="form-control" 
                        placeholder={translations.spa_form_placeholder_email || "Email"} 
                      />
                    </div>
                    <div className="mb-3">
                      <input 
                        type="tel" 
                        className="form-control" 
                        placeholder={translations.spa_form_placeholder_phone || "Telefono"} 
                      />
                    </div>
                    <div className="mb-3">
                      <select className="form-select">
                        <option>{translations.spa_form_select_treatment || "Seleziona trattamento"}</option>
                        {translations.spa_form_treatments?.map((treatment, index) => (
                          <option key={index}>{treatment}</option>
                        ))}
                      </select>
                    </div>
                    <button type="submit" className="btn-spa-primary w-100">
                      <i className="bi bi-send me-2"></i>
                      {translations.spa_form_submit || "Invia Richiesta"}
                    </button>
                  </form>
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