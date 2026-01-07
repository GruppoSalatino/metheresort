import React, { useState, useEffect } from 'react';
import { Head } from "@inertiajs/react";
import Navbar from "../../Components/Navbar";
import ModalBooking from "../../Components/ModalBooking";
import Footer from "../../Components/Footer";
import CtaBookingBtn from "../../Components/CtaBookingBtn";
import CookieConsent from '../../Components/CookieConsent';
import './css/EventiPage.css';

// Import dei file di traduzione
import itServizi from "../../../i18n/it/servizi.json";
import enServizi from "../../../i18n/en/servizi.json";
import frServizi from "../../../i18n/fr/servizi.json";
import deServizi from "../../../i18n/de/servizi.json";

const translationsMap = { it: itServizi, en: enServizi, fr: frServizi, de: deServizi };

const Eventi = () => {
  const [activeEvent, setActiveEvent] = useState(null);
  const [translations, setTranslations] = useState(translationsMap.it);
  const [currentLocale, setCurrentLocale] = useState("it");

  // Cambio lingua
  const loadTranslations = (locale) => {
    setTranslations(translationsMap[locale] || translationsMap.it);
    setCurrentLocale(locale);
  };

  // Gestisce il click su una card
  const handleCardClick = (index) => {
    // Se la card è già attiva, la disattiva
    if (activeEvent === index) {
      setActiveEvent(null);
    } else {
      // Altrimenti attiva la nuova card
      setActiveEvent(index);
    }
  };

  useEffect(() => {
    const handleLangChange = (e) => {
      const locale = e.detail?.locale;
      if (locale) {
        loadTranslations(locale);
        // Quando cambia lingua, resetta la card attiva
        setActiveEvent(null);
      }
    };
    window.addEventListener("languageChanged", handleLangChange);
    return () => window.removeEventListener("languageChanged", handleLangChange);
  }, []);

  return (
    <div className="eventi-page">
      <Head title="Methe Resort - Eventi" />
      <Navbar />
      <ModalBooking />
      <CtaBookingBtn />
      <CookieConsent />

      {/* Hero Section */}
      <section className="eventi-hero">
        <div className="eventi-hero-overlay"></div>
        <div className="container text-center mt-4">
          <h1 className="eventi-hero-title">{translations.eventi_hero_title}</h1>
          <p className="eventi-hero-subtitle">{translations.eventi_hero_subtitle}</p>
        </div>
      </section>

      {/* Introduzione */}
      <section className="eventi-intro-section py-5 text-center">
        <h2 className="eventi-section-title mb-3">{translations.eventi_intro_title}</h2>
        <div className="eventi-double-lines"><span></span><span></span></div>
        <p className="eventi-intro-text">{translations.eventi_intro_text}</p>
      </section>

      {/* Eventi */}
      <section className="eventi-grid-section py-5">
        <div className="container">
          <div className="row align-items-start">
            {translations.eventi?.map((evento, index) => (
              <div key={index} className="col-md-6 col-lg-4 mb-4">
                <div
                  className={`eventi-card eventi-${index + 1} ${activeEvent === index ? 'eventi-active' : ''}`}
                  onClick={() => handleCardClick(index)}
                >
                  <div className="eventi-icon">
                    <i className={`bi ${
                      index === 0 ? 'bi-music-note-beamed' : 
                      index === 1 ? 'bi-flower1' : 
                      'bi-cup-straw'
                    }`}></i>
                  </div>
                  <h3 className="eventi-titolo">{evento.eventi_titolo}</h3>
                  <p className="eventi-descrizione">{evento.eventi_descrizione}</p>

                  {activeEvent === index && (
                    <div className="eventi-dettagli">
                      {translations.eventi_dettagli?.map((dett, i) => (
                        <p key={i}>
                          <i className={`bi ${
                            i === 0 ? "bi-calendar-week" : 
                            i === 1 ? "bi-person" : 
                            "bi-info-circle"
                          } me-2`}></i>
                          {dett}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Informazioni Utili */}
      <section className="eventi-info-section py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="eventi-info-box text-center p-4">
                <h3 className="eventi-info-titolo mb-4">
                  <i className="bi bi-info-circle me-2"></i>
                  {translations.eventi_info_title}
                </h3>
                <div className="row">
                  {translations.info_items?.map((item, idx) => (
                    <div key={idx} className="col-md-6 mb-3">
                      <div className="eventi-info-item p-3">
                        <i className={`bi ${
                          idx === 0 ? 'bi-calendar-check' : 'bi-bell'
                        } eventi-icon-info`}></i>
                        <h5>{item.eventi_titolo}</h5>
                        <p>{item.eventi_testo}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <p className="eventi-info-note">
                    <i className="bi bi-exclamation-circle me-2"></i>
                    {translations.eventi_info_note}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mini Galleria */}
      <section className="eventi-galleria-section">
        <div className="container">
          <h2 className="eventi-section-title text-center mb-3">{translations.eventi_gallery_title}</h2>
          <div className="eventi-double-lines text-center"><span></span><span></span></div>
          <div className="row g-3 mt-4">
            {[
              "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
              "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
              "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            ].map((src, idx) => (
              <div key={idx} className="col-md-4">
                <div className="eventi-galleria-item">
                  <img 
                    src={src} 
                    alt={translations.gallery_images?.[idx]?.eventi_alt || `Evento ${idx + 1}`} 
                    className="img-fluid" 
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <p className="text-muted">{translations.eventi_gallery_subtitle}</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Eventi;