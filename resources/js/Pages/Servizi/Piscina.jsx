import React, { useState, useEffect } from 'react';
import Navbar from "../../Components/Navbar";
import ModalBooking from "../../Components/ModalBooking";
import { Head } from "@inertiajs/react";
import Footer from "../../Components/Footer";
import CtaBookingBtn from "../../Components/CtaBookingBtn";
import CookieConsent from '../../Components/CookieConsent';
import './css/PiscinaPage.css';

// Import dei file di traduzione
import itPiscina from "../../../i18n/it/piscina.json";
import enPiscina from "../../../i18n/en/piscina.json";
import frPiscina from "../../../i18n/fr/piscina.json";
import dePiscina from "../../../i18n/de/piscina.json";

const translationsMap = { it: itPiscina, en: enPiscina, fr: frPiscina, de: dePiscina };

const PiscinaPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeService, setActiveService] = useState(null);
  const [activeFilter, setActiveFilter] = useState('tutti');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [translations, setTranslations] = useState(translationsMap.it);
  const [currentLocale, setCurrentLocale] = useState("it");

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

  // Immagini Unsplash per la galleria
  const galleriaImmagini = [
    {
      id: 1,
      url: "/images/home/home-1-thb.jpg",
      alt: translations.gallery.images.image1.alt,
      categoria: "infinity"
    },
    {
      id: 2,
      url: "/images/piscina/DSC_8300.jpg",
      alt: translations.gallery.images.image2.alt,
      categoria: "sundeck"
    },
    {
      id: 3,
      url: "/images/piscina/DSC_7995.jpg",
      alt: translations.gallery.images.image3.alt,
      categoria: "notte"
    },
    {
      id: 4,
      url: "/images/piscina/DSC_9620.jpg",
      alt: translations.gallery.images.image4.alt,
      categoria: "relax"
    },
    {
      id: 5,
      url: "/images/piscina/DSC_8230.jpg",
      categoria: "relax"
    },
    {
      id: 6,
      url: "/images/piscina/DSC_9621.jpeg",
      alt: translations.gallery.images.image5.alt,
      categoria: "infinity"
    }
  ];

  // Filtri per la galleria
  const filtriGalleria = [
    { id: 'tutti', label: translations.gallery.filters.all },
    { id: 'infinity', label: translations.gallery.filters.infinity },
    { id: 'sundeck', label: translations.gallery.filters.sundeck },
    { id: 'notte', label: translations.gallery.filters.night },
    { id: 'relax', label: translations.gallery.filters.relax }
  ];

  // Dati per i servizi
  const serviziPiscina = [
    {
      id: 1,
      titolo: translations.services.service1.title,
      descrizione: translations.services.service1.description,
      icona: "bi bi-water",
      caratteristiche: translations.services.service1.features
    },
    {
      id: 2,
      titolo: translations.services.service2.title,
      descrizione: translations.services.service2.description,
      icona: "bi bi-sun-fill",
      caratteristiche: translations.services.service2.features
    },
  ];

  // Dati per gli orari
  const orariPiscina = [
    { 
      giorno: translations.schedule.days.weekdays, 
      orario: "10:30 - 17:30", 
      note: translations.schedule.notes.freeAccess 
    }
  ];

  // Filtra immagini in base alla categoria selezionata
  const immaginiFiltrate = activeFilter === 'tutti' 
    ? galleriaImmagini 
    : galleriaImmagini.filter(img => img.categoria === activeFilter);

  // SCROLL AUTOMATICO ALL'INIZIO
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.style.overflow = 'auto';
    document.body.classList.remove('modal-open');
  }, []);

  const apriDettaglioServizio = (servizio) => {
    setActiveService(servizio);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');
  };

  const chiudiModal = () => {
    setIsModalOpen(false);
    setActiveService(null);
    document.body.style.overflow = 'auto';
    document.body.classList.remove('modal-open');
  };

  const apriImmagineGrande = (index) => {
    setCurrentImageIndex(index);
    // Qui potresti aprire un modal per l'immagine ingrandita
    console.log(`Apri immagine ${index}: ${immaginiFiltrate[index].alt}`);
  };

  /* =========================
    SEO CONFIG – MENU COMPLETO
  ========================= */
  const baseUrl = "https://metheresort.it";
  const pageUrl = `${baseUrl}/ristorante/menu-completo`;
  const ogImage = `${baseUrl}/images/matrimonio/matrimonio_hero.avif`; // puoi sostituire con un'immagine del menu

  const seoByLocale = {
    it: {
      title: "Menu Completo | Methe Resort",
      description: "Scopri il menu completo del Methe Resort: antipasti, primi, secondi e dolci tra tradizione e innovazione."
    },
    en: {
      title: "Full Menu | Methe Resort",
      description: "Discover the full menu of Methe Resort: starters, first courses, main courses, and desserts blending tradition and innovation."
    },
    fr: {
      title: "Menu Complet | Methe Resort",
      description: "Découvrez le menu complet du Methe Resort : entrées, plats et desserts entre tradition et innovation."
    },
    de: {
      title: "Vollständiges Menü | Methe Resort",
      description: "Entdecken Sie das vollständige Menü des Methe Resort: Vorspeisen, Hauptgerichte und Desserts zwischen Tradition und Innovation."
    }
  };

  const seo = seoByLocale[currentLocale] || seoByLocale.it;


  return (
    <div className="piscina-page">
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

        {/* Hreflang */}
        <link rel="alternate" hrefLang="it" href={`${pageUrl}?lang=it`} />
        <link rel="alternate" hrefLang="en" href={`${pageUrl}?lang=en`} />
        <link rel="alternate" hrefLang="fr" href={`${pageUrl}?lang=fr`} />
        <link rel="alternate" hrefLang="de" href={`${pageUrl}?lang=de`} />
        <link rel="alternate" hrefLang="x-default" href={pageUrl} />

        {/* Schema.org Organization + Contatti */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Restaurant",
            "name": "Methe Resort",
            "url": baseUrl,
            "logo": `${baseUrl}/images/logo/logo.png`,
            "sameAs": [
              "https://www.facebook.com/metheresort",
              "https://www.instagram.com/metheresort"
            ],
            "servesCuisine": ["Italian", "Mediterranean"],
            "contactPoint": [
              {
                "@type": "ContactPoint",
                "telephone": "+39 327 375 2236",
                "contactType": "customer service",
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

      {/* Hero Section - Fullscreen */}
      <section className="piscina-hero position-relative overflow-hidden">
        <div className="piscina-hero-background position-absolute top-0 start-0 w-100 h-100">
          <div 
            className="piscina-hero-image position-absolute top-0 start-0 w-100 h-100"
            style={{ 
              backgroundImage: `linear-gradient(rgba(48, 76, 103, 0.85), rgba(48, 76, 103, 0.7)), url('/images/piscina/DSC_7995.JPG')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          />
          <div className="piscina-hero-gradient position-absolute bottom-0 start-0 w-100"></div>
        </div>
        
        <div className="piscina-hero-content position-relative container d-flex align-items-center min-vh-100">
          <div className="row w-100">
            <div className="col-lg-8 col-xl-6">
              <div className="piscina-hero-badge d-inline-block mb-4">
                <span className="badge-text">{translations.hero.badge}</span>
              </div>
              <h1 className="piscina-hero-title display-1 fw-light mb-4">
                {translations.hero.title}
              </h1>
              <p className="piscina-hero-subtitle fs-5 mb-5">
                {translations.hero.subtitle}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sezione Servizi */}
      <section className="piscina-servizi py-6">
        <div className="container">
          <div className="servizi-header text-center mb-6">
            <div className="section-label mb-3">
              <span className="label-text">{translations.servicesSection.label}</span>
            </div>
            <h2 className="section-title display-4 fw-light mb-3">
              {translations.servicesSection.title}
            </h2>
            <p className="section-subtitle fs-5">
              {translations.servicesSection.subtitle}
            </p>
          </div>

          <div className="row g-4">
            {serviziPiscina.map((servizio) => (
              <div className="col-md-6 col-lg-6" key={servizio.id}>
                <div 
                  className="servizio-card h-100 d-flex flex-column p-4"
                  onClick={() => apriDettaglioServizio(servizio)}
                >
                  <div className="servizio-icon mb-4">
                    <i className={servizio.icona + " fs-1"}></i>
                  </div>
                  <h3 className="servizio-title fs-4 mb-3">{servizio.titolo}</h3>
                  <p className="servizio-descrizione flex-grow-1 mb-4">{servizio.descrizione}</p>
                  <div className="servizio-link mt-auto">
                    <span className="d-inline-flex align-items-center">
                      {translations.servicesSection.learnMore}
                      <i className="bi bi-arrow-right ms-2"></i>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sezione Galleria con Filtri - MODIFICATA PER CENTRARE LE IMMAGINI */}
      <section className="piscina-galleria py-6">
        <div className="container">
          <div className="galleria-header text-center mb-5">
            <h2 className="section-title display-4 fw-light mb-3">{translations.gallery.title}</h2>
            <p className="section-subtitle fs-5 mb-4">
              {translations.gallery.subtitle}
            </p>
            
            {/* Filtri Galleria */}
            <div className="filtri-galleria d-flex flex-wrap justify-content-center gap-3 mb-5">
              {filtriGalleria.map((filtro) => (
                <button
                  key={filtro.id}
                  className={`filter-button ${activeFilter === filtro.id ? 'active' : ''}`}
                  onClick={() => setActiveFilter(filtro.id)}
                >
                  {filtro.label}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Galleria Centrata */}
          <div className="galleria-grid">
            {immaginiFiltrate.length > 0 ? (
              <div className="row justify-content-center">
                {immaginiFiltrate.map((immagine, index) => (
                  <div 
                    className="col-12 col-sm-6 col-md-4 col-lg-4 col-xl-4 d-flex justify-content-center mb-4" 
                    key={immagine.id}
                  >
                    <div 
                      className="galleria-item position-relative overflow-hidden"
                      style={{ 
                        backgroundImage: `url(${immagine.url})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        width: '500px',
                      }}
                      onClick={() => apriImmagineGrande(index)}
                    >
                      <div className="galleria-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-end">
                        <div className="galleria-overlay-content w-100 p-3">
                          <h4 className="text-white mb-0 small">{immagine.alt || 'Immagine piscina'}</h4>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-5">
                <i className="bi bi-image text-muted fs-1 mb-3"></i>
                <p className="text-muted">Nessuna immagine disponibile per questa categoria</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Sezione Orari e Regole */}
      <section className="piscina-info py-6 bg-light">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-6">
              <div className="info-card">
                <div className="info-card-header d-flex align-items-center mb-4">
                  <i className="bi bi-clock-history fs-3 me-3"></i>
                  <h3 className="mb-0">{translations.schedule.title}</h3>
                </div>
                <div className="info-card-body">
                  <div className="orari-grid">
                    {orariPiscina.map((orario, index) => (
                      <div key={index} className="orario-item d-flex justify-content-between align-items-center py-3">
                        <div>
                          <span className="orario-giorno d-block fw-medium">{orario.giorno}</span>
                          <small className="text-muted">{orario.note}</small>
                        </div>
                        <span className="orario-ora fs-5 fw-medium">{orario.orario}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-3 border-top">
                    <p className="text-muted mb-0 mt-3">
                      <i className="bi bi-info-circle me-2"></i>
                      {translations.schedule.accessInfo}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="info-card h-100">
                <div className="info-card-header d-flex align-items-center mb-4">
                  <i className="bi bi-shield-check fs-3 me-3"></i>
                  <h3 className="mb-0">{translations.rules.title}</h3>
                </div>
                <div className="info-card-body">
                  <ul className="regole-list list-unstyled m-0">
                    {translations.rules.items.map((regola, index) => (
                      <li key={index} className="regola-item d-flex align-items-start py-2">
                        <i className="bi bi-check-circle-fill text-success me-3 mt-1"></i>
                        <span>{regola}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 pt-3 border-top">
                    <p className="text-muted mb-0">
                      <i className="bi bi-exclamation-triangle me-2"></i>
                      {translations.rules.safetyInfo}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal Dettaglio Servizio */}
      {isModalOpen && activeService && (
        <div className="servizio-modal d-flex align-items-center justify-content-center">
          <div 
            className="modal-backdrop position-fixed top-0 start-0 w-100 h-100"
            onClick={chiudiModal}
          />
          
          <div 
            className="modal-content position-relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              className="modal-close btn btn-link p-0 border-0" 
              onClick={chiudiModal}
              aria-label="Chiudi"
            >
              <i className="bi bi-x-lg"></i>
            </button>
            
            <div className="modal-header border-bottom pb-3 mb-3">
              <div className="modal-icon mb-2">
                <i className={activeService.icona} />
              </div>
              <h2 className="modal-title h3 fw-normal mb-0">{activeService.titolo}</h2>
            </div>

            <div className="modal-body">
              <p className="modal-description mb-4">{activeService.descrizione}</p>
              
              <div className="modal-caratteristiche mb-4">
                <h4 className="h5 mb-3">{translations.modal.featuresTitle}</h4>
                <div className="row row-cols-1 row-cols-md-2 g-2">
                  {activeService.caratteristiche.map((caratteristica, index) => (
                    <div key={index} className="col">
                      <div className="caratteristica-item">
                        <i className="bi bi-check-lg text-success" />
                        <span>{caratteristica}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="modal-benefici">
                <h4 className="h5 mb-3">{translations.modal.benefitsTitle}</h4>
                <div className="row row-cols-1 row-cols-md-2 g-3">
                  <div className="col">
                    <div className="d-flex">
                      <i className="bi bi-check-circle-fill text-success mt-1 me-2" />
                      <div>
                        <h6 className="fw-medium mb-1">
                          {translations.modal.benefits.comfort.title}
                        </h6>
                        <p className="text-muted small mb-0">
                          {translations.modal.benefits.comfort.description}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="col">
                    <div className="d-flex">
                      <i className="bi bi-check-circle-fill text-success mt-1 me-2" />
                      <div>
                        <h6 className="fw-medium mb-1">
                          {translations.modal.benefits.design.title}
                        </h6>
                        <p className="text-muted small mb-0">
                          {translations.modal.benefits.design.description}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="col">
                    <div className="d-flex">
                      <i className="bi bi-check-circle-fill text-success mt-1 me-2" />
                      <div>
                        <h6 className="fw-medium mb-1">
                          {translations.modal.benefits.service.title}
                        </h6>
                        <p className="text-muted small mb-0">
                          {translations.modal.benefits.service.description}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="col">
                    <div className="d-flex">
                      <i className="bi bi-check-circle-fill text-success mt-1 me-2" />
                      <div>
                        <h6 className="fw-medium mb-1">
                          {translations.modal.benefits.safety.title}
                        </h6>
                        <p className="text-muted small mb-0">
                          {translations.modal.benefits.safety.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer border-top pt-3 mt-3">
              <div className="d-flex align-items-center">
                <i className="bi bi-info-circle text-muted me-2" />
                <p className="text-muted small mb-0">
                  {translations.modal.includedInfo}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default PiscinaPage;