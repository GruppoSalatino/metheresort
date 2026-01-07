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
  const [copySuccess, setCopySuccess] = useState('');
  const [translations, setTranslations] = useState(translationsMap.it);
  const [currentLocale, setCurrentLocale] = useState("it");
  
  const phoneNumber = "+39 327 375 2236";
  const tooltipRef = useRef(null);
  const copyButtonRef = useRef(null);
  const copyTimeoutRef = useRef(null);

  const MAP_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.204930135521!2d17.442302!3d40.3971082!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1346e59b686ecb9b%3A0xb21dad938396c047!2sMETHE%20Resort!5e0!3m2!1sit!2sit!4v1628686786784!5m2!1sit!2sit";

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

  // FUNZIONE PER APRIRE/CHIUDERE TOOLTIP (UNIFICATA)
  const handleCallButtonClick = (e) => {
    e.preventDefault();
    e.stopPropagation(); // Ferma la propagazione
    setShowPhoneTooltip(!showPhoneTooltip);
    setPhoneCopied(false);
    setCopySuccess('');
  };

  // FUNZIONE PER CHIAMARE IL NUMERO (UNIFICATA)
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

  // FUNZIONE COPIA NUMERO UNIFICATA
  const copyPhoneNumber = async (e) => {
    e.preventDefault();
    e.stopPropagation(); // IMPORTANTE: ferma la propagazione dell'evento
    
    try {
      // Metodo moderno con Clipboard API
      if (navigator.clipboard && window.isSecureContext) {
        // Usa Clipboard API solo su HTTPS
        await navigator.clipboard.writeText(phoneNumber);
        setPhoneCopied(true);
        setCopySuccess(translations.alertCopyNumberSuccess || 'Numero copiato con successo!');
        
        // Reset dopo 2 secondi
        if (copyTimeoutRef.current) {
          clearTimeout(copyTimeoutRef.current);
        }
        
        copyTimeoutRef.current = setTimeout(() => {
          setPhoneCopied(false);
          setCopySuccess('');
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
            setCopySuccess(translations.alertCopyNumberSuccess || 'Numero copiato con successo!');
          } else {
            throw new Error('Copy command failed');
          }
          
          // Reset dopo 2 secondi
          if (copyTimeoutRef.current) {
            clearTimeout(copyTimeoutRef.current);
          }
          
          copyTimeoutRef.current = setTimeout(() => {
            setPhoneCopied(false);
            setCopySuccess('');
          }, 2000);
          
        } catch (err) {
          console.error('Fallback copy failed:', err);
          setCopySuccess(translations.copyManual || 'Seleziona e copia manualmente');
          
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
      setCopySuccess(translations.errorCopy || 'Errore durante la copia');
    }
  };

  // FUNZIONE PER CLICK OUTSIDE UNIFICATA
  const handleClickOutside = (event) => {
    // Non chiudere se si clicca sul bottone "Copia"
    if (copyButtonRef.current && copyButtonRef.current.contains(event.target)) {
      return;
    }
    
    // Non chiudere se si clicca sul bottone "Chiama" dentro il tooltip
    if (event.target.closest('.phone-tooltip .btn')) {
      return;
    }
    
    // Non chiudere se si clicca sul bottone CTA principale
    if (event.target.closest('.contatti-cta-btn') || event.target.closest('.contatti-cta-btn')) {
      return;
    }
    
    // Chiudi solo se si clicca veramente fuori
    if (tooltipRef.current && !tooltipRef.current.contains(event.target)) {
      setShowPhoneTooltip(false);
      setPhoneCopied(false);
      setCopySuccess('');
    }
  };

  // Aggiungi listener per click esterno - UNIFICATO
  useEffect(() => {
    if (showPhoneTooltip) {
      // Usa un timeout per evitare che il click si propaghi immediatamente
      setTimeout(() => {
        document.addEventListener('click', handleClickOutside);
      }, 100);
    } else {
      document.removeEventListener('click', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('click', handleClickOutside);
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
      <Head>
        <title>Contatti - Methe Resort</title>

        <meta
          name="description"
          content="Contatta Methe Resort per informazioni, prenotazioni e assistenza. Siamo a tua disposizione per rendere la tua vacanza perfetta."
        />

        <meta name="robots" content="index, follow" />

        <link
          rel="canonical"
          href="https://www.metheresort.it/contatti"
        />

        {/* Open Graph */}
        <meta property="og:title" content="Contatti Methe Resort" />
        <meta
          property="og:description"
          content="Hai domande o vuoi prenotare? Contatta Methe Resort, il tuo resort di lusso immerso nella natura."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.metheresort.it/contatti" />
        <meta
          property="og:image"
          content="https://www.metheresort.it/images/og-contatti.jpg"
        />

        {/* Schema Local Business */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Resort",
            "name": "Methe Resort",
            "url": "https://www.metheresort.it",
            "telephone": "+393273752236",
            "address": {
              "@type": "PostalAddress",
              "addressCountry": "IT"
            }
          })}
        </script>
      </Head>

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
                    <i className="fas fa-phone me-2"></i> {translations.callNowButton}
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
                            <i className="fas fa-phone me-1" style={{ color: '#a39375' }}></i> {translations.callButton || "Chiama"}
                          </button>
                          <button 
                            ref={copyButtonRef}
                            className={`btn btn-sm ${phoneCopied ? 'btn-success' : 'btn-copy'}`}
                            onClick={copyPhoneNumber}
                            title="Copia numero"
                          >
                            {phoneCopied ? (
                              <>
                                <i className="fas fa-check me-1"></i> {translations.copiedButton || "Copiato!"}
                              </>
                            ) : (
                              <>
                                <i className="fas fa-copy me-1" style={{ color: '#a39375' }}></i> {translations.copyButton || "Copia"}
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