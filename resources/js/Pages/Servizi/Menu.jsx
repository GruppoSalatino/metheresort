// pages/Ristorante/MenuCompleto.jsx
import React, { useState, useEffect } from 'react';
import { Head } from "@inertiajs/react";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";
import CtaBookingBtn from "../../Components/CtaBookingBtn";
import CookieConsent from '../../Components/CookieConsent';
import './css/Menu.css';

// Import dei file di traduzione
import itServizi from "../../../i18n/it/servizi.json";
import enServizi from "../../../i18n/en/servizi.json";
import frServizi from "../../../i18n/fr/servizi.json";
import deServizi from "../../../i18n/de/servizi.json";

const translationsMap = { it: itServizi, en: enServizi, fr: frServizi, de: deServizi };

const MenuCompleto = () => {
  const [translations, setTranslations] = useState(translationsMap.it);
  const [currentLocale, setCurrentLocale] = useState("it");

  useEffect(() => {
    const handleLangChange = (e) => {
      const locale = e.detail?.locale;
      if (locale) {
        setTranslations(translationsMap[locale] || translationsMap.it);
        setCurrentLocale(locale);
      }
    };
    window.addEventListener("languageChanged", handleLangChange);
    return () => window.removeEventListener("languageChanged", handleLangChange);
  }, []);

  const menuSections = [
    {
      id: 'antipasti',
      title: translations.antipasti || "Antipasti",
      items: [
        { name: "Crudo di Scampi", price: "€28", description: "Scampi crudi con olio extravergine, lime e pepe rosa" },
        { name: "Bruschetta al Tartufo", price: "€24", description: "Pane tostato con tartufo nero e burro alle erbe" },
        { name: "Carpaccio di Manzo", price: "€26", description: "Manzo fassona con scaglie di parmigiano e rucola" },
        { name: "Burrata Pugliese", price: "€22", description: "Con pomodorini confit e basilico fresco" },
        { name: "Tartare di Salmone", price: "€25", description: "Con avocado e salsa al wasabi" }
      ]
    },
    {
      id: 'primi',
      title: translations.primi_piatti || "Primi Piatti",
      items: [
        { name: "Ravioli di Ricotta e Spinaci", price: "€24", description: "Con burro e salvia, scaglie di parmigiano" },
        { name: "Risotto ai Funghi Porcini", price: "€26", description: "Risotto cremoso con porcini freschi e tartufo" },
        { name: "Spaghetti alle Vongole", price: "€25", description: "Spaghetti con vongole veraci, aglio e prezzemolo" },
        { name: "Gnocchi al Gorgonzola", price: "€23", description: "Gnocchi fatti in casa con gorgonzola dolce" },
        { name: "Lasagna alla Bolognese", price: "€27", description: "Lasagna tradizionale con ragù di manzo" }
      ]
    },
    {
      id: 'secondi',
      title: translations.secondi_piatti || "Secondi Piatti",
      items: [
        { name: "Filetto di Manzo", price: "€38", description: "Con riduzione di Barolo e purè di patate" },
        { name: "Orata al Forno", price: "€32", description: "Con verdure di stagione e olive taggiasche" },
        { name: "Fassona al Tartufo", price: "€42", description: "Tagliata di fassona con tartufo nero estivo" },
        { name: "Cotoletta alla Milanese", price: "€34", description: "Con insalata russa e limone" },
        { name: "Branzino in Crosta di Sale", price: "€36", description: "Servito con verdure grigliate" }
      ]
    },
    {
      id: 'dolci',
      title: translations.dessert || "Dessert",
      items: [
        { name: "Tiramisù", price: "€12", description: "Classico tiramisù della casa" },
        { name: "Panna Cotta ai Frutti di Bosco", price: "€10", description: "Con salsa ai frutti di bosco freschi" },
        { name: "Torta della Nonna", price: "€11", description: "Con crema pasticcera e pinoli" },
        { name: "Sorbetto al Limone", price: "€8", description: "Sorbetto fresco fatto in casa" },
        { name: "Selezione di Formaggi", price: "€16", description: "Con confetture e miele di castagno" }
      ]
    }
  ];

  return (
    <div className="menu-completo-page">
      <Head title={`${translations.menu_completo || "Menu"} - Methe Resort`} />
      <Navbar />
      <ModalBooking />
      <CtaBookingBtn />
      <CookieConsent />
      
      {/* Hero Section */}
      <section className="menu-hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">{translations.menu_completo || "Menu Completo"}</h1>
            <p className="hero-subtitle">
              {translations.menu_hero_subtitle || "Scopri la nostra proposta culinaria, un viaggio tra tradizione e innovazione"}
            </p>
          </div>
        </div>
      </section>

      {/* Menu Content */}
      <section className="menu-content py-5">
        <div className="container">
          <div className="menu-header text-center mb-5">
            <div className="restaurant-logo mb-4">
              <h2 className="restaurant-name">Methe Resort</h2>
              <p className="restaurant-tagline">Ristorante & Bar</p>
            </div>
            <div className="menu-info">
              <p className="menu-season">
                {translations.menu_stagione || "Menu Stagionale - Autunno/Inverno 2024"}
              </p>
              <p className="menu-notice">
                {translations.menu_note || "* I prezzi sono espressi in Euro. Consigliata la prenotazione."}
              </p>
            </div>
          </div>

          {/* Menu Sections */}
          <div className="menu-sections">
            {menuSections.map((section) => (
              <div key={section.id} className="menu-section mb-5" id={section.id}>
                <h2 className="section-title text-center mb-4">
                  <span className="title-decoration"></span>
                  {section.title}
                  <span className="title-decoration"></span>
                </h2>
                
                <div className="row">
                  {section.items.map((item, index) => (
                    <div key={index} className="col-lg-6 mb-4">
                      <div className="menu-item-card">
                        <div className="menu-item-header">
                          <h3 className="item-name">{item.name}</h3>
                          <span className="item-price">{item.price}</span>
                        </div>
                        <p className="item-description">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Menu Footer */}
          <div className="menu-footer text-center mt-5 pt-5 border-top">
            <div className="contact-info">
              <h4 className="footer-title mb-3">{translations.contatti || "Contatti"}</h4>
              <p className="contact-details">
                <i className="bi bi-geo-alt me-2"></i>
                Via Roma, 123 - 00100 Roma
              </p>
              <p className="contact-details">
                <i className="bi bi-telephone me-2"></i>
                +39 06 1234567
              </p>
              <p className="contact-details">
                <i className="bi bi-envelope me-2"></i>
                info@metheresort.com
              </p>
              <p className="contact-details">
                <i className="bi bi-clock me-2"></i>
                {translations.orari || "Aperto tutti i giorni: 12:00 - 15:00 | 19:00 - 23:00"}
              </p>
            </div>
            
            <div className="social-links mt-4">
              <a href="#" className="social-link me-3">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="social-link me-3">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="social-link">
                <i className="bi bi-tripadvisor"></i>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MenuCompleto;