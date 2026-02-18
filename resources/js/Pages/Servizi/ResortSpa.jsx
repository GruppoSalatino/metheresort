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
  
  // Lightbox state - UNICO STATO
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

  // Dati per la galleria principale
  const galleryImages = [
    {
      src: "/images/spa/DSC_4793.jpg",
      alt: "hot_tub",
      title: "Hot Tub",
    },
    {
      src: "/images/spa/DSC_4734.jpg",
      alt: "treatment_room",
      title: "Treatment Area",
    },
    {
      src: "/images/spa/DSC_8166.jpg",
      alt: "welness_area",
      title: "Wellness Area",
    }
  ];

  // Dati per la galleria immagini SPA
  const spaGalleryImages = [
    {
      src: "/images/spa/spa-ambient_1.jpeg",
      alt: "sauna",
      title: translations.spa_gallery_captions?.sauna || "Sauna",
      description: translations.spa_gallery_descriptions?.sauna || "Calore rigenerante per purificare corpo e mente"
    },
    {
      src: "/images/spa/spa-ambient_2.jpeg",
      alt: "spa_pool",
      title: translations.spa_gallery_captions?.pool || "Vasca Idromassaggio",
      description: translations.spa_gallery_descriptions?.pool || "Massaggio terapeutico con getti d'acqua a diverse intensità"
    },
    {
      src: "/images/spa/spa-ambient_3.jpeg",
      alt: "treatment_room",
      title: translations.spa_gallery_captions?.treatment_room || "Sala Massaggi",
      description: translations.spa_gallery_descriptions?.treatment_room || "Ambienti privati per trattamenti personalizzati"
    },
    {
      src: "/images/spa/spa-ambient_4.jpeg",
      alt: "towels",
      title: translations.spa_gallery_captions?.towels || "Asciugamani Profumati",
      description: translations.spa_gallery_descriptions?.towels || "Soffici asciugamani riscaldati con essenze naturali"
    },
    {
      src: "/images/spa/spa-ambient_5.jpeg",
      alt: "spa_overview",
      title: translations.spa_gallery_captions?.spa_overview || "Panorama della Spa",
      description: translations.spa_gallery_descriptions?.spa_overview || "Ambiente armonioso dedicato al completo benessere"
    },
    {
      src: "/images/spa/tisaneria.jpeg",
      alt: "tea_corner",
      title: translations.spa_gallery_captions?.tea_corner || "Angolo del Tè",
      description: translations.spa_gallery_descriptions?.tea_corner || "Selezione di infusi e tisane biologiche"
    },
    {
      src: "/images/spa/tavolino.jpeg",
      alt: "tea_table",
      title: translations.spa_gallery_captions?.tea_table || "Tavolino Relax",
      description: translations.spa_gallery_descriptions?.tea_table || "Delizie e bevande per completare l'esperienza di benessere"
    }
  ];

  // Raccogli tutte le immagini per il lightbox (solo spaGalleryImages)
  const getAllImages = () => {
    return spaGalleryImages;
  };

  // Funzioni Lightbox - UNIFICATE
  const openLightbox = (index) => {
    const allImages = getAllImages();
    setLightbox({ 
      open: true, 
      src: allImages[index].src, 
      currentIndex: index,
      images: allImages 
    });
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = (e) => {
    if (e) e.stopPropagation();
    setLightbox({ open: false, src: "", currentIndex: 0, images: [] });
    document.body.style.overflow = "auto";
  };

  const handleLightboxClick = (e) => {
    if (e.target.classList.contains('spa-lightbox') || 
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

  // Gestore per la tastiera
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightbox.open) return;
      
      switch(e.key) {
        case 'Escape':
          closeLightbox();
          break;
        case 'ArrowRight':
          navigateLightbox(1);
          break;
        case 'ArrowLeft':
          navigateLightbox(-1);
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox.open]);

  // Pre-carica immagini
  useEffect(() => {
    const allImages = getAllImages();
    allImages.forEach(img => {
      const image = new Image();
      image.src = img.src;
    });
  }, []);

  /* =========================
    SEO CONFIG – RESORT SPA PAGE
  ========================= */
  const baseUrl = "https://www.metheresort.it";
  const pageUrl = `${baseUrl}/resort-spa`;
  const ogImage = `${baseUrl}/images/spa/DSC_4793.jpg`;

  const seoByLocale = {
    it: {
      title: "Spa & Benessere | Methe Resort",
      description: "Scopri l'area Spa del Methe Resort: trattamenti esclusivi, piscine, saune e ambienti dedicati al tuo completo benessere."
    },
    en: {
      title: "Spa & Wellness | Methe Resort",
      description: "Discover the Spa area at Methe Resort: exclusive treatments, pools, saunas, and spaces dedicated to your complete wellness."
    },
    fr: {
      title: "Spa & Bien-être | Methe Resort",
      description: "Découvrez l'espace Spa du Methe Resort : soins exclusifs, piscines, saunas et environnements dédiés à votre bien-être complet."
    },
    de: {
      title: "Spa & Wellness | Methe Resort",
      description: "Entdecken Sie den Spa-Bereich im Methe Resort: exklusive Behandlungen, Pools, Saunen und Bereiche für Ihr komplettes Wohlbefinden."
    }
  };

  const seo = seoByLocale[currentLocale] || seoByLocale.it;

  return (
    <div className="spa-resort-page">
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
            "@type": "HealthAndBeautyBusiness",
            "name": "Spa & Benessere Methe Resort",
            "description": seo.description,
            "url": pageUrl,
            "image": [ogImage],
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Via Enrico Galvaligi",
              "addressLocality": "Lizzano",
              "postalCode": "74020",
              "addressCountry": "IT"
            },
            "containedInPlace": {
              "@type": "Resort",
              "name": "Methe Resort",
              "url": baseUrl
            },
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+39 327 375 2236",
              "contactType": "customer service",
              "availableLanguage": ["Italian", "English", "French", "German"]
            }
          })}
        </script>
      </Head>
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
                  src="/images/spa/DSC_4702.jpg" 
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
                          index === 0 ? 'bi-cloud-sun' : 
                          index === 1 ? 'bi-leaf-fill' : 'bi-droplet-half'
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

      {/* Galleria Immagini Spa - CON LIGHTBOX NAVIGABILE */}
      <section className="spa-image-gallery py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="spa-section-title">
              {translations.spa_image_gallery_title || "La Nostra Spa in Immagini"}
            </h2>
            <div className="spa-lines mx-auto">
              <span></span>
              <span></span>
            </div>
            <p className="spa-section-subtitle">
              {translations.spa_image_gallery_subtitle || "Un viaggio visivo attraverso i nostri ambienti di benessere"}
            </p>
          </div>

          {/* Griglia delle immagini */}
          <div className="spa-gallery-grid">
            {/* Riga 1: 2 immagini grandi */}
            <div className="row mb-4">
              <div className="col-md-6">
                <div className="spa-gallery-item spa-large" onClick={() => openLightbox(0)}>
                  <div className="spa-gallery-item-inner">
                    <img 
                      src="/images/spa/spa-ambient_1.jpeg" 
                      alt={translations.spa_image_alt?.sauna || "Sauna"} 
                      className="img-fluid"
                    />
                    <div className="spa-gallery-overlay">
                      <div className="spa-gallery-content">
                        <i className="bi bi-zoom-in"></i>
                        <h4>{translations.spa_gallery_captions?.sauna || "Sauna"}</h4>
                        <p>{translations.spa_gallery_descriptions?.sauna || "Calore rigenerante per purificare corpo e mente"}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="spa-gallery-item spa-large" onClick={() => openLightbox(1)}>
                  <div className="spa-gallery-item-inner">
                    <img 
                      src="/images/spa/spa-ambient_2.jpeg" 
                      alt={translations.spa_image_alt?.spa_pool || "Vasca idromassaggio"} 
                      className="img-fluid"
                    />
                    <div className="spa-gallery-overlay">
                      <div className="spa-gallery-content">
                        <i className="bi bi-zoom-in"></i>
                        <h4>{translations.spa_gallery_captions?.pool || "Vasca Idromassaggio"}</h4>
                        <p>{translations.spa_gallery_descriptions?.pool || "Massaggio terapeutico con getti d'acqua a diverse intensità"}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Riga 2: 3 immagini medie */}
            <div className="row mb-4">
              <div className="col-md-4">
                <div className="spa-gallery-item spa-medium" onClick={() => openLightbox(2)}>
                  <div className="spa-gallery-item-inner">
                    <img 
                      src="/images/spa/spa-ambient_3.jpeg" 
                      alt={translations.spa_image_alt?.treatment_room || "Sala massaggi"} 
                      className="img-fluid"
                    />
                    <div className="spa-gallery-overlay">
                      <div className="spa-gallery-content">
                        <i className="bi bi-zoom-in"></i>
                        <h4>{translations.spa_gallery_captions?.treatment_room || "Sala Massaggi"}</h4>
                        <p>{translations.spa_gallery_descriptions?.treatment_room || "Ambienti privati per trattamenti personalizzati"}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="spa-gallery-item spa-medium" onClick={() => openLightbox(3)}>
                  <div className="spa-gallery-item-inner">
                    <img 
                      src="/images/spa/spa-ambient_4.jpeg" 
                      alt={translations.spa_image_alt?.towels || "Asciugamani profumati"} 
                      className="img-fluid"
                    />
                    <div className="spa-gallery-overlay">
                      <div className="spa-gallery-content">
                        <i className="bi bi-zoom-in"></i>
                        <h4>{translations.spa_gallery_captions?.towels || "Asciugamani Profumati"}</h4>
                        <p>{translations.spa_gallery_descriptions?.towels || "Soffici asciugamani riscaldati con essenze naturali"}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="spa-gallery-item spa-medium" onClick={() => openLightbox(4)}>
                  <div className="spa-gallery-item-inner">
                    <img 
                      src="/images/spa/spa-ambient_5.jpeg" 
                      alt={translations.spa_image_alt?.spa_overview || "Panorama della spa"} 
                      className="img-fluid"
                    />
                    <div className="spa-gallery-overlay">
                      <div className="spa-gallery-content">
                        <i className="bi bi-zoom-in"></i>
                        <h4>{translations.spa_gallery_captions?.spa_overview || "Panorama della Spa"}</h4>
                        <p>{translations.spa_gallery_descriptions?.spa_overview || "Ambiente armonioso dedicato al completo benessere"}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Riga 3: 2 immagini grandi */}
            <div className="row">
              <div className="col-md-6">
                <div className="spa-gallery-item spa-large" onClick={() => openLightbox(5)}>
                  <div className="spa-gallery-item-inner">
                    <img 
                      src="/images/spa/tisaneria.jpeg" 
                      alt={translations.spa_image_alt?.tea_corner || "Angolo del tè"} 
                      className="img-fluid"
                    />
                    <div className="spa-gallery-overlay">
                      <div className="spa-gallery-content">
                        <i className="bi bi-zoom-in"></i>
                        <h4>{translations.spa_gallery_captions?.tea_corner || "Angolo del Tè"}</h4>
                        <p>{translations.spa_gallery_descriptions?.tea_corner || "Selezione di infusi e tisane biologiche"}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="spa-gallery-item spa-large" onClick={() => openLightbox(6)}>
                  <div className="spa-gallery-item-inner">
                    <img 
                      src="/images/spa/tavolino.jpeg" 
                      alt={translations.spa_image_alt?.tea_table || "Tavolino relax"} 
                      className="img-fluid"
                    />
                    <div className="spa-gallery-overlay">
                      <div className="spa-gallery-content">
                        <i className="bi bi-zoom-in"></i>
                        <h4>{translations.spa_gallery_captions?.tea_table || "Tavolino Relax"}</h4>
                        <p>{translations.spa_gallery_descriptions?.tea_table || "Delizie e bevande per completare l'esperienza di benessere"}</p>
                      </div>
                    </div>
                  </div>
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

      {/* Sezione Promo - Solo Immagini */}
      <section className="spa-promo py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="spa-section-title mb-3">
              {translations.spa_promo_title || "Promozioni"}
            </h2>
            <div className="spa-lines mx-auto mb-4">
              <span></span>
              <span></span>
            </div>
            <p className="spa-section-subtitle mb-0">
              {translations.spa_promo_subtitle || "Scopri le nostre offerte speciali"}
            </p>
          </div>

          {/* Griglia con Bootstrap - Solo immagini */}
          <div className="row g-3">
            {/* Locandina 1 */}
            <div className="col-xl col-lg-4 col-md-6 mb-5">
              <div className="spa-promo-image-card position-relative overflow-hidden">
                <img 
                  src="/images/spa/locandina1.jpeg" 
                  alt="Promozione 1"
                  className="img-fluid w-100 h-100 object-fit-cover"
                />
              </div>
            </div>

            {/* Locandina 2 */}
            <div className="col-xl col-lg-4 col-md-6 mb-5">
              <div className="spa-promo-image-card position-relative overflow-hidden">
                <img 
                  src="/images/spa/locandina2.jpeg" 
                  alt="Promozione 2"
                  className="img-fluid w-100 h-100 object-fit-cover"
                />
              </div>
            </div>

            {/* Locandina 3 */}
            <div className="col-xl col-lg-4 col-md-6 mb-5">
              <div className="spa-promo-image-card position-relative overflow-hidden">
                <img 
                  src="/images/spa/locandina3.jpeg" 
                  alt="Promozione 3"
                  className="img-fluid w-100 h-100 object-fit-cover"
                />
              </div>
            </div>

            {/* Ultime due locandine – CENTRATE */}
            <div className="row justify-content-center">
              {/* Locandina 4 */}
              <div className="col-lg-4 col-md-5 mb-5">
                <div className="spa-promo-image-card position-relative overflow-hidden">
                  <img 
                    src="/images/spa/locandina4.jpeg" 
                    alt="Promozione 4"
                    className="img-fluid w-100 h-100 object-fit-cover"
                  />
                </div>
              </div>

              {/* Locandina 5 */}
              <div className="col-lg-4 col-md-5 mb-5">
                <div className="spa-promo-image-card position-relative overflow-hidden">
                  <img 
                    src="/images/spa/locandina5.jpeg" 
                    alt="Promozione 5"
                    className="img-fluid w-100 h-100 object-fit-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UNICO LIGHTBOX - Stile Malvasia */}
      {lightbox.open && (
        <div 
          className="spa-lightbox" 
          onClick={handleLightboxClick}
        >
          <button className="spa-lightbox-close" onClick={closeLightbox}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          
          <div className="spa-lightbox-content">
            <img 
              src={lightbox.src} 
              alt={lightbox.images[lightbox.currentIndex]?.alt || "Galleria Spa"}
              className="spa-lightbox-image"
            />
          </div>
          
          {/* Navigazione lightbox */}
          <div className="spa-lightbox-navigation">
            <button 
              className="spa-lightbox-btn spa-lightbox-prev"
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox(-1);
              }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            
            <div className="spa-lightbox-counter">
              {lightbox.currentIndex + 1} / {lightbox.images.length}
            </div>
            
            <button 
              className="spa-lightbox-btn spa-lightbox-next"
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

      <Footer />
    </div>
  );
};

export default ResortSpa;