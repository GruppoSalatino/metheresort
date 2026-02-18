import React, { useState, useEffect, useRef } from 'react';
import { Head, Link } from "@inertiajs/react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import QRCodeComponent from '../../Components/QRCodeComponent';
import Navbar from "../../Components/Navbar";
import ModalBooking from "../../Components/ModalBooking";
import Footer from "../../Components/Footer";
import CtaBookingBtn from "../../Components/CtaBookingBtn";
import CookieConsent from '../../Components/CookieConsent';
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
  const [translations, setTranslations] = useState(translationsMap.it);
  const [currentLocale, setCurrentLocale] = useState("it");
  const [scrolling, setScrolling] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [isGeneratingSanValentinoPDF, setIsGeneratingSanValentinoPDF] = useState(false);
  const [menuUrl, setMenuUrl] = useState('');
  
  // Lightbox state
  const [lightbox, setLightbox] = useState({ 
    open: false, 
    src: "", 
    currentIndex: 0,
    images: [] 
  });
  
  const ristoranteSectionRef = useRef(null);
  const barSectionRef = useRef(null);
  const qrCodeRef = useRef(null);

  // Imposta l'URL del menu
  useEffect(() => {
    const url = `${window.location.origin}/ristorante-bar/menu`;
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

  // Specialità
  const specialties = [
    {
      id: 1,
      name: "Coda di polpo",
      englishName: "Octopus tail",
      description: "Polpo alla griglia, patate allo zafferano, cipolla di Acquaviva e gocce di primitivo",
      englishDescription: "Grilled octopus, saffron potatoes, Acquaviva onion and drops of red wine Primitivo",
      categoryKey: "antipasti",
      price: "€15"
    },
    {
      id: 2,
      name: "Il panciotto in doppio petto",
      englishName: "The double-breasted waistcoat",
      description: "Tortello melanzane e provola, burro salvia e cardoncelli",
      englishDescription: "Tortello pasta filled with eggplant and provola cheese, sage butter and cardoncelli",
      categoryKey: "primi_piatti",
      price: "€15"
    },
    {
      id: 3,
      name: "Costoletta mon amour",
      englishName: "Rib lamb mon amour",
      description: "Costoletta di agnello arrosto, caponatina di verdure al vapore, patate al rosmarino",
      englishDescription: "Roast lamb chop, steamed vegetables, rosemary potatoes",
      categoryKey: "secondi_piatti",
      price: "€15"
    }
  ];

  // Menu completo dal PDF - 3 piatti per categoria
  const fullMenu = {
    appetizers: [
      { name: "Il cartoccio della tradizione", price: "€6" },
      { name: "Friselline con mousse dell'Orto", price: "€6" },
      { name: "Pane burro all'arancia e alici del cantabrico", price: "€8" }
    ],
    starters: [
      { name: "Sua Maestà La Parmigiana", price: "€8" },
      { name: "Il caciocavallo bacia la guancia", price: "€12" },
      { name: "Coda di polpo", price: "€15" }
    ],
    pasta: [
      { name: "Intramontabile orecchietta", price: "€10" },
      { name: "Cozze e fagioli", price: "€12" },
      { name: "Il panciotto in doppio petto", price: "€15" }
    ],
    mainCourses: [
      { name: "La pignata", price: "€12" },
      { name: "Rosetta e la Zampina", price: "€10" },
      { name: "Costoletta mon amour", price: "€15" }
    ],
    dessert: [
      { name: "Millefoglie di ncartiddati", price: "€6" },
      { name: "Mandorle e limone", price: "€6" },
      { name: "Borsci tentazioni", price: "€6" }
    ]
  };

  // Immagini Ristorante
  const restaurantImages = [
    {
      src: "/images/ristorante_bar/ristorante/sala_ristorante4.jpg",
      alt: translations.image_alt?.restaurant || "Ristorante interno elegante"
    },
    {
      src: "/images/ristorante_bar/ristorante/sala_ristorante3.jpg",
      alt: translations.image_alt?.table || "Tavolo apparecchiato"
    },
    {
      src: "/images/ristorante_bar/ristorante/sala_ristorante5.jpg",
      alt: translations.image_alt?.garden || "Vista sul giardino"
    },
  ];

  // Immagini Bar
  const barImages = [
    {
      src: "/images/ristorante_bar/bar/item_bar1.jpg",
      alt: translations.image_alt?.bar_lounge || "Cocktail Bar Lounge"
    },
    {
      src: "/images/ristorante_bar/bar/DSC_8418.jpg",
      alt: translations.image_alt?.cocktail_bar || "Bar Man Cocktail"
    },
    {
      src: "/images/ristorante_bar/bar/item_bar3.jpg",
      alt: translations.image_alt?.bar_terrace || "Dolci"
    },
  ];

  // Immagine cantina
  const wineCellarImage = {
    src: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    alt: translations.image_alt?.wine_cellar || "Cantina vini"
  };

  // Raccogli tutte le immagini per il lightbox
  const getAllImages = () => {
    const allImages = [];
    
    // Aggiungi immagini ristorante
    restaurantImages.forEach(img => {
      allImages.push({
        src: img.src,
        alt: img.alt,
        category: 'ristorante'
      });
    });
    
    // Aggiungi immagini bar
    barImages.forEach(img => {
      allImages.push({
        src: img.src,
        alt: img.alt,
        category: 'bar'
      });
    });
    
    // Aggiungi immagine cantina
    allImages.push({
      src: wineCellarImage.src,
      alt: wineCellarImage.alt,
      category: 'cantina'
    });
    
    return allImages;
  };

  // Funzioni Lightbox
  const openLightbox = (src, index, imagesArray) => {
    // Trova l'indice corretto nell'array completo di tutte le immagini
    const allImages = getAllImages();
    const imageIndex = allImages.findIndex(img => img.src === src);
    
    setLightbox({ 
      open: true, 
      src, 
      currentIndex: imageIndex !== -1 ? imageIndex : index,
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
    if (e.target.classList.contains('ristorante-lightbox') || 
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
    const allImages = getAllImages();
    allImages.forEach(img => {
      const image = new Image();
      image.src = img.src;
    });
  }, []);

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

  // Funzione per scaricare il PDF del menu San Valentino
  // const downloadSanValentinoMenuPDF = async () => {
  //   try {
  //     setIsGeneratingSanValentinoPDF(true);
      
  //     const pdfUrl = '/menu-pdf/menu-sanvalentino.jpeg';
      
  //     if (window.location.protocol === 'https:') {
  //       const link = document.createElement('a');
  //       link.href = pdfUrl;
  //       link.download = `menu-sanvalentino.jpeg`;
  //       document.body.appendChild(link);
  //       link.click();
  //       document.body.removeChild(link);
  //     } else {
  //       try {
  //         const response = await fetch(pdfUrl);
  //         if (!response.ok) {
  //           throw new Error(`Errore HTTP: ${response.status}`);
  //         }
          
  //         const blob = await response.blob();
  //         const blobUrl = window.URL.createObjectURL(blob);
          
  //         const link = document.createElement('a');
  //         link.href = blobUrl;
  //         link.download = `menu-sanvalentino.jpeg`;
  //         link.style.display = 'none';
          
  //         document.body.appendChild(link);
  //         link.click();
          
  //         setTimeout(() => {
  //           document.body.removeChild(link);
  //           window.URL.revokeObjectURL(blobUrl);
  //         }, 100);
          
  //       } catch (fetchError) {
  //         console.error('Errore fetch:', fetchError);
  //         window.open(pdfUrl, '_blank');
          
  //         toast.info(translations.pdf_opened_new_tab || "PDF aperto in nuova scheda. Puoi salvarlo manualmente con Ctrl+S o Cmd+S", {
  //           position: "top-right",
  //           autoClose: 4000,
  //         });
          
  //         setIsGeneratingSanValentinoPDF(false);
  //         return;
  //       }
  //     }
      
  //     setIsGeneratingSanValentinoPDF(false);
      
  //     toast.success(translations.sanvalentino_pdf_download_success || "Menu San Valentino scaricato con successo!", {
  //       position: "top-right",
  //       autoClose: 3000,
  //     });
      
  //   } catch (error) {
  //     console.error('Errore nel download del PDF San Valentino:', error);
  //     setIsGeneratingSanValentinoPDF(false);
      
  //     try {
  //       const pdfUrl = '/menu-sanvalentino.jpeg';
  //       const xhr = new XMLHttpRequest();
  //       xhr.open('GET', pdfUrl, true);
  //       xhr.responseType = 'blob';
        
  //       xhr.onload = function() {
  //         if (this.status === 200) {
  //           const blob = this.response;
  //           const blobUrl = window.URL.createObjectURL(blob);
            
  //           const link = document.createElement('a');
  //           link.href = blobUrl;
  //           link.download = `menu-sanvalentino.jpeg`;
  //           link.click();
            
  //           window.URL.revokeObjectURL(blobUrl);
  //         } else {
  //           window.open(pdfUrl, '_blank');
            
  //           toast.info(translations.pdf_opened_new_tab || "PDF aperto in nuova scheda. Usa 'Salva con nome' dal menu del browser.", {
  //             position: "top-right",
  //             autoClose: 4000,
  //           });
  //         }
  //       };
        
  //       xhr.send();
        
  //     } catch (finalError) {
  //       toast.error(translations.sanvalentino_pdf_download_error || "Errore nel download del menu San Valentino. Prova ad aprirlo manualmente.", {
  //         position: "top-right",
  //         autoClose: 3000,
  //       });
  //     }
  //   }
  // };

  // Funzione per scaricare il PDF del menu normale
  const downloadMenuPDF = async () => {
    try {
      setIsGeneratingPDF(true);
      
      const pdfUrl = '/menu-pdf/menu_MIRR_Gennaio2026.pdf';
      
      if (window.location.protocol === 'https:') {
        const link = document.createElement('a');
        link.href = pdfUrl;
        link.download = `menu_MIRR_Gennaio2026.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        try {
          const response = await fetch(pdfUrl);
          if (!response.ok) {
            throw new Error(`Errore HTTP: ${response.status}`);
          }
          
          const blob = await response.blob();
          const blobUrl = window.URL.createObjectURL(blob);
          
          const link = document.createElement('a');
          link.href = blobUrl;
          link.download = `menu_MIRR_Gennaio2026.pdf`;
          link.style.display = 'none';
          
          document.body.appendChild(link);
          link.click();
          
          setTimeout(() => {
            document.body.removeChild(link);
            window.URL.revokeObjectURL(blobUrl);
          }, 100);
          
        } catch (fetchError) {
          console.error('Errore fetch:', fetchError);
          window.open(pdfUrl, '_blank');
          
          toast.info(translations.pdf_opened_new_tab || "PDF aperto in nuova scheda. Puoi salvarlo manualmente con Ctrl+S o Cmd+S", {
            position: "top-right",
            autoClose: 4000,
          });
          
          setIsGeneratingPDF(false);
          return;
        }
      }
      
      setIsGeneratingPDF(false);
      
      toast.success(translations.pdf_download_success || "PDF scaricato con successo!", {
        position: "top-right",
        autoClose: 3000,
      });
      
    } catch (error) {
      console.error('Errore nel download del PDF:', error);
      setIsGeneratingPDF(false);
      
      try {
        const pdfUrl = '/menu_MIRR_Gennaio2026.pdf';
        const xhr = new XMLHttpRequest();
        xhr.open('GET', pdfUrl, true);
        xhr.responseType = 'blob';
        
        xhr.onload = function() {
          if (this.status === 200) {
            const blob = this.response;
            const blobUrl = window.URL.createObjectURL(blob);
            
            const link = document.createElement('a');
            link.href = blobUrl;
            link.download = `menu_MIRR_Gennaio2026.pdf`;
            link.click();
            
            window.URL.revokeObjectURL(blobUrl);
          } else {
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
        });
      }
    }
  };

  // Funzione per copiare il link del menu
  const copyMenuLink = () => {
    const fullUrl = `${window.location.origin}/ristorante-bar/menu`;
    navigator.clipboard.writeText(fullUrl)
      .then(() => {
        toast.success(translations.link_copied || "Link copiato negli appunti!", {
          position: "top-right",
          autoClose: 3000,
        });
      })
      .catch(err => {
        console.error('Errore nella copia:', err);
        toast.error(translations.copy_error || "Errore nella copia del link", {
          position: "top-right",
          autoClose: 3000,
        });
      });
  };

  /* =========================
    SEO CONFIG – RISTORANTE & BAR PAGE
  ========================= */
  const baseUrl = "https://www.metheresort.it";
  const pageUrl = `${baseUrl}/ristorante-bar`;
  const ogImage = `${baseUrl}/images/ristorante_bar/ristorante/hero_image.jpeg`;

  const seoByLocale = {
    it: {
      title: "Ristorante & Bar | Methe Resort",
      description: "Scopri il ristorante e il bar del Methe Resort: piatti tradizionali e innovativi, selezione vini e cocktail esclusivi in un ambiente elegante."
    },
    en: {
      title: "Restaurant & Bar | Methe Resort",
      description: "Discover the restaurant and bar at Methe Resort: traditional and innovative dishes, exclusive wine selection and cocktails in an elegant setting."
    },
    fr: {
      title: "Restaurant & Bar | Methe Resort",
      description: "Découvrez le restaurant et le bar du Methe Resort : plats traditionnels et innovants, sélection exclusive de vins et cocktails dans un cadre élégant."
    },
    de: {
      title: "Restaurant & Bar | Methe Resort",
      description: "Entdecken Sie das Restaurant und die Bar im Methe Resort: traditionelle und innovative Gerichte, exklusive Wein- und Cocktailauswahl in elegantem Ambiente."
    }
  };

  const seo = seoByLocale[currentLocale] || seoByLocale.it;

  return (
    <div className="ristorante-bar-page">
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
            "@type": "Restaurant",
            "name": "Ristorante & Bar Methe Resort",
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
      <CookieConsent />

      {/* Hero Section */}
      <section className="restaurant-hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title mt-5">{translations.ristorante_hero_title || "Gusto & Eleganza"}</h1>
            <p className="hero-subtitle">
              {translations.ristorante_hero_subtitle || "Un viaggio sensoriale tra tradizione culinaria e innovazione, dove ogni piatto racconta una storia di passione e territorio."}
            </p>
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

      {/* Ristorante Intro con foto cliccabile e logo */}
      <section className="restaurant-intro py-5" ref={ristoranteSectionRef}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="restaurant-intro-content">
                <h2 className="restaurant-section-title mb-4">
                  <div className="restaurant-title-line">
                    <img
                      src="/images/loghi/MIRR_Methe_agrirestaurant_logo_nopayoff-removebg-preview.png"
                      alt="Logo Methe Resort"
                      className="restaurant-title-logo mb-5"
                    />
                    <span className="restaurant-title-accent mb-4">
                      {translations.ristorante_title_accent || "IL NOSTRO"}
                    </span>
                  </div>
                </h2>
                <div className="restaurant-title-main">
                  {translations.ristorante_intro_title}
                </div>
                <div className="restaurant-title-underline"></div>
                <p className="restaurant-intro-text ">
                  {translations.ristorante_intro_text}
                </p>
              </div>
            </div>
            <div className="col-lg-6 position-relative">
              <div 
                className="intro-image clickable-image position-relative" 
                onClick={() => openLightbox("/images/ristorante_bar/ristorante/sala_ristorante6.jpeg", 3, restaurantImages)}
              >
                <img 
                  src="/images/ristorante_bar/ristorante/sala_ristorante6.jpeg" 
                  alt={translations.image_alt?.chef || "Chef al lavoro"} 
                  className="img-fluid"
                />
                <div className="intro-logo-overlay position-absolute bottom-0 end-0 m-3">
                  <div className="intro-logo-circle bg-white rounded-circle p-2 shadow-sm border border-light">
                    <img 
                      src="/images/loghi/MIRR_Methe_agrirestaurant_logo_color.png" 
                      alt="Logo Methe Resort" 
                      className="intro-logo-mini"
                      style={{ width: "100px", height: "100px", objectFit: "contain" }}
                    />
                  </div>
                </div>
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
            <h2 className="restaurant-section-title">{translations.specialita_title || "Le Nostre Specialità"}</h2>
            <div className="restaurant-title-underline mx-auto"></div>
            <p className="section-subtitle">{translations.specialita_subtitle || "Piatti iconici che rappresentano la filosofia della nostra cucina"}</p>
          </div>

          <div className="row g-3 g-md-4 justify-content-center">
            {specialties.map((dish) => (
              <div key={dish.id} className="col-12 col-sm-6 col-lg-4 mb-3">
                <div className="d-flex justify-content-center">
                  <div 
                    className={`dish-card-modern ${selectedDish === dish.id ? 'selected' : ''}`}
                    onClick={() => setSelectedDish(selectedDish === dish.id ? null : dish.id)}
                  >
                    <div className="dish-header">
                      <div className="dish-badge-modern text-truncate">{translations[dish.categoryKey] || dish.categoryKey}</div>
                      <div className="dish-price-modern">{dish.price}</div>
                    </div>
                    <div className="dish-content-modern">
                      <h3 className="dish-name-modern">{dish.name}</h3>
                      <p className="dish-english-name-modern">{dish.englishName}</p>
                      <p className="dish-description-modern">{dish.description}</p>
                      <p className="dish-english-description-modern">{dish.englishDescription}</p>
                      <div className="dish-highlight">
                        <i className="bi bi-star-fill"></i>
                        <span>{translations.specialita_della_casa || "Specialità della casa"}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 text-center">
            <div className="menu-actions">
              <button 
                className="btn-view-menu-modern"
                onClick={() => {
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

            {/* Banner San Valentino */}
            {/* <div className="sanvalentino-banner">
              <div className="container">
                <div className="sanvalentino-content">
                  <div className="sanvalentino-hearts">
                    <i className="bi bi-heart-fill"></i>
                    <i className="bi bi-heart"></i>
                    <i className="bi bi-heart-fill"></i>
                  </div>
                  <h3 className="sanvalentino-title">{translations.title_menu_sanValentino}</h3>
                  <p className="sanvalentino-text">
                    {translations.subtitle_menu_sanValentino}
                  </p>
                  <button 
                    className="btn-sanvalentino-download"
                    onClick={downloadSanValentinoMenuPDF}
                    disabled={isGeneratingSanValentinoPDF}
                  >
                    {isGeneratingSanValentinoPDF ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        {translations.generating_pdf || "Generando PDF..."}
                      </>
                    ) : (
                      <>
                        <i className="bi bi-heart-fill me-2"></i>
                        {translations.download_menu_sanValentino}
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div> */}
            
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
                        <QRCodeComponent 
                            url={menuUrl}
                            size={window.innerWidth < 768 ? 120 : 150}
                          />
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
                          <i className="bi bi-download"></i>
                          {translations.scarica_pdf || "Scarica PDF"}
                        </>
                      )}
                    </button>
                    
                    <Link 
                      href="/ristorante-bar/menu"
                      className="btn-open-menu-page"
                    >
                      <i className="bi bi-eye"></i>
                      {translations.view_menu_online || "Vedi Online"}
                    </Link>
                    
                    <button 
                      className="btn-copy-link"
                      onClick={copyMenuLink}
                    >
                      <i className="bi bi-clipboard"></i>
                      {translations.copy_link || "Copia Link"}
                    </button>

                    {/* <button 
                      className="btn-sanvalentino-inline"
                      onClick={downloadSanValentinoMenuPDF}
                      disabled={isGeneratingSanValentinoPDF}
                    >
                      <i className="bi bi-heart-fill me-1"></i>
                      {isGeneratingSanValentinoPDF 
                        ? translations.generating_pdf || "Generando..." 
                        : translations.download_menu_sanValentino || "San Valentino"
                      }
                    </button> */}
                  </div>
                </div>
              </div>
            )}

            {showFullMenu && !showQRCode && (
              <div className="full-menu mt-4">
                <div className="full-menu-content">
                  <h4 className="full-menu-title">{translations.menu_completo || "Menu MIRR - Gennaio 2026"}</h4>
                  <div className="row">
                    <div className="col-12 col-md-6 col-lg-4 mb-4">
                      <h5 className="menu-category">{translations.stuzzicherie || "Stuzzicherie"}</h5>
                      <ul className="menu-list">
                        {fullMenu.appetizers.map((item, index) => (
                          <li key={index}>
                            <span>{item.name}</span>
                            <span>{item.price}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="col-12 col-md-6 col-lg-4 mb-4">
                      <h5 className="menu-category">{translations.antipasti}</h5>
                      <ul className="menu-list">
                        {fullMenu.starters.map((item, index) => (
                          <li key={index}>
                            <span>{item.name}</span>
                            <span>{item.price}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="col-12 col-md-6 col-lg-4 mb-4">
                      <h5 className="menu-category">{translations.primi_piatti}</h5>
                      <ul className="menu-list">
                        {fullMenu.pasta.map((item, index) => (
                          <li key={index}>
                            <span>{item.name}</span>
                            <span>{item.price}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="col-12 col-md-6 col-lg-4 mb-4">
                      <h5 className="menu-category">{translations.secondi_piatti || "Secondi piatti"}</h5>
                      <ul className="menu-list">
                        {fullMenu.mainCourses.map((item, index) => (
                          <li key={index}>
                            <span>{item.name}</span>
                            <span>{item.price}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="col-12 col-md-6 col-lg-4 mb-4">
                      <h5 className="menu-category">{translations.dolci || "Dolci"}</h5>
                      <ul className="menu-list">
                        {fullMenu.dessert.map((item, index) => (
                          <li key={index}>
                            <span>{item.name}</span>
                            <span>{item.price}</span>
                          </li>
                        ))}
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
          <div className="experience-header">
            <h2 className="experience-title">{translations.experience_title}</h2>
            <p className="experience-subtitle">
              {translations.experience_subtitle}
            </p>
          </div>
          
          <div className="experience-card">
            <div className="experience-columns">
              {translations.esperienze?.map((experience, index) => (
                <div key={index} className="experience-column">
                  <div className="experience-item">
                    <div className="experience-icon-container">
                      <div className="experience-icon-circle">
                        <div className="experience-icon">
                          <i className={`${
                            index === 0 ? 'fa-solid fa-wine-glass' : 
                            index === 1 ? 'bi bi-people' : 
                            index === 2 ? 'bi bi-cup-straw' : 
                            'bi bi-stars'
                          }`}></i>
                        </div>
                      </div>
                    </div>
                    
                    <div className="experience-content">
                      <h3 className="experience-item-title">{experience.title}</h3>
                      <p className="experience-item-description">
                        {experience.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Galleria Ristorante */}
      <section className="restaurant-gallery py-5">
        <div className="container">
          <h2 className="section-title text-center mb-5">{translations.gallery_title || "Galleria Ristorante"}</h2>
          <div className="gallery-grid">
            <div className="row g-3">
              {restaurantImages.map((image, index) => (
                <div key={index} className="col-md-4">
                  <div 
                    className="gallery-item"
                    onClick={() => openLightbox(image.src, index, restaurantImages)} 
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

      {/* Bar Lounge Moderno */}
      <section className="bar-section-modern py-5" ref={barSectionRef}>
        <div className="container">
          <div className="row align-items-center mb-5">
            <div className="col-lg-6">
              <div className="intro-content ps-lg-5">
                <h2 className="bar-section-title mb-4">
                  <span className="bar-title-accent">{translations.bar_title_accent}</span>
                  {translations.bar_intro_title}
                </h2>
                <div className="restaurant-title-underline"></div>
                <p className="restaurant-intro-text">
                  {translations.bar_intro_text}
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div 
                className="intro-image clickable-image" 
                onClick={() => openLightbox("/images/ristorante_bar/bar/DSC_8212.jpg", 0, barImages)}
              >
                <img 
                  src="/images/ristorante_bar/bar/DSC_8212.jpg" 
                  alt={translations.image_alt?.bar_interior || "Interno del bar lounge"} 
                  className="img-fluid"
                />
                <div className="image-overlay">
                  <i className="bi bi-zoom-in"></i>
                  <span>{translations.image_overlay_text || "Clicca per ingrandire"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Wine Selection Moderna */}
          <div className="wine-selection-modern mt-5">
            <div className="wine-selection-card-modern">
              <div className="row align-items-center">
                <div className="col-12 col-sm-12 col-md-12 col-lg-6 col-xl-7 col-xxl-7">
                  <h2 className="section-title-wine mb-4">
                    {translations.wine_selection_title}
                  </h2>
                  <p className="wine-description-modern">
                    {translations.wine_selection_description}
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
                
                <div className="col-12 col-sm-12 col-md-12 col-lg-6 col-xl-5 col-xxl-5">
                  <div className="row">
                    <div className="col-12">
                      <div 
                        className="wine-image clickable-image"
                        onClick={() => openLightbox(wineCellarImage.src, 0, [wineCellarImage])}
                      >
                        <img 
                          src={wineCellarImage.src} 
                          alt={wineCellarImage.alt} 
                          className="img-fluid"
                        />
                        
                        <div className="wine-logo-overlay">
                          <div className="wine-logo-circle">
                            <img 
                              src="/images/loghi/LogoFabiana.png" 
                              alt="Logo Fabiana Wine Selection" 
                              className="wine-logo-mini"
                            />
                          </div>
                        </div>

                        <div className="image-overlay">
                          <i className="bi bi-zoom-in"></i>
                          <span>{translations.image_overlay_text}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="collaboration-section mt-5">
                    <p className="collaboration-text">
                      {translations.collaboration_text || "Scopri di più sulla nostra collaborazione con Fabiana Wine Selection visitando il loro sito ufficiale."}
                      <a 
                        href="https://www.fabianawines.it/" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="collaboration-link ms-2"
                      >
                        AZIENDA AGRICOLA FABIANA
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galleria Bar */}
      <section className="bar-gallery py-5">
        <div className="container">
          <h2 className="section-title text-center mb-5">{translations.bar_gallery_title || "Galleria Bar"}</h2>
          <div className="gallery-grid">
            <div className="row g-3">
              {barImages.map((image, index) => (
                <div key={index} className="col-md-4">
                  <div 
                    className="gallery-item"
                    onClick={() => openLightbox(image.src, index, barImages)} 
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

      {/* Lightbox - Versione come in Malvasia */}
      {lightbox.open && (
        <div 
          className="ristorante-lightbox" 
          onClick={handleLightboxClick}
        >
          <button className="ristorante-lightbox-close" onClick={closeLightbox}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          
          <div className="ristorante-lightbox-content">
            <img 
              src={lightbox.src} 
              alt="Galleria Ristorante & Bar"
              className="ristorante-lightbox-image"
            />
          </div>
          
          {/* Navigazione lightbox */}
          <div className="ristorante-lightbox-navigation">
            <button 
              className="ristorante-lightbox-btn ristorante-lightbox-prev"
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox(-1);
              }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            
            <div className="ristorante-lightbox-counter">
              {lightbox.currentIndex + 1} / {lightbox.images.length}
            </div>
            
            <button 
              className="ristorante-lightbox-btn ristorante-lightbox-next"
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

export default RistoranteBar;