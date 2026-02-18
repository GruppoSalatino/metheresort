import React, { useState, useEffect, useRef } from 'react';
import Navbar from "../Components/Navbar";
import ModalBooking from "../Components/ModalBooking";
import { Head } from "@inertiajs/react";
import Footer from "../Components/Footer";
import CtaBookingBtn from "../Components/CtaBookingBtn";
import '../Components/css/FAQ.css';

// Import dei file di traduzione
import itContattiFaq from "../../i18n/it/contatti-faq.json"
import enContattiFaq from "../../i18n/en/contatti-faq.json";
import frContattiFaq from "../../i18n/fr/contatti-faq.json";
import deContattiFaq from "../../i18n/de/contatti-faq.json";

const translationsMap = { 
  it: itContattiFaq, 
  en: enContattiFaq, 
  fr: frContattiFaq, 
  de: deContattiFaq
};

const FAQPage = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [translations, setTranslations] = useState(translationsMap.it);
  const [currentLocale, setCurrentLocale] = useState("it");
  const [copySuccess, setCopySuccess] = useState(null);
  const [showPhoneTooltip, setShowPhoneTooltip] = useState(false);
  
  const phoneNumber = "+39 327 375 2236";
  const copyTimeoutRef = useRef(null);
  const tooltipRef = useRef(null);
  const phoneButtonRef = useRef(null);
  /* =========================
    SEO CONFIG – FAQ
  ========================= */
  const baseUrl = "https://www.metheresort.it";
  const pageUrl = `${baseUrl}/faq`;
  const ogImage = `${baseUrl}/images/home/home-1-thb.jpg`; // Puoi cambiare con un'immagine più specifica per FAQ

  const seoByLocale = {
    it: {
      title: "FAQ | Methe Resort",
      description: "Domande frequenti sul Methe Resort: informazioni su check-in, servizi, contatti e struttura per il tuo soggiorno perfetto."
    },
    en: {
      title: "FAQ | Methe Resort",
      description: "Frequently asked questions at Methe Resort: information about check-in, services, contacts and accommodation for your perfect stay."
    },
    fr: {
      title: "FAQ | Methe Resort",
      description: "Questions fréquentes au Methe Resort : informations sur l'arrivée, les services, les contacts et l'hébergement pour un séjour parfait."
    },
    de: {
      title: "FAQ | Methe Resort",
      description: "Häufig gestellte Fragen im Methe Resort: Informationen zu Check-in, Dienstleistungen, Kontakten und Unterkunft für Ihren perfekten Aufenthalt."
    }
  };

  const seo = seoByLocale[currentLocale] || seoByLocale.it;


  // SCROLL AUTOMATICO ALL'INIZIO
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
    
    document.body.style.overflow = 'auto';
    document.body.style.position = 'static';
    document.documentElement.style.overflow = 'auto';
    
    const overlays = document.querySelectorAll('.modal-backdrop, .modal-open');
    overlays.forEach(el => {
      if (el && el.parentNode) {
        el.parentNode.removeChild(el);
      }
    });
    
    document.body.classList.remove('modal-open');
    document.body.style.paddingRight = '';
    
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  // FIX PER OFFCANVAS E MODAL
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    const offcanvases = document.querySelectorAll('.offcanvas');
    offcanvases.forEach(offcanvas => {
      if (offcanvas && offcanvas.classList.contains('show')) {
        const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvas);
        if (bsOffcanvas) {
          bsOffcanvas.hide();
        } else {
          offcanvas.classList.remove('show');
          document.body.classList.remove('offcanvas-show');
        }
      }
    });
    
    const offcanvasBackdrops = document.querySelectorAll('.offcanvas-backdrop');
    offcanvasBackdrops.forEach(backdrop => {
      backdrop.remove();
    });
    
    document.body.classList.remove(
      'modal-open',
      'offcanvas-show',
      'show'
    );
    
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
    
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
      if (modal && modal.classList.contains('show')) {
        const bsModal = bootstrap.Modal.getInstance(modal);
        if (bsModal) {
          bsModal.hide();
        }
      }
    });
    
    const modalBackdrops = document.querySelectorAll('.modal-backdrop');
    modalBackdrops.forEach(backdrop => {
      backdrop.remove();
    });
    
    document.querySelectorAll('.blur, .backdrop-blur').forEach(el => {
      el.style.display = 'none';
    });
    
    document.body.style.filter = '';
    document.body.style.backdropFilter = '';
    document.body.style.webkitBackdropFilter = '';
    
  }, []);

  // Cambio lingua
  const loadTranslations = (locale) => {
    setTranslations(translationsMap[locale] || translationsMap.it);
    setCurrentLocale(locale);
  };

  // Listener per cambio lingua
  useEffect(() => {
    const handleLangChange = (e) => {
      const locale = e.detail?.locale;
      if (locale) {
        loadTranslations(locale);
      }
    };
    
    window.addEventListener("languageChanged", handleLangChange);
    
    return () => {
      window.removeEventListener("languageChanged", handleLangChange);
    };
  }, []);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId);
    setActiveIndex(null);
    
    // Smooth scroll to FAQ items
    if (categoryId !== "all") {
      setTimeout(() => {
        const faqSection = document.querySelector('.faq-items-container');
        if (faqSection) {
          faqSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  };

  // FUNZIONE COPIA NUMERO
  const copyPhoneNumber = async (e) => {
    if (e) e.preventDefault();
    
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(phoneNumber);
        setCopySuccess(translations.faq_alertCopyNumberSuccess || 'Numero copiato!');
        
        if (copyTimeoutRef.current) {
          clearTimeout(copyTimeoutRef.current);
        }
        
        copyTimeoutRef.current = setTimeout(() => {
          setCopySuccess(null);
        }, 2000);
        
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = phoneNumber;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
          const successful = document.execCommand('copy');
          if (successful) {
            setCopySuccess(translations.faq_alertCopyNumberSuccess || 'Numero copiato!');
          } else {
            throw new Error('Copy command failed');
          }
          
          if (copyTimeoutRef.current) {
            clearTimeout(copyTimeoutRef.current);
          }
          
          copyTimeoutRef.current = setTimeout(() => {
            setCopySuccess(null);
          }, 2000);
          
        } catch (err) {
          console.error('Fallback copy failed:', err);
          setCopySuccess(translations.faq_copyManual || 'Copia manualmente');
        } finally {
          document.body.removeChild(textArea);
        }
      }
    } catch (err) {
      console.error('Errore nella copia: ', err);
      setCopySuccess(translations.faq_ErrorCopy || 'Errore durante la copia');
    }
  };

  // Chiudi tooltip quando si clicca fuori
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        tooltipRef.current && 
        !tooltipRef.current.contains(event.target) &&
        phoneButtonRef.current &&
        !phoneButtonRef.current.contains(event.target)
      ) {
        setShowPhoneTooltip(false);
      }
    };

    if (showPhoneTooltip) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showPhoneTooltip]);

  const faqData = [
    {
      id: 1,
      question: translations.faq_receptionHoursQuestion,
      answer: translations.faq_receptionHoursAnswer,
      category: "general-info"
    },
    {
      id: 2,
      question: translations.faq_checkInQuestion,
      answer: translations.faq_checkInAnswer,
      category: "check-in-out"
    },
    {
      id: 3,
      question: translations.faq_checkOutQuestion,
      answer: translations.faq_checkOutAnswer,
      category: "check-in-out"
    },
    {
      id: 4,
      question: translations.faq_structureQuestion,
      answer: translations.faq_structureAnswer,
      category: "structure"
    },
    {
      id: 5,
      question: translations.faq_howToArriveQuestion,
      answer: translations.faq_howToArriveAnswer,
      category: "location",
      hasLink: true,
      linkText: translations.faq_googleMaps,
      linkUrl: "https://www.google.com/maps/dir//METHE+Resort+Via+Enrico+Galvaligi+74020+Lizzano+TA/@40.3971082,17.442302,16z/data=!4m5!4m4!1m0!1m2!1m1!1s0x1346e59b686ecb9b:0xb21dad938396c047"
    },
    {
      id: 6,
      question: translations.faq_accommodationStructureQuestion,
      answer: translations.faq_accommodationStructureAnswer,
      category: "accommodation"
    },
    {
      id: 7,
      question: translations.faq_petsAllowedQuestion,
      answer: translations.faq_petsAllowedAnswer,
      category: "services"
    },
    {
      id: 8,
      question: translations.faq_barRestaurantQuestion,
      answer: translations.faq_barRestaurantAnswer,
      category: "services"
    },
    {
      id: 9,
      question: translations.faq_allergiesQuestion,
      answer: translations.faq_allergiesAnswer,
      category: "services"
    },
    {
      id: 10,
      question: translations.faq_poolQuestion,
      answer: translations.faq_poolAnswer,
      category: "services"
    },
    {
      id: 11,
      question: translations.faq_beachServiceQuestion,
      answer: translations.faq_beachServiceAnswer,
      category: "services"
    },
    {
      id: 12,
      question: translations.faq_emergenciesQuestion,
      answer: translations.faq_emergenciesAnswer,
      category: "general-info"
    }
  ];

  const categories = [
    { id: "all", name: translations.faq_allQuestions, count: faqData.length },
    { id: "general-info", name: translations.faq_generalInfo, count: faqData.filter(f => f.category === "general-info").length },
    { id: "check-in-out", name: translations.faq_checkInOut, count: faqData.filter(f => f.category === "check-in-out").length },
    { id: "accommodation", name: translations.faq_accommodation, count: faqData.filter(f => f.category === "accommodation").length },
    { id: "services", name: translations.faq_services, count: faqData.filter(f => f.category === "services").length },
    { id: "structure", name: translations.faq_structure, count: faqData.filter(f => f.category === "structure").length },
    { id: "location", name: translations.faq_location, count: faqData.filter(f => f.category === "location").length }
  ];

  const filteredFAQs = selectedCategory === "all" 
    ? faqData 
    : faqData.filter(faq => faq.category === selectedCategory);

  return (
    <div className="faq-page">
      <Head>
        <title>{seo.title}</title>

        {/* SEO base */}
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={pageUrl} />

        {/* Open Graph */}
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:site_name" content="Methe Resort" />

        {/* Twitter */}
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

        {/* Schema.org */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqData.map(faq => ({
              "@type": "Question",
              "name": faq.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
              }
            }))
          })}
        </script>
      </Head>
      <Navbar />
      <ModalBooking />
      <CtaBookingBtn />

      {/* Hero Section - Minimal */}
      <section className="faq-hero">
        <div className="container">
          <div className="faq-hero-content">
            <h1 className="faq-hero-title">{translations.faq_heroTitle}</h1>
            <p className="faq-hero-subtitle">{translations.faq_heroSubtitle}</p>
            <div className="faq-hero-divider"></div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="faq-content">
        <div className="container">
          {/* Category Tabs - Modern */}
          <div className="category-tabs">
            <div className="category-tabs-container">
              {categories.map(category => (
                <button
                  key={category.id}
                  className={`category-tab ${selectedCategory === category.id ? 'active' : ''}`}
                  onClick={() => handleCategoryClick(category.id)}
                >
                  <span className="category-name">{category.name}</span>
                  <span className="category-count">{category.count}</span>
                </button>
              ))}
            </div>
          </div>

          {/* FAQ Items */}
          <div className="faq-items-container">
            <div className="faq-grid">
              {filteredFAQs.map((faq) => (
                <div 
                  key={faq.id} 
                  className={`faq-item ${activeIndex === faq.id ? 'active' : ''}`}
                >
                  <button
                    className="faq-question"
                    onClick={() => toggleFAQ(faq.id)}
                    aria-expanded={activeIndex === faq.id}
                  >
                    <div className="faq-question-content">
                      <span className="faq-number">0{faq.id}</span>
                      <span className="faq-text">{faq.question}</span>
                    </div>
                    <div className={`faq-icon ${activeIndex === faq.id ? 'open' : ''}`}>
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M10 4V16M4 10H16" stroke="currentColor" strokeWidth="1.5" 
                              strokeLinecap="square" className="vertical" />
                        <path d="M4 10H16" stroke="currentColor" strokeWidth="1.5" 
                              strokeLinecap="square" className="horizontal" />
                      </svg>
                    </div>
                  </button>
                  
                  <div className={`faq-answer ${activeIndex === faq.id ? 'visible' : ''}`}>
                    <div className="faq-answer-content">
                      <p>
                        {faq.answer}
                        {faq.hasLink && (
                          <a 
                            href={faq.linkUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="google-maps-link"
                          >
                            {faq.linkText}
                          </a>
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA - Minimal */}
      <section className="faq-contact">
        <div className="container">
          <div className="faq-contact-content">
            <div className="contact-info">
              <h2>{translations.faq_ctaTitle}</h2>
              <p className="contact-subtitle">{translations.faq_ctaSubtitle}</p>
              
              <div className="contact-actions">
                <div className="contact-actions-wrapper">
                  <button 
                    ref={phoneButtonRef}
                    className="contact-call-btn"
                    onClick={() => setShowPhoneTooltip(!showPhoneTooltip)}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="call-icon">
                      <path d="M22 16.92V19.92C22 20.47 21.55 20.92 21 20.92C11.61 20.92 3.08 12.39 3.08 3C3.08 2.45 3.53 2 4.08 2H7.08C7.63 2 8.08 2.45 8.08 3C8.08 5.85 8.97 8.55 10.54 10.82L9.14 12.22C10.34 13.42 11.78 14.42 13.38 15.18L14.78 13.78C17.05 15.35 19.75 16.24 22.6 16.24C23.15 16.24 23.6 16.69 23.6 17.24L22 16.92Z" 
                            fill="currentColor"/>
                    </svg>
                    {translations.faq_callNowButton}
                  </button>
                  
                  {showPhoneTooltip && (
                    <div ref={tooltipRef} className="phone-tooltip">
                      <div className="phone-display">
                        <span className="phone-number">{phoneNumber}</span>
                      </div>
                      
                      {copySuccess && (
                        <div className="copy-feedback">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" 
                                  strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                          <span>{copySuccess}</span>
                        </div>
                      )}
                      
                      <div className="tooltip-actions">
                        <button 
                          className="tooltip-call-btn"
                          onClick={() => window.location.href = `tel:${phoneNumber}`}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <path d="M22 16.92V19.92C22 20.47 21.55 20.92 21 20.92C11.61 20.92 3.08 12.39 3.08 3C3.08 2.45 3.53 2 4.08 2H7.08C7.63 2 8.08 2.45 8.08 3C8.08 5.85 8.97 8.55 10.54 10.82L9.14 12.22C10.34 13.42 11.78 14.42 13.38 15.18L14.78 13.78C17.05 15.35 19.75 16.24 22.6 16.24C23.15 16.24 23.6 16.69 23.6 17.24L22 16.92Z" 
                                  fill="currentColor"/>
                          </svg>
                          {translations.faq_callButton}
                        </button>
                        
                        <button 
                          className="tooltip-copy-btn"
                          onClick={copyPhoneNumber}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" 
                                  strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M5 15H4C2.89543 15 2 14.1046 2 13V4C2 2.89543 2.89543 2 4 2H13C14.1046 2 15 2.89543 15 4V5" 
                                  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" 
                                  strokeLinejoin="round"/>
                          </svg>
                          {translations.faq_copyButton}
                        </button>
                      </div>
                    </div>
                  )}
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

export default FAQPage;