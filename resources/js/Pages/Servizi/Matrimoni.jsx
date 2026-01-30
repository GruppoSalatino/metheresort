import React, { useState, useEffect, useRef } from 'react';
import { Head, Link } from "@inertiajs/react";
import Navbar from "../../Components/Navbar";
import ModalBooking from "../../Components/ModalBooking";
import Footer from "../../Components/Footer";
import CtaBookingBtn from "../../Components/CtaBookingBtn";
import CookieConsent from '../../Components/CookieConsent';
import './css/Matrimoni.css';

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
        setSelectedDish(null);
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
    ]
  };

  return (
    <div className="matrimoni-container">
      <Head title="Methe Resort - Matrimoni" />
      <Navbar />
      <ModalBooking />
      <CtaBookingBtn />
      <CookieConsent />
      
      {/* Hero Section */}
      <section className="matrimoni-hero-section">
        <div className="matrimoni-hero-overlay">
          <div className="matrimoni-hero-content">
            <h1 className="matrimoni-hero-title">Matrimoni da Sogno</h1>
            <p className="matrimoni-hero-subtitle">Il resort perfetto per celebrare il vostro amore</p>
            <div className="matrimoni-hero-buttons">
              <a href='#info' className="btn btn-light">Richiedi informazioni</a>
            </div>
          </div>
        </div>
      </section>

      {/* Sezione Introduzione */}
      <section className="intro-section">
        <div className="container">
          <div className="intro-content">
            <div className="intro-image">
              <img 
              src="/images/matrimonio/matrimonio1.avif" 
              alt="Resort di lusso per matrimoni" 
              />
            </div>
            <div className="intro-text">
              <h2 className="section-title">Un giorno indimenticabile</h2>
              <p className="section-text">
                Il nostro resort di lusso offre l'ambientazione perfetta per celebrare il vostro matrimonio. 
                Con spiagge private, giardini rigogliosi e un servizio impeccabile, trasformiamo il vostro sogno in realtà.
              </p>
              <p className="section-text">
                Ogni dettaglio è curato con la massima attenzione, dalla cerimonia al ricevimento, 
                per garantire un'esperienza unica e memorabile nel nostro esclusivo resort.
              </p>
              <div className="separator"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Sezione Galleria Foto */}
      <section className="galleria-section">
        <div className="container">
          <h2 className="section-title">Galleria</h2>
          <p className="section-text">Immergetevi nell'atmosfera del nostro resort</p>
          
          <div className="galleria-filtri">
            <button 
              className={`filtro-btn ${activeGallery === 'cerimonia' ? 'active' : ''}`}
              onClick={() => setActiveGallery('cerimonia')}
            >
              Cerimonia
            </button>
            <button 
              className={`filtro-btn ${activeGallery === 'ricevimento' ? 'active' : ''}`}
              onClick={() => setActiveGallery('ricevimento')}
            >
              Ricevimento
            </button>
            <button 
              className={`filtro-btn ${activeGallery === 'location' ? 'active' : ''}`}
              onClick={() => setActiveGallery('location')}
            >
              Location
            </button>
          </div>
          
          <div className={`galleria-grid ${activeGallery}`}>
            {fotoGalleria[activeGallery].map(foto => (
              <div className="galleria-item" key={foto.id}>
                <img src={foto.src} alt={foto.alt} />
                  <div className="galleria-overlay">
                    <p className="galleria-caption">{foto.alt}</p>
                  </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sezione Contatti */}
      <section id='info' className="contatti-section">
        <div className="container">
          <div className="contatti-content">
            <div className="contatti-info">
              <h2 className="section-title">Pianifichiamo insieme il vostro giorno speciale</h2>
              <p className="section-text">
                Il nostro team di wedding planner è a vostra disposizione per creare un'esperienza personalizzata che rifletta la vostra storia d'amore.
              </p>
              <div className="separator"></div>
              <p className="section-text">
                Saremo lieti di mostrarvi le nostre location e discutere ogni dettaglio per rendere il vostro matrimonio un evento indimenticabile.
              </p>
            </div>
            <div className="contatti-form">
              <h3 className="form-title">Richiedi informazioni</h3>
              
              <div className="contatti-dettagli-box">
                <div className="contatto-item">
                  <h4>Telefono</h4>
                  <p>+39 327 375 2236</p>
                </div>
                <div className="contatto-item">
                  <h4>Email</h4>
                  <p>info@metheresort.it</p>
                </div>
                <div className="contatto-item">
                  <h4>Indirizzo</h4>
                  <p>Via Enrico Galvaligi, 74020 Lizzano (TA)</p>
                </div>
                <div className="contatto-item">
                  <h4>Orari ufficio</h4>
                  <p>Estivo: 08:00-20:00</p>
                  <p>Invernale: 08:00-18:00</p>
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