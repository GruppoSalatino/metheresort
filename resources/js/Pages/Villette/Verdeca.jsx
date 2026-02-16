// src/Pages/Villette/Verdeca.jsx
import React, { useEffect, useState } from "react";
import { Head } from "@inertiajs/react";
import Navbar from "../../Components/Navbar";
import ModalBooking from "../../Components/ModalBooking";
import Testimonials from "../../Components/Testimonies";
import Footer from "../../Components/Footer";
import CtaBookingBtn from "../../Components/CtaBookingBtn";
import CookieConsent from '../../Components/CookieConsent';
import "./css/Villette.css";

// Import statico traduzioni per evitare dynamic import problematici in build
import itVillette from "../../../i18n/it/villette.json";
import enVillette from "../../../i18n/en/villette.json";
import frVillette from "../../../i18n/fr/villette.json";
import deVillette from "../../../i18n/de/villette.json";

const translationsMap = {
  it: itVillette,
  en: enVillette,
  fr: frVillette,
  de: deVillette,
};

const Verdeca = () => {
  const [translations, setTranslations] = useState(translationsMap.it || {});
  const [lightbox, setLightbox] = useState({ 
    open: false, 
    src: "", 
    currentIndex: 0 
  });
  const [currentLocale, setCurrentLocale] = useState("it");
  
  // Stato per il form di contatto con validazione
  const [formData, setFormData] = useState({
    nome: "",
    cognome: "",
    email: "",
    telefono: "",
    data_inizio: "",
    data_fine: "",
    messaggio: "",
    privacy: false,
  });
  
  // Stato per errori di validazione
  const [formErrors, setFormErrors] = useState({});
  
  const [formStatus, setFormStatus] = useState({
    submitting: false,
    success: false,
    error: false,
    message: ""
  });

  // Immagini galleria
  const images = [
    "/images/verdeca/01.jpg",
    "/images/verdeca/03.jpg",
    "/images/verdeca/05.jpg",
    "/images/verdeca/06.jpg",
    "/images/verdeca/verdeca1.jpg",
    "/images/verdeca/verdeca2.jpg",
    "/images/verdeca/verdeca3.jpg",
    "/images/verdeca/verdeca4.jpg",
    "/images/verdeca/verdeca5.jpg",
  ];

  // Configurazione dinamica per la villetta
  const villaConfig = {
    name: "Verdeca",
    slug: "verdeca",
    heroImage: "/images/verdeca.jpg",
    ogImage: "/images/verdeca/og.jpg",
    endpoint: "/api/contact/verdeca" // Endpoint specifico per questa villetta
  };

  /* =========================
     SEO CONFIG
  ========================= */
  const baseUrl = "http://test.metheresort.it"; 
  const pageUrl = `${baseUrl}/villette/${villaConfig.slug}`;
  const ogImage = `${baseUrl}${villaConfig.ogImage}`;

  const seoByLocale = {
    it: {
      title: `Villetta ${villaConfig.name} | Methe Resort`,
      description:
        `Villetta ${villaConfig.name} al Methe Resort: villetta esclusiva immersa nella natura pugliese con giardino privato, comfort moderni e massima tranquillità.`
    },
    en: {
      title: `${villaConfig.name} Villa | Methe Resort`,
      description:
        `${villaConfig.name} Villa at Methe Resort: a private villa surrounded by nature, with modern comforts and total privacy.`
    },
    fr: {
      title: `Villa ${villaConfig.name} | Methe Resort`,
      description:
        `Villa ${villaConfig.name} au Methe Resort : villa privée entourée par la nature avec jardin et services exclusifs.`
    },
    de: {
      title: `Villa ${villaConfig.name} | Methe Resort`,
      description:
        `Villa ${villaConfig.name} im Methe Resort: private Villa inmitten der Natur mit Garten und exklusivem Komfort.`
    }
  };

  const seo = seoByLocale[currentLocale] || seoByLocale.it;


  // Calcola rotazioni per polaroid
  const getRotation = (index) => {
    const rotations = [-3, 2, -1, 1, -2, 0];
    return rotations[index % rotations.length];
  };

  // Carica traduzioni in base alla lingua
  const loadTranslations = (locale) => {
    setTranslations(translationsMap[locale] || {});
    setCurrentLocale(locale);
  };

  // Ascolta evento cambio lingua globale
  useEffect(() => {
    const handleLangChange = (e) => {
      const locale = e.detail?.locale;
      if (!locale) return;
      loadTranslations(locale);
    };

    window.addEventListener("languageChanged", handleLangChange);
    return () =>
      window.removeEventListener("languageChanged", handleLangChange);
  }, []);

  const openLightbox = (src, index) => {
    setLightbox({ 
      open: true, 
      src, 
      currentIndex: index 
    });
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = (e) => {
    if (e) e.stopPropagation();
    setLightbox({ open: false, src: "", currentIndex: 0 });
    document.body.style.overflow = "auto";
  };

  const handleLightboxClick = (e) => {
    if (e.target.classList.contains('villette-lightbox') || 
        e.target.classList.contains('lightbox-close')) {
      closeLightbox(e);
    }
  };

  const navigateLightbox = (direction) => {
    let newIndex = lightbox.currentIndex + direction;
    if (newIndex < 0) newIndex = images.length - 1;
    if (newIndex >= images.length) newIndex = 0;
    
    setLightbox({ 
      open: true, 
      src: images[newIndex], 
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
    images.forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // FUNZIONE DI VALIDAZIONE COMPLETA - TUTTI I CAMPI OBBLIGATORI
  const validateForm = () => {
    const errors = {};
    
    // Validazione Nome
    if (!formData.nome || formData.nome.trim() === '') {
      errors.nome = translations.form_error_nome_required || "Il nome è obbligatorio";
    } else if (formData.nome.length < 2) {
      errors.nome = translations.form_error_nome_min || "Il nome deve contenere almeno 2 caratteri";
    } else if (formData.nome.length > 50) {
      errors.nome = translations.form_error_nome_max || "Il nome non può superare i 50 caratteri";
    } else if (!/^[a-zA-ZàèéìòùÀÈÉÌÒÙ\s'-]+$/.test(formData.nome)) {
      errors.nome = translations.form_error_nome_regex || "Il nome può contenere solo lettere, spazi e apostrofi";
    }
    
    // Validazione Cognome
    if (!formData.cognome || formData.cognome.trim() === '') {
      errors.cognome = translations.form_error_cognome_required || "Il cognome è obbligatorio";
    } else if (formData.cognome.length < 2) {
      errors.cognome = translations.form_error_cognome_min || "Il cognome deve contenere almeno 2 caratteri";
    } else if (formData.cognome.length > 50) {
      errors.cognome = translations.form_error_cognome_max || "Il cognome non può superare i 50 caratteri";
    } else if (!/^[a-zA-ZàèéìòùÀÈÉÌÒÙ\s'-]+$/.test(formData.cognome)) {
      errors.cognome = translations.form_error_cognome_regex || "Il cognome può contenere solo lettere, spazi e apostrofi";
    }
    
    // Validazione Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email || formData.email.trim() === '') {
      errors.email = translations.form_error_email_required || "L'email è obbligatoria";
    } else if (!emailRegex.test(formData.email)) {
      errors.email = translations.form_error_email_invalid || "Inserisci un indirizzo email valido";
    } else if (formData.email.length > 100) {
      errors.email = translations.form_error_email_max || "L'email non può superare i 100 caratteri";
    }
    
    // Validazione Telefono - OBBLIGATORIO
    if (!formData.telefono || formData.telefono.trim() === '') {
      errors.telefono = translations.form_error_telefono_required || "Il telefono è obbligatorio";
    } else {
      // Prima sanitizza: rimuovi spazi e controlla caratteri
      const sanitizedValue = formData.telefono.replace(/[^0-9\s\+\-\(\)]/g, '');
      
      if (sanitizedValue !== formData.telefono) {
        errors.telefono = translations.form_error_telefono_invalid_char || "Il telefono può contenere solo numeri, spazi, +, -, ()";
      } else {
        const phoneDigits = formData.telefono.replace(/\s+/g, '').replace(/[^0-9]/g, '');
        
        if (phoneDigits.length < 8) {
          errors.telefono = translations.form_error_telefono_min || "Il telefono deve contenere almeno 8 cifre";
        } else if (phoneDigits.length > 15) {
          errors.telefono = translations.form_error_telefono_max || "Il telefono non può superare le 15 cifre";
        } else {
          // Controllo formato generale
          const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,5}[-\s.]?[0-9]{1,5}$/;
          if (!phoneRegex.test(formData.telefono)) {
            errors.telefono = translations.form_error_telefono_invalid_format || "Formato numero non valido";
          }
        }
      }
    }
    
    // Validazione Date - OBBLIGATORIE
    if (!formData.data_inizio) {
      errors.data_inizio = translations.form_error_data_inizio_required || "La data di check-in è obbligatoria";
    } else {
      const startDate = new Date(formData.data_inizio);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (startDate < today) {
        errors.data_inizio = translations.form_error_data_inizio_past || "La data di check-in non può essere nel passato";
      }
    }
    
    if (!formData.data_fine) {
      errors.data_fine = translations.form_error_data_fine_required || "La data di check-out è obbligatoria";
    } else if (formData.data_inizio && formData.data_fine) {
      const startDate = new Date(formData.data_inizio);
      const endDate = new Date(formData.data_fine);
      
      if (endDate <= startDate) {
        errors.data_fine = translations.form_error_data_fine_order || "La data di check-out deve essere successiva al check-in";
      }
    }
    
    // Validazione Messaggio
    if (!formData.messaggio || formData.messaggio.trim() === '') {
      errors.messaggio = translations.form_error_messaggio_required || "Il messaggio è obbligatorio";
    } else if (formData.messaggio.length < 10) {
      errors.messaggio = translations.form_error_messaggio_min || "Il messaggio deve contenere almeno 10 caratteri";
    } else if (formData.messaggio.length > 2000) {
      errors.messaggio = translations.form_error_messaggio_max || "Il messaggio non può superare i 2000 caratteri";
    }
    
    // Validazione Privacy
    if (!formData.privacy) {
      errors.privacy = translations.form_error_privacy_required || "Devi accettare la privacy policy per continuare";
    }
    
    return errors;
  };

  useEffect(() => {
    // Se ci sono errori, rigenera i messaggi con le nuove traduzioni
    if (Object.keys(formErrors).length > 0) {
      const updatedErrors = {};
      
      // Per ogni campo in errore, ricalcola il messaggio
      Object.keys(formErrors).forEach(fieldName => {
        // Usa la stessa logica di validateForm ma solo per i campi in errore
        switch(fieldName) {
          case 'nome':
            if (!formData.nome || formData.nome.trim() === '') {
              updatedErrors.nome = translations.form_error_nome_required;
            } else if (formData.nome.length < 2) {
              updatedErrors.nome = translations.form_error_nome_min;
            } else if (formData.nome.length > 50) {
              updatedErrors.nome = translations.form_error_nome_max;
            } else if (!/^[a-zA-ZàèéìòùÀÈÉÌÒÙ\s'-]+$/.test(formData.nome)) {
              updatedErrors.nome = translations.form_error_nome_regex;
            }
            break;
            
          case 'cognome':
            if (!formData.cognome || formData.cognome.trim() === '') {
              updatedErrors.cognome = translations.form_error_cognome_required;
            } else if (formData.cognome.length < 2) {
              updatedErrors.cognome = translations.form_error_cognome_min;
            } else if (formData.cognome.length > 50) {
              updatedErrors.cognome = translations.form_error_cognome_max;
            } else if (!/^[a-zA-ZàèéìòùÀÈÉÌÒÙ\s'-]+$/.test(formData.cognome)) {
              updatedErrors.cognome = translations.form_error_cognome_regex;
            }
            break;
            
          case 'email':
            if (!formData.email || formData.email.trim() === '') {
              updatedErrors.email = translations.form_error_email_required;
            } else {
              const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
              if (!emailRegex.test(formData.email)) {
                updatedErrors.email = translations.form_error_email_invalid;
              } else if (formData.email.length > 100) {
                updatedErrors.email = translations.form_error_email_max;
              }
            }
            break;
            
          case 'telefono':
            if (!formData.telefono || formData.telefono.trim() === '') {
              updatedErrors.telefono = translations.form_error_telefono_required;
            } else {
              const sanitizedValue = formData.telefono.replace(/[^0-9\s\+\-\(\)]/g, '');
              if (sanitizedValue !== formData.telefono) {
                updatedErrors.telefono = translations.form_error_telefono_invalid_char || "Il telefono può contenere solo numeri, spazi, +, -, ()";
              } else {
                const phoneDigits = formData.telefono.replace(/\s+/g, '').replace(/[^0-9]/g, '');
                if (phoneDigits.length < 8) {
                  updatedErrors.telefono = translations.form_error_telefono_min;
                } else if (phoneDigits.length > 15) {
                  updatedErrors.telefono = translations.form_error_telefono_max;
                } else {
                  const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,5}[-\s.]?[0-9]{1,5}$/;
                  if (!phoneRegex.test(formData.telefono)) {
                    updatedErrors.telefono = translations.form_error_telefono_invalid_format;
                  }
                }
              }
            }
            break;
            
          case 'data_inizio':
            if (!formData.data_inizio) {
              updatedErrors.data_inizio = translations.form_error_data_inizio_required;
            } else {
              const startDate = new Date(formData.data_inizio);
              const today = new Date();
              today.setHours(0, 0, 0, 0);
              if (startDate < today) {
                updatedErrors.data_inizio = translations.form_error_data_inizio_past;
              }
            }
            break;
            
          case 'data_fine':
            if (!formData.data_fine) {
              updatedErrors.data_fine = translations.form_error_data_fine_required;
            } else if (formData.data_inizio && formData.data_fine) {
              const startDate = new Date(formData.data_inizio);
              const endDate = new Date(formData.data_fine);
              if (endDate <= startDate) {
                updatedErrors.data_fine = translations.form_error_data_fine_order;
              }
            }
            break;
            
          case 'messaggio':
            if (!formData.messaggio || formData.messaggio.trim() === '') {
              updatedErrors.messaggio = translations.form_error_messaggio_required;
            } else if (formData.messaggio.length < 10) {
              updatedErrors.messaggio = translations.form_error_messaggio_min;
            } else if (formData.messaggio.length > 2000) {
              updatedErrors.messaggio = translations.form_error_messaggio_max;
            }
            break;
            
          case 'privacy':
            if (!formData.privacy) {
              updatedErrors.privacy = translations.form_error_privacy_required;
            }
            break;
            
          default:
            updatedErrors[fieldName] = formErrors[fieldName];
        }
      });
      
      setFormErrors(updatedErrors);
    }
  }, [translations]); 

  // Gestione input form con validazione in tempo reale
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: newValue
    }));
    
    // Rimuovi errore per il campo modificato
    if (formErrors[name]) {
      setFormErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
    
    // Validazione specifica per email in tempo reale
    if (name === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value) && value.length > 0) {
        setFormErrors(prev => ({
          ...prev,
          email: translations.form_error_email_invalid || "Inserisci un indirizzo email valido"
        }));
      }
    }
    
    // Validazione telefono in tempo reale
    if (name === 'telefono') {
      if (!value) {
        // Campo vuoto - errore immediato (obbligatorio)
        setFormErrors(prev => ({
          ...prev,
          telefono: translations.form_error_telefono_required || "Il telefono è obbligatorio"
        }));
      } else {
        // Permetti solo numeri, spazi, +, -, parentesi
        const sanitizedValue = value.replace(/[^0-9\s\+\-\(\)]/g, '');
        
        // Se il valore è diverso da quello sanitizzato, significa che ci sono caratteri non validi
        if (sanitizedValue !== value) {
          setFormErrors(prev => ({
            ...prev,
            telefono: translations.form_error_telefono_invalid_char || "Il telefono può contenere solo numeri, spazi, +, -, ()"
          }));
        }
      }
    }
    
    // Validazione date in tempo reale
    if (name === 'data_inizio' && formData.data_fine) {
      const startDate = new Date(value);
      const endDate = new Date(formData.data_fine);
      
      if (endDate <= startDate) {
        setFormErrors(prev => ({
          ...prev,
          data_fine: translations.form_error_data_fine_order || "La data di check-out deve essere successiva al check-in"
        }));
      }
    }
    
    if (name === 'data_fine' && formData.data_inizio) {
      const startDate = new Date(formData.data_inizio);
      const endDate = new Date(value);
      
      if (endDate <= startDate) {
        setFormErrors(prev => ({
          ...prev,
          data_fine: translations.form_error_data_fine_order || "La data di check-out deve essere successiva al check-in"
        }));
      }
    }
  };

  // Invia form
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // VALIDAZIONE COMPLETA
    const errors = validateForm();
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setFormStatus({
        submitting: false,
        success: false,
        error: true,
        message: translations.form_error_validation || "Per favore, correggi gli errori nel form."
      });
      
      // Scrolla al primo errore
      const firstErrorField = Object.keys(errors)[0];
      const errorElement = document.getElementById(firstErrorField);
      if (errorElement) {
        errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        errorElement.focus();
      }
      
      return;
    }

    setFormStatus({
      submitting: true,
      success: false,
      error: false,
      message: ""
    });

    try {
      // Metodo 1: Cerca il token CSRF nel meta tag
      let csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
      
      // Metodo 2: Se non trovato, prova a cercare in un input nascosto comune
      if (!csrfToken) {
        const csrfInput = document.querySelector('input[name="_token"]');
        if (csrfInput) {
          csrfToken = csrfInput.value;
        }
      }
      
      // Metodo 3: Se ancora non trovato, prova a leggere dai cookie
      if (!csrfToken) {
        const cookieValue = document.cookie
          .split('; ')
          .find(row => row.startsWith('XSRF-TOKEN='))
          ?.split('=')[1];
        
        if (cookieValue) {
          csrfToken = decodeURIComponent(cookieValue);
        }
      }

      // Prepara gli headers
      const headers = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Accept-Language': currentLocale,
        'X-Requested-With': 'XMLHttpRequest'
      };

      // Aggiungi il token CSRF se disponibile
      if (csrfToken) {
        headers['X-CSRF-TOKEN'] = csrfToken;
      }

      const response = await fetch(villaConfig.endpoint, {
        method: 'POST',
        headers: headers,
        credentials: 'same-origin', // Importante per inviare i cookie di sessione
        body: JSON.stringify({
          nome: formData.nome.trim(),
          cognome: formData.cognome.trim(),
          email: formData.email.trim().toLowerCase(),
          telefono: formData.telefono ? formData.telefono.trim() : "",
          data_inizio: formData.data_inizio || "",
          data_fine: formData.data_fine || "",
          messaggio: formData.messaggio.trim(),
          privacy: formData.privacy,
          lingua: currentLocale,
          villa_type: villaConfig.slug,
          subject: `Richiesta informazioni Villetta ${villaConfig.name} - ${formData.nome.trim()} ${formData.cognome.trim()}`
        })
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setFormStatus({
          submitting: false,
          success: true,
          error: false,
          message: result.message || translations.form_success || "Grazie! La tua richiesta è stata inviata. Ti risponderemo al più presto."
        });
        
        // Reset form
        setFormData({
          nome: "",
          cognome: "",
          email: "",
          telefono: "",
          data_inizio: "",
          data_fine: "",
          messaggio: "",
          privacy: false,
        });
        setFormErrors({});
      } else {
        throw new Error(result.message || 'Errore nell\'invio della richiesta');
      }
    } catch (error) {
      console.error('Errore:', error);
      
      // Messaggio di errore più specifico per CSRF
      let errorMessage = error.message || translations.form_error_server || "Si è verificato un errore. Per favore, riprova più tardi o contattaci direttamente a info@metheresort.it";
      
      if (error.message.includes('CSRF') || error.message.includes('token')) {
        errorMessage = "Errore di validazione della sessione. Per favore, ricarica la pagina e riprova.";
      }
      
      setFormStatus({
        submitting: false,
        success: false,
        error: true,
        message: errorMessage
      });
    }
  };

  // Helper per ottenere testo errore
  const getErrorClass = (fieldName) => {
    return formErrors[fieldName] ? 'is-invalid' : '';
  };

  return (
    <>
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
            "@type": "Accommodation",
            "name": "Villetta Verdeca – Methe Resort",
            "url": pageUrl,
            "image": ogImage,
            "description": seo.description,
            "containedInPlace": {
              "@type": "Hotel",
              "name": "Methe Resort",
              "url": baseUrl
            },
            "amenityFeature": [
              { "@type": "LocationFeatureSpecification", "name": "Giardino privato", "value": true },
              { "@type": "LocationFeatureSpecification", "name": "Wi-Fi", "value": true },
              { "@type": "LocationFeatureSpecification", "name": "Aria condizionata", "value": true },
              { "@type": "LocationFeatureSpecification", "name": "Parcheggio privato", "value": true }
            ],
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
      <CookieConsent />

      {/* HERO */}
      <section
        className="section-hero"
        style={{ backgroundImage: "url('/images/verdeca/verdeca2.jpg')" }}
      >
        <div className="villetta-hero-overlay"></div>
        <div className="villetta-hero-content text-center">
          <h1>
            {translations.verdeca_hero_title || "Villetta Verdeca"}
          </h1>
          <p className="subtitle">
            {translations.verdeca_hero_subtitle || "Un'oasi immersa nella natura pugliese"}
          </p>
        </div>
      </section>

      {/* CARDS CARATTERISTICHE */}
      <section className="villetta-services py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="villette-title">
              {translations.verdeca_caratteristiche_title || "Caratteristiche della Villa"}
            </h2>
            <div className="villette-lines mx-auto">
              <span></span>
              <span></span>
            </div>
            <p className="villette-subtitle">
              {translations.verdeca_caratteristiche_desc || "Scopri tutti i comfort e i servizi della nostra esclusiva villetta"}
            </p>
          </div>

          <div className="row g-4 justify-content-center">
            {/* CARD 1 */}
            <div className="col-md-6 col-lg-4">
              <div className="villetta-card text-center h-100">
                <div className="card-icon mb-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="50"
                    height="50"
                    fill="#8eb6b6"
                    className="bi bi-brightness-high"
                    viewBox="0 0 16 16"
                  >
                    <path d="M8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6m0 1a4 4 0 1 0 0-8 4 4 0 0 0 0 8M8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0m0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13m8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5M3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8m10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0m-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0m9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707M4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708" />
                  </svg>
                </div>
                <h4 className="card-title">
                  {translations.verdeca_card1_title || "Posizione Privilegiata"}
                </h4>
                <p className="card-text">
                  {translations.verdeca_card1_text || "Immersa nella natura, la villetta offre privacy e tranquillità, a pochi minuti dalle principali attrazioni del Salento."}
                </p>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="col-md-6 col-lg-4">
              <div className="villetta-card text-center h-100 d-flex flex-column">
                <div className="card-icon mb-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="50"
                    height="50"
                    fill="#8eb6b6"
                    className="bi bi-lamp"
                    viewBox="0 0 16 16"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.04.303A.5.5 0 0 1 5.5 0h5c.2 0 .38.12.46.303l3 7a.5.5 0 0 1-.363.687h-.002q-.225.044-.45.081a33 33 0 0 1-4.645.425V13.5a.5.5 0 1 1-1 0V8.495a33 33 0 0 1-4.645-.425q-.225-.036-.45-.08h-.003a.5.5 0 0 1-.362-.688l3-7ZM3.21 7.116A31 31 0 0 0 8 7.5a31 31 0 0 0 4.791-.384L10.171 1H5.83z"
                    />
                    <path d="M6.493 12.574a.5.5 0 0 1-.411.575c-.712.118-1.28.295-1.655.493a1.3 1.3 0 0 0-.37.265.3.3 0 0 0-.052.075l-.001.004-.004.01V14l.002.008.016.033a.6.6 0 0 0 .145.15c.165.13.435.27.813.395.751.25 1.82.414 3.024.414s2.273-.163 3.024-.414c.378-.126.648-.265.813-.395a.6.6 0 0 0 .146-.15l.015-.033L12 14v-.004a.3.3 0 0 0-.057-.09 1.3 1.3 0 0 0-.37-.264c-.376-.198-.943-.375-1.655-.493a.5.5 0 1 1 .164-.986c.77.127 1.452.328 1.957.594C12.5 13 13 13.4 13 14c0 .426-.26.752-.544.977-.29.228-.68.413-1.116.558-.878.293-2.059.465-3.34.465s-2.462-.172-3.34-.465c-.436-.145-.826-.33-1.116-.558C3.26 14.752 3 14.426 3 14c0-.599.5-1 .961-1.243.505-.266 1.187-.467 1.957-.594a.5.5 0 0 1 .575.411" />
                  </svg>
                </div>
                <h4 className="card-title mb-3">
                  {translations.verdeca_card2_title || "Servizi e Comfort"}
                </h4>
                <div className="card-text mt-auto">
                  <ul className="list-unstyled mb-0">
                    {Array.from({ length: 7 }, (_, i) => (
                      <li key={i} className="py-1">
                        • {translations[`verdeca_card2_item${i + 1}`] || 
                          ["Wi-Fi gratuito", "Aria condizionata", "TV satellitare", 
                          "Cucina attrezzata", "Bagno privato", "Terrazzo", 
                          "Parcheggio privato"][i]}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* CARD 3 */}
            <div className="col-md-6 col-lg-4">
              <div className="villetta-card text-center h-100">
                <div className="card-icon mb-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="50"
                    height="50"
                    fill="#8eb6b6"
                    className="bi bi-tree"
                    viewBox="0 0 16 16"
                  >
                    <path d="M8.416.223a.5.5 0 0 0-.832 0l-3 4.5A.5.5 0 0 0 5 5.5h.098L3.076 8.735A.5.5 0 0 0 3.5 9.5h.191l-1.638 3.276a.5.5 0 0 0 .447.724H7V16h2v-2.5h4.5a.5.5 0 0 0 .447-.724L12.31 9.5h.191a.5.5 0 0 0 .424-.765L10.902 5.5H11a.5.5 0 0 0 .416-.777l-3-4.5zM6.437 4.758A.5.5 0 0 0 6 4.5h-.066L8 1.401 10.066 4.5H10a.5.5 0 0 0-.424.765L11.598 8.5H11.5a.5.5 0 0 0-.447.724L12.69 12.5H3.309l1.638-3.276A.5.5 0 0 0 4.5 8.5h-.098l2.022-3.235a.5.5 0 0 0 .013-.507z"/>
                  </svg>
                </div>
                <h4 className="card-title">
                  {translations.verdeca_card3_title || "Giardino Privato"}
                </h4>
                <p className="card-text">
                  {translations.verdeca_card3_text || "Goditi il relax nel tuo giardino privato, perfetto per colazioni all'aperto e momenti di tranquillità."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERNI / ESTERNI */}
      <section className="villetta-image-text py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="villette-title">
              {translations.verdeca_gallery_title || "Gli Spazi"}
            </h2>
            <div className="villette-lines mx-auto">
              <span></span>
              <span></span>
            </div>
          </div>

          <div className="row align-items-center mb-5">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="image-wrapper overflow-hidden shadow-lg">
                <img
                  src="/images/verdeca/01-thb.jpg"
                  alt="Villetta Verdeca interno"
                  className="img-fluid w-100"
                  style={{ height: '400px', objectFit: 'cover' }}
                />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="text-content ps-lg-5">
                <h3 className="mb-4">
                  {translations.verdeca_title_interni || "Gli Interni"}
                </h3>
                <p className="mb-0 fs-5">
                  {translations.verdeca_subtitle_interni || 
                    "Interni moderni e accoglienti, arredati con gusto e attenzione ai dettagli. Ogni ambiente è stato pensato per garantire il massimo comfort durante il vostro soggiorno."}
                </p>
              </div>
            </div>
          </div>

          <div className="row align-items-center flex-lg-row-reverse">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="image-wrapper overflow-hidden shadow-lg">
                <img
                  src="/images/verdeca/verdeca4.jpg"
                  alt="Villetta Verdeca esterno"
                  className="img-fluid w-100"
                  style={{ height: '400px', objectFit: 'cover' }}
                />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="text-content pe-lg-5">
                <h3 className="mb-4">
                  {translations.verdeca_title_esterni || "L'Esterno"}
                </h3>
                <p className="mb-0 fs-5">
                  {translations.verdeca_subtitle_esterni || 
                    "La Villetta Verdeca si trova in una posizione privilegiata, circondata dalla tipica vegetazione mediterranea. L'esterno offre un angolo di pace perfetto per godersi il sole pugliese."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* GALLERIA FOTO VILLETTA */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="villette-title">
              {translations.verdeca_foto_title || "Galleria Fotografica"}
            </h2>
            <div className="villette-lines mx-auto">
              <span></span>
              <span></span>
            </div>
            <p className="villette-subtitle">
              {translations.verdeca_foto_subtitle || "Scopri tutti gli ambienti della villetta attraverso le nostre foto"}
            </p>
          </div>

          {/* Galleria Villette Foto */}
          <div className="villette-galleria-foto">
            {images.map((src, index) => (
              <div 
                className="villette-galleria-item"
                style={{
                  '--rotation': `${getRotation(index)}deg`,
                  '--delay': `${index * 0.1}s`
                }}
                key={index}
                onClick={() => openLightbox(src, index)}
              >
                <div className="villette-galleria-inner">
                  <img
                    src={src}
                    alt={`Villetta verdeca - Foto ${index + 1}`}
                    loading="lazy"
                    className="villette-galleria-image"
                  />
                  <div className="villette-galleria-caption">
                    <div className="villette-galleria-date">Verdeca {index + 1}</div>
                    <div className="villette-galleria-icon">
                        <i className="bi bi-camera2"></i>
                    </div>
                  </div>
                  <div className="villette-galleria-shadow"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lightbox */}
        {lightbox.open && (
          <div 
            className="villette-lightbox" 
            onClick={handleLightboxClick}
          >
            <button className="villette-lightbox-close" onClick={closeLightbox}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            
            <div className="villette-lightbox-content">
              <img 
                src={lightbox.src} 
                alt="Villetta verdeca"
                className="villette-lightbox-image"
              />
            </div>
            
            {/* Navigazione lightbox */}
            <div className="villette-lightbox-navigation">
              <button 
                className="villette-lightbox-btn villette-lightbox-prev"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateLightbox(-1);
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </button>
              
              <div className="villette-lightbox-counter">
                {lightbox.currentIndex + 1} / {images.length}
              </div>
              
              <button 
                className="villette-lightbox-btn villette-lightbox-next"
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
      </section>

      {/* FORM DI CONTATTO PER INFORMAZIONI - CON VALIDAZIONE COMPLETA */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="contact-form-wrapper p-4 p-lg-5 bg-white shadow-sm rounded-3">
                <div className="text-center mb-5">
                  <h2 className="villette-title mb-3">
                    {translations.verdeca_contact_form_title || `Richiedi informazioni sulla Villetta ${villaConfig.name}`}
                  </h2>
                  <div className="villette-lines mx-auto mb-3">
                    <span></span>
                    <span></span>
                  </div>
                  <p className="villette-subtitle mb-0">
                    {translations.verdeca_contact_form_subtitle || "Compila il modulo per ricevere maggiori dettagli, disponibilità e prezzi."}
                  </p>
                </div>

                {/* Messaggio di stato */}
                {formStatus.message && (
                  <div className={`alert ${formStatus.success ? 'alert-success' : 'alert-danger'} mb-4`}>
                    {formStatus.message}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="villette-contact-form" noValidate>
                  <div className="row g-4">
                    {/* Nome */}
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="nome" className="form-label small text-muted mb-2">
                          {translations.verdeca_contact_form_name || "Nome"} <span className="text-danger">*</span>
                        </label>
                        <input
                          type="text"
                          id="nome"
                          name="nome"
                          value={formData.nome}
                          onChange={handleInputChange}
                          className={`form-control form-control-lg border-secondary ${getErrorClass('nome')}`}
                          placeholder={translations.verdeca_contact_form_name_placeholder || "Il tuo nome"}
                          disabled={formStatus.submitting}
                          aria-describedby={formErrors.nome ? "nome-error" : undefined}
                        />
                        {formErrors.nome && (
                          <div id="nome-error" className="invalid-feedback d-block">
                            {formErrors.nome}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Cognome */}
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="cognome" className="form-label small text-muted mb-2">
                          {translations.verdeca_contact_form_surname || "Cognome"} <span className="text-danger">*</span>
                        </label>
                        <input
                          type="text"
                          id="cognome"
                          name="cognome"
                          value={formData.cognome}
                          onChange={handleInputChange}
                          className={`form-control form-control-lg border-secondary ${getErrorClass('cognome')}`}
                          placeholder={translations.verdeca_contact_form_surname_placeholder || "Il tuo cognome"}
                          disabled={formStatus.submitting}
                          aria-describedby={formErrors.cognome ? "cognome-error" : undefined}
                        />
                        {formErrors.cognome && (
                          <div id="cognome-error" className="invalid-feedback d-block">
                            {formErrors.cognome}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Email */}
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="email" className="form-label small text-muted mb-2">
                          {translations.verdeca_contact_form_email || "Email"} <span className="text-danger">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`form-control form-control-lg border-secondary ${getErrorClass('email')}`}
                          placeholder={translations.verdeca_contact_form_email_placeholder || "tua@email.com"}
                          disabled={formStatus.submitting}
                          aria-describedby={formErrors.email ? "email-error" : undefined}
                        />
                        {formErrors.email && (
                          <div id="email-error" className="invalid-feedback d-block">
                            {formErrors.email}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Telefono */}
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="telefono" className="form-label small text-muted mb-2">
                          {translations.verdeca_contact_form_phone || "Telefono"} <span className="text-danger">*</span>
                        </label>
                        <input
                          type="tel"
                          id="telefono"
                          name="telefono"
                          value={formData.telefono}
                          onChange={handleInputChange}
                          className={`form-control form-control-lg border-secondary ${getErrorClass('telefono')}`}
                          placeholder={translations.verdeca_contact_form_phone_placeholder || "Il tuo numero di telefono"}
                          disabled={formStatus.submitting}
                          aria-describedby={formErrors.telefono ? "telefono-error" : undefined}
                        />
                        {formErrors.telefono && (
                          <div id="telefono-error" className="invalid-feedback d-block">
                            {formErrors.telefono}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Richiedi Disponibilità - Data Inizio */}
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="data_inizio" className="form-label small text-muted mb-2">
                          {translations.verdeca_contact_form_checkin || "Data di check-in desiderata"} <span className="text-danger">*</span>
                        </label>
                        <input
                          type="date"
                          id="data_inizio"
                          name="data_inizio"
                          value={formData.data_inizio}
                          onChange={handleInputChange}
                          className={`form-control form-control-lg border-secondary ${getErrorClass('data_inizio')}`}
                          min={new Date().toISOString().split('T')[0]}
                          disabled={formStatus.submitting}
                          aria-describedby={formErrors.data_inizio ? "data_inizio-error" : undefined}
                        />
                        {formErrors.data_inizio && (
                          <div id="data_inizio-error" className="invalid-feedback d-block">
                            {formErrors.data_inizio}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Richiedi Disponibilità - Data Fine */}
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="data_fine" className="form-label small text-muted mb-2">
                          {translations.verdeca_contact_form_checkout || "Data di check-out desiderata"} <span className="text-danger">*</span>
                        </label>
                        <input
                          type="date"
                          id="data_fine"
                          name="data_fine"
                          value={formData.data_fine}
                          onChange={handleInputChange}
                          className={`form-control form-control-lg border-secondary ${getErrorClass('data_fine')}`}
                          min={formData.data_inizio || new Date().toISOString().split('T')[0]}
                          disabled={formStatus.submitting}
                          aria-describedby={formErrors.data_fine ? "data_fine-error" : undefined}
                        />
                        {formErrors.data_fine && (
                          <div id="data_fine-error" className="invalid-feedback d-block">
                            {formErrors.data_fine}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Messaggio */}
                    <div className="col-12">
                      <div className="form-group">
                        <label htmlFor="messaggio" className="form-label small text-muted mb-2">
                          {translations.verdeca_contact_form_message || "Il tuo messaggio"} <span className="text-danger">*</span>
                        </label>
                        <textarea
                          id="messaggio"
                          name="messaggio"
                          value={formData.messaggio}
                          onChange={handleInputChange}
                          className={`form-control form-control-lg border-secondary ${getErrorClass('messaggio')}`}
                          rows="5"
                          placeholder={translations.verdeca_contact_form_message_placeholder || "Desidero informazioni su disponibilità, prezzi, servizi... Specifica il numero di ospiti e eventuali esigenze particolari."}
                          disabled={formStatus.submitting}
                          aria-describedby={formErrors.messaggio ? "messaggio-error" : undefined}
                        ></textarea>
                        {formErrors.messaggio && (
                          <div id="messaggio-error" className="invalid-feedback d-block">
                            {formErrors.messaggio}
                          </div>
                        )}
                        <small className="text-muted">
                          {formData.messaggio.length}/2000 {translations.characters || "caratteri"}
                        </small>
                      </div>
                    </div>

                    {/* Privacy */}
                    <div className="col-12 mt-3">
                      <div className="form-check">
                        <input
                          type="checkbox"
                          id="privacy"
                          name="privacy"
                          checked={formData.privacy}
                          onChange={handleInputChange}
                          className={`form-check-input ${getErrorClass('privacy')}`}
                          disabled={formStatus.submitting}
                          aria-describedby={formErrors.privacy ? "privacy-error" : undefined}
                        />
                        <label htmlFor="privacy" className="form-check-label small ms-2">
                          {translations.verdeca_contact_form_privacy || 
                            "Acconsento al trattamento dei miei dati personali per la gestione della richiesta di informazioni."} <span className="text-danger">*</span>
                        </label>
                        {formErrors.privacy && (
                          <div id="privacy-error" className="invalid-feedback d-block">
                            {formErrors.privacy}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Bottone invio */}
                    <div className="col-12 text-center mt-4">
                      <button
                        type="submit"
                        className="btn btn-primary btn-lg px-5 py-3"
                        disabled={formStatus.submitting}
                      >
                        {formStatus.submitting ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            {translations.verdeca_contact_form_sending || "Invio in corso..."}
                          </>
                        ) : (
                          translations.verdeca_contact_form_button || "Richiedi informazioni e disponibilità"
                        )}
                      </button>
                    </div>

                    {/* Nota campi obbligatori */}
                    <div className="col-12 text-center">
                      <p className="small text-muted mt-3 mb-0">
                        <span className="text-danger">*</span> {translations.required_fields_note || "Campi obbligatori"}
                      </p>
                      <p className="small text-muted mt-1 mb-0">
                        {translations.verdeca_contact_form_note || 
                          "Ti risponderemo entro 24 ore."}
                      </p>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </>
  );
};

export default Verdeca;