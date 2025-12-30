import React, { useState, useRef, useEffect } from 'react';
import Navbar from "../Components/Navbar";
import ModalBooking from "../Components/ModalBooking";
import { Head } from "@inertiajs/react";
import Footer from "../Components/Footer";
import CtaBookingBtn from "../Components/CtaBookingBtn";
import '../Components/css/Contatti.css';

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

const ContattiPage = () => {
  const [callBtnHover, setCallBtnHover] = useState(false);
  const [showPhoneTooltip, setShowPhoneTooltip] = useState(false);
  const [phoneCopied, setPhoneCopied] = useState(false);
  const [translations, setTranslations] = useState(translationsMap.it);
  const [currentLocale, setCurrentLocale] = useState("it");
  
  const phoneNumber = "+393273752236";
  const tooltipRef = useRef(null);

  const MAP_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.204930135521!2d17.442302!3d40.3971082!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1346e59b686ecb9b%3A0xb21dad938396c047!2sMETHE%20Resort!5e0!3m2!1sit!2sit!4v1628686786784!5m2!1sit!2sit";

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

  const contactInfo = [
    {
      title: translations.contactInfoTitle,
      items: [
        {
          icon: "fas fa-phone",
          title: translations.phoneTitle,
          content: phoneNumber,
          type: "phone"
        },
        {
          icon: "fas fa-envelope",
          title: translations.emailTitle,
          content: "info@metheresort.com",
          type: "email"
        },
        {
          icon: "fas fa-clock",
          title: translations.receptionHoursTitle,
          content: translations.receptionHours,
          type: "hours"
        },
        {
          icon: "fas fa-whatsapp",
          title: translations.whatsappTitle,
          content: "327 375 2236",
          type: "whatsapp"
        }
      ]
    },
    {
      title: translations.howToReachTitle,
      items: [
        {
          icon: "fas fa-map-marker-alt",
          title: translations.addressTitle,
          content: translations.address
        },
        {
          icon: "fas fa-car",
          title: translations.byCarTitle,
          content: translations.byCarDescription
        },
        {
          icon: "fas fa-plane",
          title: translations.byPlaneTitle,
          content: translations.byPlaneDescription
        },
        {
          icon: "fas fa-train",
          title: translations.byTrainTitle,
          content: translations.byTrainDescription
        }
      ]
    }
  ];

  return (
    <div className="contatti-page">
      <Head title="Methe Resort - Contatti" />
      <Navbar />
      <ModalBooking />
      <CtaBookingBtn />

      {/* Hero Section */}
      <section className="contatti-hero">
        <div className="contatti-hero-image">
          <img 
            src="/images/home/home-1-thb.jpg" 
            alt="Methe Resort - Piscina e vista panoramica"
            className="img-fluid"
          />
          <div className="contatti-hero-overlay"></div>
        </div>
        <div className="contatti-hero-content">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-8 text-center">
                <h1 className="contatti-hero-title">{translations.heroTitle}</h1>
                <p className="contatti-hero-subtitle">{translations.heroSubtitle}</p>
                <div className="contatti-hero-divider"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Informazioni Utili */}
      <section className="contatti-info-section py-5">
        <div className="container">
          <div className="row justify-content-center mb-5">
            <div className="col-lg-8 text-center">
              <h2 className="contatti-section-title">{translations.usefulInfoTitle}</h2>
              <p className="contatti-section-subtitle">{translations.usefulInfoSubtitle}</p>
            </div>
          </div>

          <div className="row">
            {contactInfo.map((section, index) => (
              <div key={index} className="col-lg-6 mb-4">
                <div className="contatti-info-card">
                  <h3 className="contatti-card-title">
                    <i className="fas fa-info-circle me-2"></i>
                    {section.title}
                  </h3>
                  <div className="contatti-card-content">
                    {section.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="contatti-info-item">
                        <div className="contatti-info-icon">
                          <i className={item.icon}></i>
                        </div>
                        <div className="contatti-info-details">
                          <h4>{item.title}</h4>
                          <p>{item.content}</p>
                          {item.type === "whatsapp" && (
                            <a 
                              href={`https://wa.me/393273752236`} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="contatti-whatsapp-link"
                            >
                              <i className="fab fa-whatsapp me-1"></i> {translations.writeOnWhatsapp}
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dove ci Troviamo */}
      <section className="contatti-map-section py-5">
        <div className="container">
          <div className="row justify-content-center mb-4">
            <div className="col-lg-8 text-center">
              <h2 className="contatti-section-title">{translations.whereWeAreTitle}</h2>
              <p className="contatti-section-subtitle">{translations.whereWeAreSubtitle}</p>
            </div>
          </div>

          <div className="row">
            <div className="col-12">
              <div className="contatti-map-card">
                <div className="contatti-map-header">
                  <h3>
                    <i className="fas fa-map-marked-alt me-2"></i>
                    {translations.ourLocationTitle}
                  </h3>
                  <p>{translations.ourLocationDescription}</p>
                </div>
                
                <div className="contatti-map-embed-container">
                  <iframe
                    src={MAP_EMBED_URL}
                    width="100%"
                    height="400"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Methe Resort Location"
                  />
                </div>
                
                <div className="contatti-map-footer">
                  <div className="contatti-transport-info">
                    <div className="contatti-transport-item">
                      <i className="fas fa-car"></i>
                      <div>
                        <strong>{translations.parkingTitle}</strong>
                        <span>{translations.parkingDescription}</span>
                      </div>
                    </div>
                    <div className="contatti-transport-item">
                      <i className="fas fa-shuttle-van"></i>
                      <div>
                        <strong>{translations.transferTitle}</strong>
                        <span>{translations.transferDescription}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Finale */}
      <section className="contatti-cta py-5 position-relative" style={{ overflow: 'visible' }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <div className="contatti-cta-content">
                <h2>{translations.ctaTitle}</h2>
                <p className="mb-4">{translations.ctaSubtitle}</p>
                <div className="position-relative d-inline-block">
                  <button
                    className="btn btn-light btn-lg contatti-cta-btn"
                    onMouseEnter={() => setCallBtnHover(true)}
                    onMouseLeave={() => setCallBtnHover(false)}
                    onClick={handleCallButtonClick}
                    style={{
                      transform: callBtnHover ? 'translateY(-15px)' : 'translateY(0)',
                      transition: 'transform 0.3s ease'
                    }}
                  >
                    <i className="fas fa-phone-alt me-2"></i> {translations.callNowButton}
                  </button>
                  
                  {/* Tooltip per il numero di telefono */}
                  {showPhoneTooltip && (
                    <div 
                      ref={tooltipRef}
                      className="phone-tooltip"
                      style={{
                        position: 'absolute',
                        top: 'calc(100% + 10px)',
                        right: '50%',
                        transform: 'translateX(50%)',
                        zIndex: 9999
                      }}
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
                            <i className="fas fa-phone me-1"></i> {translations.callButton}
                          </button>
                          <button 
                            className={`btn btn-sm ${phoneCopied ? 'btn-success' : 'btn-outline-light'}`}
                            onClick={copyPhoneNumber}
                          >
                            {phoneCopied ? (
                              <>
                                <i className="fas fa-check me-1"></i> {translations.copiedButton}
                              </>
                            ) : (
                              <>
                                <i className="fas fa-copy me-1"></i> {translations.copyButton}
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

export default ContattiPage;