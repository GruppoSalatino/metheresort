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
  
  // Lightbox state
  const [lightbox, setLightbox] = useState({ 
    open: false, 
    src: "", 
    currentIndex: 0,
    images: [] 
  });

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

  // Tutte le foto del matrimonio
  const weddingImages = [
    // Cerimonia
    { id: 1, src: '/images/matrimonio/cerimonia1.avif', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'cerimonia' },
    { id: 2, src: '/images/matrimonio/cerimonia2.avif', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'cerimonia' },
    { id: 3, src: '/images/matrimonio/cerimonia3.avif', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'cerimonia' },
    
    // DSC_3055 series
    { id: 4, src: '/images/matrimonio/DSC_3055.jpeg', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'ricevimento' },
    { id: 5, src: '/images/matrimonio/DSC_3057.jpeg', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'ricevimento' },
    { id: 6, src: '/images/matrimonio/DSC_3058.jpeg', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'ricevimento' },
    { id: 7, src: '/images/matrimonio/DSC_3069.jpeg', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'ricevimento' },
    { id: 8, src: '/images/matrimonio/DSC_3070.jpeg', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'ricevimento' },
    { id: 9, src: '/images/matrimonio/DSC_3071.jpeg', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'ricevimento' },
    { id: 10, src: '/images/matrimonio/DSC_3072.jpeg', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'ricevimento' },
    { id: 11, src: '/images/matrimonio/DSC_3073.jpeg', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'ricevimento' },
    { id: 12, src: '/images/matrimonio/DSC_3074.jpeg', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'ricevimento' },
    { id: 13, src: '/images/matrimonio/DSC_3075.jpeg', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'ricevimento' },
    { id: 14, src: '/images/matrimonio/DSC_3076.jpeg', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'ricevimento' },
    { id: 15, src: '/images/matrimonio/DSC_3077.jpeg', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'ricevimento' },
    { id: 16, src: '/images/matrimonio/DSC_3078.jpeg', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'ricevimento' },
    { id: 17, src: '/images/matrimonio/DSC_3079.jpeg', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'ricevimento' },
    { id: 18, src: '/images/matrimonio/DSC_3080.jpeg', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'ricevimento' },
    { id: 19, src: '/images/matrimonio/DSC_3081.jpeg', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'ricevimento' },
    { id: 20, src: '/images/matrimonio/DSC_3082.jpeg', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'ricevimento' },
    
    // Location
    { id: 21, src: '/images/matrimonio/location.avif', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'location' },
    { id: 22, src: '/images/matrimonio/location2.jpeg', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'location' },
    { id: 23, src: '/images/matrimonio/location3.jpeg', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'location' },
    
    // Altri
    { id: 24, src: '/images/matrimonio/matrimonio_hero.avif', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'ricevimento' },
    { id: 25, src: '/images/matrimonio/matrimonio1.avif', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'ricevimento' },
    { id: 26, src: '/images/matrimonio/ricevimento1.avif', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'ricevimento' },
    { id: 27, src: '/images/matrimonio/ricevimento2.avif', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'ricevimento' },
    { id: 28, src: '/images/matrimonio/ricevimento3.avif', alt: translations.image_overlay_text || "Clicca per ingrandire", category: 'ricevimento' },
  ];

  // Funzioni Lightbox
  const openLightbox = (src, index) => {
    setLightbox({ 
      open: true, 
      src, 
      currentIndex: index,
      images: weddingImages 
    });
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = (e) => {
    if (e) e.stopPropagation();
    setLightbox({ open: false, src: "", currentIndex: 0, images: [] });
    document.body.style.overflow = "auto";
  };

  const handleLightboxClick = (e) => {
    if (e.target.classList.contains('matrimoni-lightbox') || 
        e.target.classList.contains('lightbox-close')) {
      closeLightbox(e);
    }
  };

  const navigateLightbox = (direction) => {
    if (!lightbox.images.length) return;
    
    let newIndex = lightbox.currentIndex + direction;
    if (newIndex < 0) newIndex = lightbox.images.length - 1;
    if (newIndex >= lightbox.images.length) newIndex = 0;
    
    setLightbox({ 
      ...lightbox,
      src: lightbox.images[newIndex].src, 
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
    weddingImages.forEach(img => {
      const image = new Image();
      image.src = img.src;
    });
  }, []);

  /* =========================
    SEO CONFIG – MATRIMONI
  ========================= */
  const baseUrl = "https://metheresort.it";
  const pageUrl = `${baseUrl}/matrimoni`;
  const ogImage = `${baseUrl}/images/matrimonio/matrimonio_hero.avif`;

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
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:site_name" content="Methe Resort" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <meta name="twitter:image" content={ogImage} />
        <link rel="alternate" hrefLang="it" href={`${pageUrl}?lang=it`} />
        <link rel="alternate" hrefLang="en" href={`${pageUrl}?lang=en`} />
        <link rel="alternate" hrefLang="fr" href={`${pageUrl}?lang=fr`} />
        <link rel="alternate" hrefLang="de" href={`${pageUrl}?lang=de`} />
        <link rel="alternate" hrefLang="x-default" href={pageUrl} />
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
      
      {/* Hero Section */}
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
                  <a href='#galleria' className="btn btn-light px-4 px-md-5 py-3 py-md-4 fs-5 fs-md-4">
                    {translations.hero.ctaButton}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sezione Introduzione */}
      <section className="intro-section py-5 py-md-6 py-lg-7">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-6">
              <div className="intro-image ratio ratio-16x9">
                <img 
                  src="/images/matrimonio/cerimonia1.avif" 
                  alt={translations.introduzione?.imageAlt || "Cerimonia matrimonio"} 
                  className="img-fluid object-fit-cover w-100 h-100"
                />
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="intro-text">
                <h2 className="section-title display-5 display-md-4 display-lg-3 fw-light mb-4 mb-md-5">
                  {translations.introduzione?.title}
                </h2>
                <p className="section-text fs-6 fs-md-5 mb-4 mb-md-5">
                  {translations.introduzione?.paragraph1}
                </p>
                <p className="section-text fs-6 fs-md-5 mb-4 mb-md-5">
                  {translations.introduzione?.paragraph2}
                </p>
                <div className="separator w-25 mx-0"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galleria Completa - Senza Filtri */}
      <section id="galleria" className="galleria-section py-5 py-md-6 py-lg-7 bg-light">
        <div className="container">
          <div className="row justify-content-center mb-5">
            <div className="col-12 col-md-10 col-lg-8 text-center">
              <h2 className="section-title display-5 display-md-4 display-lg-3 fw-light mb-3 mb-md-4">
                {translations.galleria?.title || "La Tua Giornata Perfetta"}
              </h2>
              <p className="section-text fs-6 fs-md-5">
                {translations.galleria?.subtitle || "Tutti i momenti più belli del tuo matrimonio al Methe Resort"}
              </p>
            </div>
          </div>
          
          <div className="row g-3 g-md-4">
            {weddingImages.map((image, index) => (
              <div className="col-12 col-md-6 col-lg-4" key={image.id}>
                <div 
                  className="galleria-item position-relative overflow-hidden"
                  onClick={() => openLightbox(image.src, index)}
                >
                  <img 
                    src={image.src} 
                    alt={image.alt} 
                    className="img-fluid object-fit-cover w-100 h-100"
                    style={{ 
                      height: '300px',
                      objectFit: image.src.includes('location.avif') ? 'contain' : 'cover',
                      backgroundColor: image.src.includes('location.avif') ? '#f8f8f8' : 'transparent',
                      padding: image.src.includes('location.avif') ? '10px' : '0'
                    }}
                  />
                  <div className="galleria-overlay position-absolute bottom-0 start-0 end-0 bg-dark bg-opacity-75 p-3 translate-y-100 transition-all">
                    <p className="galleria-caption text-white mb-0 text-center small">{image.alt}</p>
                  </div>
                  <div className="galleria-zoom-icon">
                    <i className="bi bi-zoom-in"></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox.open && (
        <div 
          className="matrimoni-lightbox" 
          onClick={handleLightboxClick}
        >
          <button className="matrimoni-lightbox-close" onClick={closeLightbox}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          
          <div className="matrimoni-lightbox-content">
            <img 
              src={lightbox.src} 
              alt="Galleria Matrimonio"
              className="matrimoni-lightbox-image"
            />
          </div>
          
          <div className="matrimoni-lightbox-navigation">
            <button 
              className="matrimoni-lightbox-btn matrimoni-lightbox-prev"
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox(-1);
              }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            
            <div className="matrimoni-lightbox-counter">
              {lightbox.currentIndex + 1} / {lightbox.images.length}
            </div>
            
            <button 
              className="matrimoni-lightbox-btn matrimoni-lightbox-next"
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

      {/* Sezione Contatti */}
      <section id='info' className="contatti-section py-5 py-md-6 py-lg-7">
        <div className="container">
          <div className="row g-5 g-lg-6">
            <div className="col-12 col-lg-6">
              <div className="contatti-info">
                <h2 className="section-title display-5 display-md-4 display-lg-3 fw-light mb-4 mb-md-5">
                  {translations.contatti?.title}
                </h2>
                <p className="section-text fs-6 fs-md-5 mb-4 mb-md-5">
                  {translations.contatti?.paragraph1}
                </p>
                <div className="separator w-25 mb-4 mb-md-5"></div>
                <p className="section-text fs-6 fs-md-5">
                  {translations.contatti?.paragraph2}
                </p>
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="contatti-form bg-light p-4 p-md-5">
                <h3 className="form-title display-6 display-md-5 fw-light mb-4 mb-md-5 text-center">
                  {translations.contatti?.formTitle}
                </h3>
                
                <div className="contatti-dettagli-box mb-4 mb-md-5 pb-4 border-bottom">
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <div className="contatto-item">
                        <h4 className="h6 fw-bold mb-2">{translations.contatti?.contactInfo?.telefono?.label}</h4>
                        <p className="mb-0 fs-6">{translations.contatti?.contactInfo?.telefono?.value}</p>
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="contatto-item">
                        <h4 className="h6 fw-bold mb-2">{translations.contatti?.contactInfo?.email?.label}</h4>
                        <p className="mb-0 fs-6">{translations.contatti?.contactInfo?.email?.value}</p>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="contatto-item">
                        <h4 className="h6 fw-bold mb-2">{translations.contatti?.contactInfo?.indirizzo?.label}</h4>
                        <p className="mb-0 fs-6">{translations.contatti?.contactInfo?.indirizzo?.value}</p>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="contatto-item">
                        <h4 className="h6 fw-bold mb-2">{translations.contatti?.contactInfo?.orariUfficio?.label}</h4>
                        <p className="mb-0 fs-6">{translations.contatti?.contactInfo?.orariUfficio?.estivo}</p>
                        <p className="mb-0 fs-6">{translations.contatti?.contactInfo?.orariUfficio?.invernale}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="text-center">
                  <a href="tel:+393273752236" className="btn btn-call btn-dark px-5 py-3 fs-5">
                    {translations.contatti?.callButton}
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