import React, { useState, useEffect, useRef } from 'react';
import { Head, Link } from "@inertiajs/react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import QRCodeComponent from '../../Components/QRCodeComponent';
import Navbar from "../../Components/Navbar";
import ModalBooking from "../../Components/ModalBooking";
import Footer from "../../Components/Footer";
import CtaBookingBtn from "../../Components/CtaBookingBtn";
import './css/RistoranteBarPage.css';

// Import dei file di traduzione
import itServizi from "../../../i18n/it/servizi.json";
import enServizi from "../../../i18n/en/servizi.json";
import frServizi from "../../../i18n/fr/servizi.json";
import deServizi from "../../../i18n/de/servizi.json";

const translationsMap = { it: itServizi, en: enServizi, fr: frServizi, de: deServizi };

const RistoranteBar = () => {
  const [activeMenu, setActiveMenu] = useState('ristorante');
  const [selectedDish, setSelectedDish] = useState(null);
  const [showFullMenu, setShowFullMenu] = useState(false);
  const [showQRCode, setShowQRCode] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [translations, setTranslations] = useState(translationsMap.it);
  const [currentLocale, setCurrentLocale] = useState("it");
  const [scrolling, setScrolling] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [menuUrl, setMenuUrl] = useState('');
  
  const ristoranteSectionRef = useRef(null);
  const barSectionRef = useRef(null);
  const qrCodeRef = useRef(null);

  // Imposta l'URL del menu
  useEffect(() => {
    const url = `${window.location.origin}/ristorante-bar/menu-completo`;
    setMenuUrl(url);
  }, []);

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
        setSelectedDish(null);
      }
    };
    window.addEventListener("languageChanged", handleLangChange);
    
    return () => window.removeEventListener("languageChanged", handleLangChange);
  }, []);

  const restaurantImages = [
    {
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      alt: translations.image_alt?.restaurant || "Ristorante interno elegante"
    },
    {
      src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      alt: translations.image_alt?.table || "Tavolo apparecchiato"
    },
    {
      src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      alt: translations.image_alt?.garden || "Vista sul giardino"
    }
  ];

  const barImages = [
    {
      src: "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      alt: translations.image_alt?.bar_lounge || "Bar lounge"
    },
    {
      src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      alt: translations.image_alt?.cocktail_bar || "Cocktail bar"
    },
    {
      src: "https://images.unsplash.com/photo-1536935338788-846bb9981813?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      alt: translations.image_alt?.bar_terrace || "Terrazza bar"
    }
  ];

  const handleImageClick = (imageSrc) => {
    setSelectedImage(imageSrc);
    setShowImageModal(true);
  };

  const closeImageModal = () => {
    setShowImageModal(false);
    setSelectedImage(null);
  };

  // Funzioni per lo scroll
  const scrollToRistorante = () => {
    setActiveMenu('ristorante');
    setScrolling(true);
    
    if (ristoranteSectionRef.current) {
      ristoranteSectionRef.current.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
      setTimeout(() => setScrolling(false), 1000);
    }
  };

  const scrollToBar = () => {
    setActiveMenu('bar');
    setScrolling(true);
    
    if (barSectionRef.current) {
      barSectionRef.current.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
      setTimeout(() => setScrolling(false), 1000);
    }
  };

  // Effetto per rilevare quando l'utente scorre manualmente
  useEffect(() => {
    if (scrolling) return;

    const handleScroll = () => {
      const ristoranteSection = ristoranteSectionRef.current;
      const barSection = barSectionRef.current;
      
      if (!ristoranteSection || !barSection) return;

      const scrollPosition = window.scrollY + 100;
      const ristoranteTop = ristoranteSection.offsetTop;
      const barTop = barSection.offsetTop;
      
      if (scrollPosition >= barTop) {
        setActiveMenu('bar');
      } else if (scrollPosition >= ristoranteTop) {
        setActiveMenu('ristorante');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolling]);
  

  // Funzione per scaricare il PDF del menu
  const downloadMenuPDF = async () => {
    try {
      setIsGeneratingPDF(true);
      
      // Mappa le lingue ai file PDF
      const pdfFiles = {
        'it': '/menu-pdf/methe-resort-menu-IT.pdf',
        'en': '/menu-pdf/methe-resort-menu-EN.pdf',
        'fr': '/menu-pdf/methe-resort-menu-FR.pdf',
        'de': '/menu-pdf/methe-resort-menu-DE.pdf'
      };
      
      // Usa il file PDF corretto per la lingua
      const pdfUrl = pdfFiles[currentLocale] || pdfFiles['it'];
      
      // Se siamo su HTTPS, usa il metodo normale
      if (window.location.protocol === 'https:') {
        // Metodo per HTTPS
        const link = document.createElement('a');
        link.href = pdfUrl;
        link.download = `Methe-Resort-Menu-${currentLocale.toUpperCase()}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        // Metodo per HTTP usando fetch e blob
        try {
          const response = await fetch(pdfUrl);
          if (!response.ok) {
            throw new Error(`Errore HTTP: ${response.status}`);
          }
          
          const blob = await response.blob();
          const blobUrl = window.URL.createObjectURL(blob);
          
          const link = document.createElement('a');
          link.href = blobUrl;
          link.download = `Methe-Resort-Menu-${currentLocale.toUpperCase()}.pdf`;
          link.style.display = 'none';
          
          document.body.appendChild(link);
          link.click();
          
          // Pulisci dopo il download
          setTimeout(() => {
            document.body.removeChild(link);
            window.URL.revokeObjectURL(blobUrl);
          }, 100);
          
        } catch (fetchError) {
          console.error('Errore fetch:', fetchError);
          // Fallback: apre il PDF in nuova finestra
          window.open(pdfUrl, '_blank');
          
          toast.info(translations.pdf_opened_new_tab || "PDF aperto in nuova scheda. Puoi salvarlo manualmente con Ctrl+S o Cmd+S", {
            position: "top-right",
            autoClose: 4000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
          });
          
          setIsGeneratingPDF(false);
          return; // Esci qui per evitare il toast di successo
        }
      }
      
      setIsGeneratingPDF(false);
      
      toast.success(translations.pdf_download_success || "PDF scaricato con successo!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
      
    } catch (error) {
      console.error('Errore nel download del PDF:', error);
      setIsGeneratingPDF(false);
      
      // Ultimo tentativo: prova con XMLHttpRequest
      try {
        const pdfFiles = {
          'it': '/menu-pdf/methe-resort-menu-IT.pdf',
          'en': '/menu-pdf/methe-resort-menu-EN.pdf',
          'fr': '/menu-pdf/methe-resort-menu-FR.pdf',
          'de': '/menu-pdf/methe-resort-menu-DE.pdf'
        };
        
        const pdfUrl = pdfFiles[currentLocale] || pdfFiles['it'];
        
        // Usa XMLHttpRequest come fallback
        const xhr = new XMLHttpRequest();
        xhr.open('GET', pdfUrl, true);
        xhr.responseType = 'blob';
        
        xhr.onload = function() {
          if (this.status === 200) {
            const blob = this.response;
            const blobUrl = window.URL.createObjectURL(blob);
            
            const link = document.createElement('a');
            link.href = blobUrl;
            link.download = `Methe-Resort-Menu-${currentLocale.toUpperCase()}.pdf`;
            link.click();
            
            window.URL.revokeObjectURL(blobUrl);
          } else {
            // Se tutto fallisce, apri in nuova finestra
            window.open(pdfUrl, '_blank');
            
            toast.info(translations.pdf_opened_new_tab || "PDF aperto in nuova scheda. Usa 'Salva con nome' dal menu del browser.", {
              position: "top-right",
              autoClose: 4000,
            });
          }
        };
        
        xhr.send();
        
      } catch (finalError) {
        toast.error(translations.pdf_download_error || "Errore nel download del PDF. Prova ad aprirlo manualmente.", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
        });
      }
    }
  };

  // Funzione per copiare il link del menu
  const copyMenuLink = () => {
    const fullUrl = `${window.location.origin}/ristorante-bar/menu-completo`;
    navigator.clipboard.writeText(fullUrl)
      .then(() => {
        toast.success(translations.link_copied || "Link copiato negli appunti!", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
        });
      })
      .catch(err => {
        console.error('Errore nella copia:', err);
        toast.error(translations.copy_error || "Errore nella copia del link", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
        });
      });
  };

  return (
    <div className="ristorante-bar-page">
      <Head title={translations.ristorante_page_title || "Methe Resort - Ristorante & Bar"} />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
      <Navbar />
      <ModalBooking />
      <CtaBookingBtn />

      {/* Hero Section */}
      <section className="restaurant-hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title mt-5">{translations.ristorante_hero_title || "Gusto & Eleganza"}</h1>
            <p className="hero-subtitle">
              {translations.ristorante_hero_subtitle || "Un viaggio sensoriale tra tradizione culinaria e innovazione, dove ogni piatto racconta una storia di passione e territorio."}
            </p>
            {/* Hero Buttons */}
            <div className="hero-buttons mt-4">
              <button 
                className={`btn-hero ${activeMenu === 'ristorante' ? 'active' : ''}`}
                onClick={scrollToRistorante}
              >
                <i className="bi bi-fork-knife me-2"></i>
                {translations.ristorante || "Ristorante"}
              </button>
              <button 
                className={`btn-hero ${activeMenu === 'bar' ? 'active' : ''}`}
                onClick={scrollToBar}
              >
                <i className="bi bi-cup-hot-fill me-2"></i>
                {translations.bar || "Bar"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Ristorante Intro con foto cliccabile */}
      <section className="restaurant-intro py-5" ref={ristoranteSectionRef}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="intro-content">
                <h2 className="section-title mb-4">
                  <span className="title-accent">{translations.ristorante_title_accent || " IL NOSTRO"}</span>
                  {translations.ristorante_intro_title || "Ristorante Gourmet"}
                </h2>
                <div className="title-underline"></div>
                <p className="intro-text">
                  {translations.ristorante_intro_text || "Sotto la guida dello Chef Alessandro Rossi, il nostro ristorante celebra la ricchezza del territorio attraverso una cucina che unisce tradizione e creatività. Ingredienti selezionati direttamente dai produttori locali diventano piatti che raccontano la storia della nostra terra."}
                </p>
                <div className="chef-signature">
                  <div className="chef-avatar">
                    <i className="bi bi-person-circle"></i>
                  </div>
                  <div>
                    <h5 className="chef-name">{translations.chef_name || "Chef Alessandro Rossi"}</h5>
                    <p className="chef-quote">{translations.chef_quote || "\"La vera cucina nasce dal rispetto per gli ingredienti e dalla passione per i dettagli.\""}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div 
                className="intro-image clickable-image" 
                onClick={() => handleImageClick("https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80")}
              >
                <img 
                  src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80" 
                  alt={translations.image_alt?.chef || "Chef al lavoro"} 
                  className="img-fluid rounded"
                />
                <div className="image-overlay">
                  <i className="bi bi-zoom-in"></i>
                  <span>{translations.image_overlay_text || "Clicca per ingrandire"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Specialità Moderno con QR Code */}
      <section className="menu-section-modern py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">{translations.specialita_title || "Le Nostre Specialità"}</h2>
            <div className="title-underline mx-auto"></div>
            <p className="section-subtitle">{translations.specialita_subtitle || "Piatti iconici che rappresentano la filosofia della nostra cucina"}</p>
          </div>

          <div className="row g-4 mb-5">
            {translations.piatti?.map((dish) => (
              <div key={dish.id} className="col-md-4">
                <div 
                  className={`dish-card-modern ${selectedDish === dish.id ? 'selected' : ''}`}
                  onClick={() => setSelectedDish(selectedDish === dish.id ? null : dish.id)}
                >
                  <div className="dish-header">
                    <div className="dish-badge-modern">{dish.category}</div>
                    <div className="dish-price-modern">{dish.price}</div>
                  </div>
                  <div className="dish-content-modern">
                    <h3 className="dish-name-modern">{dish.name}</h3>
                    <p className="dish-description-modern">{dish.description}</p>
                    <div className="dish-highlight">
                      <i className="bi bi-star-fill"></i>
                      <span>{translations.specialita_della_casa || "Specialità della casa"}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <div className="menu-actions">
              <button 
                className="btn-view-menu-modern"
                onClick={() => {
                  // Chiude il QR code se aperto e apre il menu
                  if (showQRCode) {
                    setShowQRCode(false);
                  }
                  setShowFullMenu(!showFullMenu);
                }}
              >
                <i className={`bi ${showFullMenu ? 'bi-chevron-up' : 'bi-chevron-down'} me-2`}></i>
                {showFullMenu 
                  ? translations.menu_hide || "Nascondi Menu" 
                  : translations.menu_show || "Visualizza Menu"
                }
              </button>
              
              <button 
                className="btn-qr-code"
                onClick={() => {
                  // Chiude il menu se aperto e apre il QR code
                  if (showFullMenu) {
                    setShowFullMenu(false);
                  }
                  setShowQRCode(!showQRCode);
                }}
              >
                <i className={`bi ${showQRCode ? 'bi-chevron-up' : 'bi-qr-code'} me-2`}></i>
                {showQRCode 
                  ? translations.qr_code_hide || "Nascondi QR Code" 
                  : translations.menu_digitale_qr_code || "QR Code Menu Digitale"
                }
              </button>
            </div>
            
            {showQRCode && (
              <div className="qr-code-container mt-4">
                <div className="qr-code-card">
                  <h4 className="qr-code-title">
                    <i className="bi bi-phone me-2"></i>
                    {translations.scansiona_menu_completo || "Scansiona per il menu completo"}
                  </h4>
                  
                  <div className="qr-code-wrapper">
                    <div className="qr-code-placeholder" ref={qrCodeRef}>
                      <div className="qr-code-image">
                        <div className="qr-code-icon">
                          <QRCodeComponent 
                            url={menuUrl}
                            size={180}
                            logoUrl="/logo.png"
                          />
                        </div>
                        <p className="qr-code-text mt-3">
                          {translations.qr_scan_instruction || "Inquadra con la fotocamera del telefono"}
                        </p>
                        <p className="qr-code-instruction mt-2">
                          <small>
                            {translations.qr_scan_tip || "Il QR code ti porterà alla versione digitale del nostro menu completo"}
                          </small>
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="qr-code-actions">
                    <button 
                      className="btn-download-menu"
                      onClick={downloadMenuPDF}
                      disabled={isGeneratingPDF}
                    >
                      {isGeneratingPDF ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                          {translations.generating_pdf || "Generando PDF..."}
                        </>
                      ) : (
                        <>
                          <i className="bi bi-download me-2"></i>
                          {translations.scarica_pdf || "Scarica PDF"}
                        </>
                      )}
                    </button>
                    
                    <Link 
                      href="/ristorante-bar/menu-completo"
                      className="btn-open-menu-page"
                    >
                      <i className="bi bi-eye me-2"></i>
                      {translations.view_menu_online || "Vedi Online"}
                    </Link>
                    
                    <button 
                      className="btn-copy-link"
                      onClick={copyMenuLink}
                    >
                      <i className="bi bi-clipboard me-2"></i>
                      {translations.copy_link || "Copia Link"}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {showFullMenu && !showQRCode && (
              <div className="full-menu mt-4">
                <div className="full-menu-content">
                  <h4 className="full-menu-title">{translations.menu_completo || "Menu"}</h4>
                  <div className="row">
                    <div className="col-md-4">
                      <h5 className="menu-category">{translations.antipasti || "Antipasti"}</h5>
                      <ul className="menu-list">
                        <li>
                          <span>Crudo di Scampi</span>
                          <span>€28</span>
                        </li>
                        <li>
                          <span>Bruschetta al Tartufo</span>
                          <span>€24</span>
                        </li>
                        <li>
                          <span>Carpaccio di Manzo</span>
                          <span>€26</span>
                        </li>
                      </ul>
                    </div>
                    <div className="col-md-4">
                      <h5 className="menu-category">{translations.primi_piatti || "Primi"}</h5>
                      <ul className="menu-list">
                        <li>
                          <span>Ravioli di Ricotta e Spinaci</span>
                          <span>€24</span>
                        </li>
                        <li>
                          <span>Risotto ai Funghi Porcini</span>
                          <span>€26</span>
                        </li>
                        <li>
                          <span>Spaghetti alle Vongole</span>
                          <span>€25</span>
                        </li>
                      </ul>
                    </div>
                    <div className="col-md-4">
                      <h5 className="menu-category">{translations.secondi_piatti || "Secondi"}</h5>
                      <ul className="menu-list">
                        <li>
                          <span>Filetto di Manzo</span>
                          <span>€38</span>
                        </li>
                        <li>
                          <span>Orata al Forno</span>
                          <span>€32</span>
                        </li>
                        <li>
                          <span>Fassona al Tartufo</span>
                          <span>€42</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Esperienza Cena */}
      <section className="dining-experience py-5">
        <div className="container">
          <div className="experience-card">
            <div className="row">
              {translations.esperienze?.map((experience, index) => (
                <div key={index} className="col-lg-4">
                  <div className="experience-icon">
                    <i className={`${
                      index === 0 ? 'fa-solid fa-wine-glass' : 
                      index === 1 ? 'bi bi-people' : 
                      'bi bi-stars'
                    }`}></i>
                  </div>
                  <h3 className="experience-title">{experience.title}</h3>
                  <p className="experience-description">
                    {experience.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bar Lounge Moderno */}
      <section className="bar-section-modern py-5" ref={barSectionRef}>
        <div className="container">
          <div className="row align-items-center mb-5">
            <div className="col-lg-6">
              <div className="intro-image clickable-image" 
                   onClick={() => handleImageClick("https://images.unsplash.com/photo-1578474846511-04ba529f0b88?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")}>
                <img 
                  src="https://images.unsplash.com/photo-1578474846511-04ba529f0b88?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
                  alt={translations.image_alt?.bar_interior || "Interno del bar lounge"} 
                  className="img-fluid rounded"
                />
                <div className="image-overlay">
                  <i className="bi bi-zoom-in"></i>
                  <span>{translations.image_overlay_text || "Clicca per ingrandire"}</span>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="intro-content ps-lg-5">
                <h2 className="section-title mb-4">
                  <span className="title-accent">{translations.bar_title_accent || " IL NOSTRO"}</span>
                  {translations.bar_intro_title || "Bar & Lounge"}
                </h2>
                <div className="title-underline"></div>
                <p className="intro-text">
                  {translations.bar_intro_text || "Un'atmosfera sofisticata e accogliente dove mixology incontra l'arte dell'ospitalità. Il nostro bar offre una selezione curata di cocktail classici e creativi, oltre a un'ampia scelta di distillati e vini pregiati."}
                </p>
                <div className="bartender-signature">
                  <div className="bartender-avatar">
                    <i className="bi bi-cup-straw"></i>
                  </div>
                  <div>
                    <h5 className="bartender-name">{translations.bartender_name || "Head Bartender Marco Bianchi"}</h5>
                    <p className="bartender-quote">{translations.bartender_quote || "\"Ogni cocktail racconta una storia attraverso i suoi ingredienti e la sua presentazione.\""}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Cocktail Signature */}
          <div className="text-center mb-5">
            <h2 className="section-title">{translations.cocktail_signature_title || "Cocktail Signature"}</h2>
            <div className="title-underline mx-auto"></div>
            <p className="section-subtitle">{translations.cocktail_signature_subtitle || "Creazioni esclusive del nostro Head Bartender"}</p>
          </div>

          <div className="row g-4 mb-5">
            {translations.cocktails?.map((cocktail, index) => (
              <div key={index} className="col-md-4">
                <div className="cocktail-card-modern">
                  <div className="cocktail-header-modern">
                    <div className="cocktail-badge-modern">
                      <i className={`bi ${cocktail.icon} me-2`}></i>
                      {cocktail.category}
                    </div>
                    <div className="cocktail-price-modern">{cocktail.price}</div>
                  </div>
                  <div className="cocktail-content-modern">
                    <h3 className="cocktail-name-modern">{cocktail.name}</h3>
                    <p className="cocktail-description-modern">{cocktail.description}</p>
                    
                    <div className="cocktail-ingredients-modern">
                      <h5 className="ingredients-title">
                        <i className="bi bi-droplet me-2"></i>
                        {translations.ingredients || "Ingredienti"}
                      </h5>
                      <ul className="ingredients-list">
                        {cocktail.ingredients.map((ingredient, idx) => (
                          <li key={idx}>
                            <i className="bi bi-check-circle-fill"></i>
                            {ingredient}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="cocktail-glass-modern">
                      <i className="bi bi-cup-straw me-2"></i>
                      {cocktail.glass}
                    </div>
                  </div>
                  <button 
                    className="btn-order-cocktail-modern"
                    onClick={() => toast.info(translations.order_placed || "Ordine inviato alla cucina!", {
                      position: "top-right",
                      autoClose: 3000,
                    })}
                  >
                    <i className="bi bi-plus-circle me-2"></i>
                    {translations.order_cocktail || "Ordina"}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Wine Selection Moderna */}
          <div className="wine-selection-modern mt-5">
            <div className="wine-selection-card-modern">
              <div className="row align-items-center">
                <div className="col-lg-8">
                  <h2 className="section-title-wine mb-4">
                    <span className="title-accent">{translations.wine_selection_accent || "LA NOSTRA"}</span>
                    {translations.wine_selection_title || "Selezione Vini"}
                  </h2>
                  <p className="wine-description-modern">
                    {translations.wine_selection_description || "Una selezione accurata di oltre 200 etichette provenienti dalle migliori cantine italiane e internazionali. Il nostro sommelier è a disposizione per guidarvi nella scelta perfetta per ogni occasione."}
                  </p>
                  
                  <div className="wine-stats-modern">
                    {translations.wine_stats?.map((stat, index) => (
                      <div key={index} className="stat-item-modern">
                        <div className="stat-number-modern">{stat.number}</div>
                        <div className="stat-label-modern">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="col-lg-4">
                  <div 
                    className="wine-image clickable-image"
                    onClick={() => handleImageClick("https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")}
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
                      alt={translations.image_alt?.wine_cellar || "Cantina dei vini"} 
                      className="img-fluid rounded"
                    />
                    <div className="image-overlay">
                      <i className="bi bi-zoom-in"></i>
                      <span>{translations.image_overlay_text || "Clicca per ingrandire"}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="wine-categories-modern mt-5">
                <div className="row g-4">
                  {translations.wine_categories?.map((category, index) => (
                    <div key={index} className="col-md-3">
                      <div className="category-item-modern">
                        <div className="category-icon-modern">
                          <i className={`bi ${category.icon}`}></i>
                        </div>
                        <div>
                          <h5 className="category-title-modern">{category.title}</h5>
                          <p className="category-count-modern">
                            {category.count} {translations.labels || "etichette"}
                          </p>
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

      {/* Galleria Bar */}
      <section className="bar-gallery py-5">
        <div className="container">
          <h2 className="section-title text-center mb-5">
            {translations.gallery_bar || 'Il Nostro Bar & Lounge'}
          </h2>
          
          <div className="gallery-grid">
            <div className="row g-3">
              {barImages.map((image, index) => (
                <div key={index} className="col-md-4">
                  <div 
                    className="gallery-item"
                    onClick={() => handleImageClick(image.src)} 
                  >
                    <img src={image.src} alt={image.alt} className="img-fluid" />
                    <div className="gallery-overlay">
                      <i className="bi bi-zoom-in"></i>
                      <span>{translations.image_overlay_text || "Clicca per ingrandire"}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Galleria */}
      <section className="restaurant-gallery py-5">
        <div className="container">
          <h2 className="section-title text-center mb-5">
            {translations.gallery_ristorante || 'Il Nostro Ristorante'}
          </h2>
          
          <div className="gallery-grid">
            <div className="row g-3">
              {restaurantImages.map((image, index) => (
                <div key={index} className="col-md-4">
                  <div 
                    className="gallery-item"
                    onClick={() => handleImageClick(image.src)} 
                  >
                    <img src={image.src} alt={image.alt} className="img-fluid" />
                    <div className="gallery-overlay">
                      <i className="bi bi-zoom-in"></i>
                      <span>{translations.image_overlay_text || "Clicca per ingrandire"}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Modal per immagine ingrandita */}
      {showImageModal && selectedImage && (
        <div className="image-modal-overlay" onClick={closeImageModal}>
          <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal-btn" onClick={closeImageModal}>
              <i className="bi bi-x-lg"></i>
            </button>
            <img src={selectedImage} alt="Immagine ingrandita" className="modal-image" />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default RistoranteBar;