import React, { useState, useRef, useEffect } from 'react';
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
  const [callBtnHover, setCallBtnHover] = useState(false);
  const [showPhoneTooltip, setShowPhoneTooltip] = useState(false);
  const [phoneCopied, setPhoneCopied] = useState(false);
  const [translations, setTranslations] = useState(translationsMap.it);
  const [currentLocale, setCurrentLocale] = useState("it");
  const [copySuccess, setCopySuccess] = useState(null);
  
  const phoneNumber = "+39 327 375 2236";
  const tooltipRef = useRef(null);
  const copyButtonRef = useRef(null);
  const copyTimeoutRef = useRef(null);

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

  const handleCallButtonClick = (e) => {
    e.preventDefault();
    setShowPhoneTooltip(!showPhoneTooltip);
    setPhoneCopied(false);
    setCopySuccess(null);
  };

  // FUNZIONE PER CHIAMARE IL NUMERO
  const handleCallAction = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Usa il protocollo tel: per avviare la chiamata
    window.location.href = `tel:${phoneNumber}`;
    
    // Chiudi il tooltip dopo l'azione
    setTimeout(() => {
      setShowPhoneTooltip(false);
    }, 500);
  };

  // FUNZIONE COPIA NUMERO
  const copyPhoneNumber = async (e) => {
    e.preventDefault();
    e.stopPropagation(); // IMPORTANTE: ferma la propagazione dell'evento
    
    try {
      // Metodo moderno con Clipboard API
      if (navigator.clipboard && window.isSecureContext) {
        // Usa Clipboard API solo su HTTPS
        await navigator.clipboard.writeText(phoneNumber);
        setPhoneCopied(true);
        setCopySuccess(translations.faq_alertCopyNumberSuccess || 'Numero copiato con successo!');
        
        // Reset dopo 2 secondi
        if (copyTimeoutRef.current) {
          clearTimeout(copyTimeoutRef.current);
        }
        
        copyTimeoutRef.current = setTimeout(() => {
          setPhoneCopied(false);
          setCopySuccess(null);
        }, 2000);
        
      } else {
        // Metodo fallback per HTTP o browser vecchi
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
            setPhoneCopied(true);
            setCopySuccess(translations.faq_alertCopyNumberSuccess || 'Numero copiato con successo!');
          } else {
            throw new Error('Copy command failed');
          }
          
          // Reset dopo 2 secondi
          if (copyTimeoutRef.current) {
            clearTimeout(copyTimeoutRef.current);
          }
          
          copyTimeoutRef.current = setTimeout(() => {
            setPhoneCopied(false);
            setCopySuccess(null);
          }, 2000);
          
        } catch (err) {
          console.error('Fallback copy failed:', err);
          setCopySuccess(translations.faq_copyManual || 'Seleziona e copia manualmente');
          
          // Seleziona il testo per facilitare la copia manuale
          const phoneSpan = document.querySelector('.phone-number-display span');
          if (phoneSpan) {
            const range = document.createRange();
            range.selectNodeContents(phoneSpan);
            const selection = window.getSelection();
            selection.removeAllRanges();
            selection.addRange(range);
          }
        } finally {
          document.body.removeChild(textArea);
        }
      }
    } catch (err) {
      console.error('Errore nella copia: ', err);
      setCopySuccess(translations.faq_ErrorCopy || 'Errore durante la copia');
    }
  };

  const handleClickOutside = (event) => {
    if (tooltipRef.current && !tooltipRef.current.contains(event.target)) {
      setShowPhoneTooltip(false);
      setPhoneCopied(false);
      setCopySuccess(null);
    }
  };

  // Aggiungi listener per click esterno
  useEffect(() => {
    if (showPhoneTooltip) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showPhoneTooltip]);

  // Cleanup timeout
  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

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
        <title>FAQ - Methe Resort</title>

        <meta
          name="description"
          content="Trova risposte alle domande più frequenti su Methe Resort: check-in, servizi, animali ammessi, posizione e molto altro."
        />

        <meta name="robots" content="index, follow" />

        <link
          rel="canonical"
          href="https://www.metheresort.it/faq"
        />

        {/* Open Graph */}
        <meta property="og:title" content="FAQ Methe Resort" />
        <meta
          property="og:description"
          content="Consulta le domande frequenti sul Methe Resort e pianifica la tua vacanza senza dubbi."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.metheresort.it/faq" />
        <meta
          property="og:image"
          content="https://www.metheresort.it/images/og-faq.jpg"
        />
      </Head>

      <Navbar />
      <ModalBooking />
      <CtaBookingBtn />

      {/* Hero Section */}
      <section className="faq-hero text-white py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <h1 className="display-4 fw-bold mb-3">{translations.faq_heroTitle}</h1>
              <p className="lead mb-4">{translations.faq_heroSubtitle}</p>
              <div className="d-flex justify-content-center">
                <div className="divider"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="faq-content py-5">
        <div className="container">
          {/* Category Filters */}
          <div className="row mb-5">
            <div className="col-12">
              <div className="category-filters">
                <div className="d-flex flex-wrap justify-content-center gap-3">
                  {categories.map(category => (
                    <button
                      key={category.id}
                      className={`btn ${selectedCategory === category.id ? 'btn-primary' : 'btn-outline-primary'} px-4 py-2`}
                      onClick={() => {
                        setSelectedCategory(category.id);
                        setActiveIndex(null);
                      }}
                    >
                      {category.name}
                      <span className="badge text-dark ms-2">{category.count}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Items */}
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="accordion" id="faqAccordion">
                {filteredFAQs.map((faq) => (
                  <div 
                    key={faq.id} 
                    className={`accordion-item mb-3 border rounded ${activeIndex === faq.id ? 'active' : ''}`}
                  >
                    <h2 className="accordion-header">
                      <button
                        className={`accordion-button ${activeIndex === faq.id ? '' : 'collapsed'}`}
                        type="button"
                        onClick={() => toggleFAQ(faq.id)}
                        aria-expanded={activeIndex === faq.id}
                      >
                        <i className="bi bi-question-circle-fill question-icon me-3"></i>
                        <div className="d-flex align-items-center w-100">
                          <div className="flex-grow-1">
                            <span className="fw-bold">{faq.question}</span>
                          </div>
                        </div>
                      </button>
                    </h2>
                    <div 
                      className={`accordion-collapse collapse ${activeIndex === faq.id ? 'show' : ''}`}
                    >
                      <div className="accordion-body">
                        <div className="d-flex align-items-start">
                          <div className="flex-shrink-0 me-3">
                            <div className="icon-circle text-white">
                              <i className="fas fa-info-circle"></i>
                            </div>
                          </div>
                          <div className="flex-grow-1">
                            <p className="mb-0">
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
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ CTA con Tooltip */}
      <section className="faq-cta py-5 position-relative" style={{ overflow: 'visible' }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <div className="faq-cta-content">
                <h2>{translations.faq_ctaTitle}</h2>
                <p className="mb-4">{translations.faq_ctaSubtitle}</p>
                <div className="position-relative d-inline-block">
                  <button
                    className="btn btn-light btn-lg faq-cta-btn"
                    onMouseEnter={() => setCallBtnHover(true)}
                    onMouseLeave={() => setCallBtnHover(false)}
                    onClick={handleCallButtonClick}
                    style={{
                      transform: callBtnHover ? 'translateY(-15px)' : 'translateY(0)',
                      transition: 'transform 0.3s ease'
                    }}
                  >
                    <i className="fas fa-phone me-2"></i> {translations.faq_callNowButton}
                  </button>
                  
                  {/* Tooltip per il numero di telefono */}
                  {showPhoneTooltip && (
                    <div 
                      ref={tooltipRef}
                      className="phone-tooltip"
                      style={{
                        position: 'absolute',
                        top: 'calc(100% + 10px)',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        zIndex: 9999,
                        minWidth: '280px'
                      }}
                    >
                      <div className="tooltip-content">
                        <div className="phone-number-display mb-2">
                          <i className="me-2"></i>
                          <span className="fw-bold">{phoneNumber}</span>
                        </div>
                        {copySuccess && (
                          <div className={`alert ${phoneCopied ? 'alert-success' : 'alert-info'} alert-sm mb-2 text-center`}>
                            <small>{copySuccess}</small>
                          </div>
                        )}
                        <div className="d-flex gap-2 justify-content-center">
                          <button 
                            className="btn btn-sm"
                            onClick={handleCallAction}
                            title="Chiama ora"
                          >
                            <i className="fas fa-phone me-1" style={{ color: '#a39375' }}></i> {translations.faq_callButton || "Chiama"}
                          </button>
                          <button 
                            ref={copyButtonRef}
                            className={`btn btn-sm ${phoneCopied ? 'btn-success' : 'btn-copy'}`}
                            onClick={copyPhoneNumber}
                            title="Copia numero"
                          >
                            {phoneCopied ? (
                              <>
                                <i className="fas fa-check me-1"></i> {translations.faq_copiedButton || "Copiato!"}
                              </>
                            ) : (
                              <>
                                <i className="fas fa-copy me-1" style={{ color: '#a39375' }}></i> {translations.faq_copyButton || "Copia"}
                              </>
                            )}
                          </button>
                        </div>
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