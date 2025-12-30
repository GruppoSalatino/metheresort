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
  
  const phoneNumber = "+393273752236";
  const tooltipRef = useRef(null);

  // SCROLL AUTOMATICO ALL'INIZIO - AGGIUNGI QUESTO
  useEffect(() => {
    // Scrolla in alto quando il componente viene montato
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
    
    // Rimuove eventuali classi che potrebbero bloccare lo scroll
    document.body.style.overflow = 'auto';
    document.body.style.position = 'static';
    document.documentElement.style.overflow = 'auto';
    
    // Rimuove eventuali overlay
    const overlays = document.querySelectorAll('.modal-backdrop, .modal-open');
    overlays.forEach(el => {
      if (el && el.parentNode) {
        el.parentNode.removeChild(el);
      }
    });
    
    // Rimuove eventuali classi dal body
    document.body.classList.remove('modal-open');
    document.body.style.paddingRight = '';
  }, []);

  // FIX PER OFFCANVAS E MODAL
  useEffect(() => {
    // Scrolla in alto
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Chiudi tutti gli offcanvas di Bootstrap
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
    
    // Rimuove il backdrop dell'offcanvas
    const offcanvasBackdrops = document.querySelectorAll('.offcanvas-backdrop');
    offcanvasBackdrops.forEach(backdrop => {
      backdrop.remove();
    });
    
    // Rimuove tutte le classi relative a modali e offcanvas dal body
    document.body.classList.remove(
      'modal-open',
      'offcanvas-show',
      'show'
    );
    
    // Ripristina lo scroll del body
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
    
    // Chiudi tutti i modali di Bootstrap
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
      if (modal && modal.classList.contains('show')) {
        const bsModal = bootstrap.Modal.getInstance(modal);
        if (bsModal) {
          bsModal.hide();
        }
      }
    });
    
    // Rimuove il backdrop dei modali
    const modalBackdrops = document.querySelectorAll('.modal-backdrop');
    modalBackdrops.forEach(backdrop => {
      backdrop.remove();
    });
    
    // Force remove any remaining blur/backdrop
    document.querySelectorAll('.blur, .backdrop-blur').forEach(el => {
      el.style.display = 'none';
    });
    
    // Remove any inline styles that might be causing blur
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
  };

  const copyPhoneNumber = () => {
    navigator.clipboard.writeText(phoneNumber)
      .then(() => {
        setPhoneCopied(true);
        setTimeout(() => {
          setPhoneCopied(false);
          setShowPhoneTooltip(false);
        }, 2000);
      })
      .catch(err => {
        console.error('Errore nella copia: ', err);
      });
  };

  const handleClickOutside = (event) => {
    if (tooltipRef.current && !tooltipRef.current.contains(event.target)) {
      setShowPhoneTooltip(false);
      setPhoneCopied(false);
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
      <Head title="Methe Resort - FAQ" />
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

              {/* Contact CTA con Tooltip */}
              <div className="contact-cta mt-5 p-5 rounded text-white">
                <div className="row align-items-center">
                  <div className="col-md-8">
                    <h4 className="fw-bold mb-2">{translations.faq_ctaTitle}</h4>
                    <p className="mb-0">{translations.faq_ctaSubtitle}</p>
                  </div>
                  <div className="col-md-4 text-md-end">
                    <div className="position-relative d-inline-block">
                      <button
                        className="btn btn-light btn-lg call-btn"
                        onMouseEnter={() => setCallBtnHover(true)}
                        onMouseLeave={() => setCallBtnHover(false)}
                        onClick={handleCallButtonClick}
                        style={{
                          transform: callBtnHover ? 'translateY(-15px)' : 'translateY(0)',
                          transition: 'transform 0.3s ease'
                        }}
                      >
                        <i className="fas fa-phone-alt me-2"></i> {translations.faq_callNowButton}
                      </button>
                      
                      {/* Tooltip minimal per il numero di telefono */}
                      {showPhoneTooltip && (
                        <div 
                          ref={tooltipRef}
                          className="phone-tooltip"
                        >
                          <div className="tooltip-content">
                            <div className="phone-number-display mb-2">
                              <i className="fas fa-phone me-2"></i>
                              <span className="fw-bold">{phoneNumber}</span>
                            </div>
                            <div className="d-flex gap-2 justify-content-center">
                              <button 
                                className="btn btn-sm btn-light text-dark"
                                onClick={() => window.location.href = `tel:${phoneNumber}`}
                              >
                                <i className="fas fa-phone me-1"></i> {translations.faq_callButton}
                              </button>
                              <button 
                                className={`btn btn-sm ${phoneCopied ? 'btn-success' : 'btn-outline-light'}`}
                                onClick={copyPhoneNumber}
                              >
                                {phoneCopied ? (
                                  <>
                                    <i className="fas fa-check me-1"></i> {translations.faq_copiedButton}
                                  </>
                                ) : (
                                  <>
                                    <i className="fas fa-copy me-1"></i> {translations.faq_copyButton}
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
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FAQPage;