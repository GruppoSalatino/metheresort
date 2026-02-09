import React, { useState, useEffect } from 'react';
import { Head } from "@inertiajs/react";
import Navbar from "../../Components/Navbar";
import ModalBooking from "../../Components/ModalBooking";
import Footer from "../../Components/Footer";
import CtaBookingBtn from "../../Components/CtaBookingBtn";
import CookieConsent from '../../Components/CookieConsent';
import './css/Matrimoni.css'

// Import dei file di traduzione
import itMatrimoni from "../../../i18n/it/matrimoni.json";
import enMatrimoni from "../../../i18n/en/matrimoni.json";
import frMatrimoni from "../../../i18n/fr/matrimoni.json";
import deMatrimoni from "../../../i18n/de/matrimoni.json";

const translationsMap = { it: itMatrimoni, en: enMatrimoni, fr: frMatrimoni, de: deMatrimoni };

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
      { id: 1, src: '/images/matrimonio/cerimonia1.avif', alt: translations.galleria.cerimonia.foto1.alt },
      { id: 2, src: '/images/matrimonio/cerimonia2.avif', alt: translations.galleria.cerimonia.foto2.alt },
      { id: 3, src: '/images/matrimonio/cerimonia3.avif', alt: translations.galleria.cerimonia.foto3.alt },
    ],
    ricevimento: [
      { id: 4, src: '/images/matrimonio/ricevimento1.avif', alt: translations.galleria.ricevimento.foto1.alt },
      { id: 5, src: '/images/matrimonio/matrimonio_hero.avif', alt: translations.galleria.ricevimento.foto2.alt },
      { id: 6, src: '/images/matrimonio/matrimonio1.avif', alt: translations.galleria.ricevimento.foto3.alt },
    ],
    location: [
      { id: 7, src: '/images/matrimonio/location.avif', alt: translations.galleria.location.foto1.alt },
      { id: 8, src: '/images/matrimonio/location2.jpeg', alt: translations.galleria.location.foto2.alt },
      { id: 9, src: '/images/matrimonio/location3.jpeg', alt: translations.galleria.location.foto3.alt },
    ]
  };

  /* =========================
    SEO CONFIG – MATRIMONI
  ========================= */
  const baseUrl = "https://metheresort.it";
  const pageUrl = `${baseUrl}/matrimoni`;
  const ogImage = `${baseUrl}/images/matrimonio/matrimonio_hero.avif`; // immagine hero matrimonio

  const seoByLocale = {
    it: {
      title: "Matrimoni | Methe Resort",
      description: "Scopri come organizzare il tuo matrimonio al Methe Resort: location, cerimonia, ricevimento e servizi personalizzati."
    },
    en: {
      title: "Weddings | Methe Resort",
      description: "Discover how to plan your wedding at Methe Resort: venue, ceremony, reception, and personalized services."
    },
    fr: {
      title: "Mariages | Methe Resort",
      description: "Découvrez comment organiser votre mariage au Methe Resort : lieu, cérémonie, réception et services personnalisés."
    },
    de: {
      title: "Hochzeiten | Methe Resort",
      description: "Erfahren Sie, wie Sie Ihre Hochzeit im Methe Resort planen: Location, Zeremonie, Empfang und personalisierte Dienstleistungen."
    }
  };

  const seo = seoByLocale[currentLocale] || seoByLocale.it;


  return (
    <div className="matrimoni-container">
      <Head>
        <title>{seo.title}</title>

        {/* Meta SEO */}
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={pageUrl} />

        {/* Open Graph */}
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:site_name" content="Methe Resort" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <meta name="twitter:image" content={ogImage} />

        {/* Hreflang per indicizzazione internazionale */}
        <link rel="alternate" hrefLang="it" href={`${pageUrl}?lang=it`} />
        <link rel="alternate" hrefLang="en" href={`${pageUrl}?lang=en`} />
        <link rel="alternate" hrefLang="fr" href={`${pageUrl}?lang=fr`} />
        <link rel="alternate" hrefLang="de" href={`${pageUrl}?lang=de`} />
        <link rel="alternate" hrefLang="x-default" href={pageUrl} />

        {/* Schema.org Organization + Contatti */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Methe Resort",
            "url": baseUrl,
            "logo": `${baseUrl}/images/logo/logo.png`,
            "sameAs": [
              "https://www.facebook.com/metheresort",
              "https://www.instagram.com/metheresort"
            ],
            "contactPoint": [
              {
                "@type": "ContactPoint",
                "telephone": "+39 327 375 2236",
                "contactType": "customer service",
                "areaServed": "IT",
                "availableLanguage": ["Italian", "English", "French", "German"]
              },
              {
                "@type": "ContactPoint",
                "email": "info@metheresort.com",
                "contactType": "customer service"
              }
            ],
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Via Enrico Galvaligi",
              "addressLocality": "Lizzano",
              "postalCode": "74020",
              "addressCountry": "IT"
            }
          })}
        </script>
      </Head>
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
                  {translations.hero.title}
                </h1>
                <p className="matrimoni-hero-subtitle fs-4 fs-md-3 fs-lg-2 fw-light mb-4 mb-md-5">
                  {translations.hero.subtitle}
                </p>
                <div className="matrimoni-hero-buttons d-flex flex-column flex-sm-row justify-content-center gap-3 gap-md-4">
                  <a href='#info' className="btn btn-light px-4 px-md-5 py-3 py-md-4 fs-5 fs-md-4">
                    {translations.hero.ctaButton}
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
                  alt={translations.introduzione.imageAlt} 
                  className="img-fluid object-fit-cover w-100 h-100"
                />
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="intro-text">
                <h2 className="section-title display-5 display-md-4 display-lg-3 fw-light mb-4 mb-md-5">
                  {translations.introduzione.title}
                </h2>
                <p className="section-text fs-6 fs-md-5 mb-4 mb-md-5">
                  {translations.introduzione.paragraph1}
                </p>
                <p className="section-text fs-6 fs-md-5 mb-4 mb-md-5">
                  {translations.introduzione.paragraph2}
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
                {translations.galleria.title}
              </h2>
              <p className="section-text fs-6 fs-md-5">
                {translations.galleria.subtitle}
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
                  {translations.galleria.filters.cerimonia}
                </button>
                <button 
                  className={`filtro-btn btn ${activeGallery === 'ricevimento' ? 'btn-dark' : 'btn-outline-dark'} px-4 py-2 px-md-5 py-md-3`}
                  onClick={() => setActiveGallery('ricevimento')}
                >
                  {translations.galleria.filters.ricevimento}
                </button>
                <button 
                  className={`filtro-btn btn ${activeGallery === 'location' ? 'btn-dark' : 'btn-outline-dark'} px-4 py-2 px-md-5 py-md-3`}
                  onClick={() => setActiveGallery('location')}
                >
                  {translations.galleria.filters.location}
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
                  {translations.contatti.title}
                </h2>
                <p className="section-text fs-6 fs-md-5 mb-4 mb-md-5">
                  {translations.contatti.paragraph1}
                </p>
                <div className="separator w-25 mb-4 mb-md-5"></div>
                <p className="section-text fs-6 fs-md-5">
                  {translations.contatti.paragraph2}
                </p>
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="contatti-form bg-light p-4 p-md-5">
                <h3 className="form-title display-6 display-md-5 fw-light mb-4 mb-md-5 text-center">
                  {translations.contatti.formTitle}
                </h3>
                
                <div className="contatti-dettagli-box mb-4 mb-md-5 pb-4 border-bottom">
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <div className="contatto-item">
                        <h4 className="h6 fw-bold mb-2">{translations.contatti.contactInfo.telefono.label}</h4>
                        <p className="mb-0 fs-6">{translations.contatti.contactInfo.telefono.value}</p>
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="contatto-item">
                        <h4 className="h6 fw-bold mb-2">{translations.contatti.contactInfo.email.label}</h4>
                        <p className="mb-0 fs-6">{translations.contatti.contactInfo.email.value}</p>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="contatto-item">
                        <h4 className="h6 fw-bold mb-2">{translations.contatti.contactInfo.indirizzo.label}</h4>
                        <p className="mb-0 fs-6">{translations.contatti.contactInfo.indirizzo.value}</p>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="contatto-item">
                        <h4 className="h6 fw-bold mb-2">{translations.contatti.contactInfo.orariUfficio.label}</h4>
                        <p className="mb-0 fs-6">{translations.contatti.contactInfo.orariUfficio.estivo}</p>
                        <p className="mb-0 fs-6">{translations.contatti.contactInfo.orariUfficio.invernale}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="text-center">
                  <a href="tel:+393273752236" className="btn btn-call btn-dark px-5 py-3 fs-5">
                    {translations.contatti.callButton}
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