import React, { useState, useRef, useEffect } from 'react';
import Navbar from "../Components/Navbar";
import ModalBooking from "../Components/ModalBooking";
import { Head } from "@inertiajs/react";
import Footer from "../Components/Footer";
import CtaBookingBtn from "../Components/CtaBookingBtn";
import '../Components/css/Contatti.css';
import axios from 'axios';

// Import dei file di traduzione
import itContattiFaq from "../../i18n/it/contatti-faq.json"
import enContattiFaq from "../../i18n/en/contatti-faq.json";
import frContattiFaq from "../../i18n/fr/contatti-faq.json";
import deContattiFaq from "../../i18n/de/contatti-faq.json";

// Import traduzioni dipartimenti
import itDepartments from "../../i18n/it/departments.json";
import enDepartments from "../../i18n/en/departments.json";
import frDepartments from "../../i18n/fr/departments.json";
import deDepartments from "../../i18n/de/departments.json";

const translationsMap = { 
  it: itContattiFaq, 
  en: enContattiFaq, 
  fr: frContattiFaq, 
  de: deContattiFaq
};

const departmentsTranslationsMap = {
  it: itDepartments,
  en: enDepartments,
  fr: frDepartments,
  de: deDepartments
};

const ContattiPage = () => {
  const [callBtnHover, setCallBtnHover] = useState(false);
  const [showPhoneTooltip, setShowPhoneTooltip] = useState(false);
  const [phoneCopied, setPhoneCopied] = useState(false);
  const [copySuccess, setCopySuccess] = useState('');
  const [translations, setTranslations] = useState(translationsMap.it);
  const [currentLocale, setCurrentLocale] = useState("it");
  const [departments, setDepartments] = useState({});
  const [departmentTranslations, setDepartmentTranslations] = useState(departmentsTranslationsMap.it);
  
  // Stati per il modulo di contatto
  const [formData, setFormData] = useState({
    nome: '',
    cognome: '',
    email: '',
    telefono: '',
    oggetto: '',
    messaggio: '',
    privacy: false,
    dipartimento: 'info'
  });
  
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitResponse, setSubmitResponse] = useState(null);
  
  const phoneNumber = "+39 327 375 2236";
  const tooltipRef = useRef(null);
  const copyButtonRef = useRef(null);
  const copyTimeoutRef = useRef(null);

  const MAP_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.204930135521!2d17.442302!3d40.3971082!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1346e59b686ecb9b%3A0xb21dad938396c047!2sMETHE%20Resort!5e0!3m2!1sit!2sit!4v1628686786784!5m2!1sit!2sit";

  // CSRF Token
  const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';

  // Configurazione axios
  axios.defaults.headers.common['X-CSRF-TOKEN'] = csrfToken;
  axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
  axios.defaults.headers.common['Accept'] = 'application/json';

  /* =========================
    SEO CONFIG – CONTATTI
  ========================= */
  const baseUrl = "http://test.metheresort.it";
  const pageUrl = `${baseUrl}/contatti`;
  const ogImage = `${baseUrl}/images/home/home-1-thb.jpg`;

  const seoByLocale = {
    it: {
      title: "Contatti | Methe Resort",
      description: "Contatta il Methe Resort: trova informazioni su numeri, email, indirizzo, come raggiungerci e orari della reception."
    },
    en: {
      title: "Contact | Methe Resort",
      description: "Contact Methe Resort: find phone numbers, email, address, directions, and reception hours."
    },
    fr: {
      title: "Contact | Methe Resort",
      description: "Contactez le Methe Resort : numéros, email, adresse, itinéraire et horaires de la réception."
    },
    de: {
      title: "Kontakt | Methe Resort",
      description: "Kontaktieren Sie das Methe Resort: Telefonnummern, E-Mail, Adresse, Anfahrt und Rezeptionszeiten."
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

  // CARICA DIPARTIMENTI DAL BACKEND CON TRADUZIONI
  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const response = await axios.get('/api/general-contact/departments');
        if (response.data.success) {
          // Salva i codici dipartimento dal backend
          const departmentCodes = response.data.data;
          setDepartments(departmentCodes);
          
          // Applica le traduzioni in base alla lingua corrente
          const translatedDepartments = {};
          Object.keys(departmentCodes).forEach(key => {
            translatedDepartments[key] = departmentTranslations[key] || departmentCodes[key];
          });
          
          setDepartments(translatedDepartments);
          
          // Set default department
          setFormData(prev => ({ 
            ...prev, 
            dipartimento: Object.keys(departmentCodes)[0] || 'info' 
          }));
        }
      } catch (error) {
        console.error('Errore nel caricamento dei dipartimenti:', error);
        // Fallback departments con traduzioni
        const fallbackKeys = ['info', 'reservations', 'restaurant', 'spa', 'weddings', 'events', 'other'];
        const fallbackDepartments = {};
        
        fallbackKeys.forEach(key => {
          fallbackDepartments[key] = departmentTranslations[key] || key;
        });
        
        setDepartments(fallbackDepartments);
      }
    };
    
    fetchDepartments();
  }, [currentLocale, departmentTranslations]);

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
    setDepartmentTranslations(departmentsTranslationsMap[locale] || departmentsTranslationsMap.it);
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

  // FUNZIONE PER APRIRE/CHIUDERE TOOLTIP
  const handleCallButtonClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowPhoneTooltip(!showPhoneTooltip);
    setPhoneCopied(false);
    setCopySuccess('');
  };

  // FUNZIONE PER CHIAMARE IL NUMERO
  const handleCallAction = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    window.location.href = `tel:${phoneNumber}`;
    
    setTimeout(() => {
      setShowPhoneTooltip(false);
    }, 500);
  };

  // FUNZIONE COPIA NUMERO
  const copyPhoneNumber = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(phoneNumber);
        setPhoneCopied(true);
        setCopySuccess(translations.alertCopyNumberSuccess || 'Numero copiato con successo!');
        
        if (copyTimeoutRef.current) {
          clearTimeout(copyTimeoutRef.current);
        }
        
        copyTimeoutRef.current = setTimeout(() => {
          setPhoneCopied(false);
          setCopySuccess('');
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
            setPhoneCopied(true);
            setCopySuccess(translations.alertCopyNumberSuccess || 'Numero copiato con successo!');
          } else {
            throw new Error('Copy command failed');
          }
          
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

  // FUNZIONE PER CLICK OUTSIDE
  const handleClickOutside = (event) => {
    if (copyButtonRef.current && copyButtonRef.current.contains(event.target)) {
      return;
    }
    
    if (event.target.closest('.phone-tooltip .btn')) {
      return;
    }
    
    if (event.target.closest('.contatti-cta-btn') || event.target.closest('.contatti-cta-btn')) {
      return;
    }
    
    if (tooltipRef.current && !tooltipRef.current.contains(event.target)) {
      setShowPhoneTooltip(false);
      setPhoneCopied(false);
      setCopySuccess('');
    }
  };

  // Aggiungi listener per click esterno
  useEffect(() => {
    if (showPhoneTooltip) {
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

  // FUNZIONI PER IL MODULO DI CONTATTO
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[+]?[\d\s\-()]{8,20}$/;

    if (!formData.nome?.trim()) errors.nome = translations.formNameRequired || 'Il nome è obbligatorio';
    if (!formData.cognome?.trim()) errors.cognome = translations.formSurnameRequired || 'Il cognome è obbligatorio';
    if (!formData.email?.trim()) {
      errors.email = translations.formEmailRequired || 'L\'email è obbligatoria';
    } else if (!emailRegex.test(formData.email)) {
      errors.email = translations.formEmailInvalid || 'Email non valida';
    }
    if (formData.telefono?.trim() && !phoneRegex.test(formData.telefono.replace(/\s/g, ''))) {
      errors.telefono = translations.formPhoneInvalid || 'Numero di telefono non valido';
    }
    if (!formData.oggetto?.trim()) errors.oggetto = translations.formSubjectRequired || 'L\'oggetto è obbligatorio';
    if (!formData.messaggio?.trim()) errors.messaggio = translations.formMessageRequired || 'Il messaggio è obbligatorio';
    if (formData.messaggio?.trim()?.length < 10) {
      errors.messaggio = translations.formMessageMin || 'Il messaggio deve contenere almeno 10 caratteri';
    }
    if (!formData.privacy) errors.privacy = translations.formPrivacyRequired || 'Devi accettare la privacy policy';

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      const firstErrorField = Object.keys(errors)[0];
      const errorElement = document.querySelector(`[name="${firstErrorField}"]`);
      if (errorElement) {
        errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }
    
    setIsSubmitting(true);
    setSubmitError('');
    setSubmitResponse(null);
    
    try {
      // Valore di default per oggetto
      let oggettoValue = formData.oggetto?.trim();
      if (!oggettoValue) {
        oggettoValue = translations.formDefaultSubject || "Richiesta informazioni";
      }
      
      const payload = {
        nome: formData.nome,
        cognome: formData.cognome,
        email: formData.email,
        telefono: formData.telefono || '',
        subject: oggettoValue,
        messaggio: formData.messaggio,
        department: formData.dipartimento,
        privacy: formData.privacy ? 1 : 0,
        lingua: currentLocale || 'it'
      };
      
      console.log('📤 Payload inviato:', payload);
      
      const response = await axios.post('/api/general-contact', payload);
      
      console.log('📥 Risposta:', response.data);
      
      if (response.data.success) {
        setSubmitSuccess(true);
        setSubmitResponse(response.data);
        
        setFormData({
          nome: '',
          cognome: '',
          email: '',
          telefono: '',
          oggetto: '',
          messaggio: '',
          privacy: false,
          dipartimento: Object.keys(departments)[0] || 'info'
        });
        setFormErrors({});
        
        setTimeout(() => {
          setSubmitSuccess(false);
          setSubmitResponse(null);
        }, 8000);
      } else {
        throw new Error(response.data.message || 'Errore durante l\'invio');
      }
      
    } catch (error) {
      console.error('❌ Errore:', error);
      
      let errorMessage = translations.formSubmitError || 'Errore durante l\'invio. Riprova.';
      
      if (error.response) {
        console.error('Dettaglio errore:', error.response.data);
        errorMessage = error.response.data.message || errorMessage;
        
        // Mostra errori di validazione specifici
        if (error.response.status === 422) {
          const validationErrors = error.response.data.errors || {};
          console.error('Errori validazione:', validationErrors);
          
          // Crea messaggio chiaro
          const errorMessages = [];
          Object.keys(validationErrors).forEach(key => {
            errorMessages.push(validationErrors[key][0]);
          });
          
          if (errorMessages.length > 0) {
            errorMessage = errorMessages.join('. ');
          }
          
          // Imposta errori sul form
          const formValidationErrors = {};
          Object.keys(validationErrors).forEach(key => {
            if (key === 'subject' || key === 'oggetto') {
              formValidationErrors.oggetto = validationErrors[key][0];
            } else {
              formValidationErrors[key] = validationErrors[key][0];
            }
          });
          setFormErrors(formValidationErrors);
        }
      }
      
      setSubmitError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Helper per ottenere il nome del dipartimento tradotto
  const getDepartmentName = (departmentKey) => {
    return departmentTranslations[departmentKey] || departments[departmentKey] || departmentKey;
  };

  // Opzioni dipartimento per il select
  const departmentOptions = Object.entries(departments).map(([key, value]) => ({
    key,
    value: key,
    label: getDepartmentName(key)
  }));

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
          icon: "fa-brands fa-whatsapp",
          title: translations.whatsappTitle,
          content: "327 375 2236",
          type: "whatsapp"
        }
      ]
    }
  ];

  return (
    <div className="contatti-page">
      <Head>
        <meta name="csrf-token" content={csrfToken} />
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

      {/* Informazioni Utili e Form Contatti */}
      <section className="contatti-info-section py-5">
        <div className="container">
          <div className="row justify-content-center mb-5">
            <div className="col-lg-8 text-center">
              <h2 className="contatti-section-title">{translations.usefulInfoTitle}</h2>
              <p className="contatti-section-subtitle">{translations.usefulInfoSubtitle}</p>
            </div>
          </div>

          <div className="row">
            {/* Colonna Informazioni Contatti */}
            <div className="col-lg-6 mb-4">
              <div className="contatti-info-card">
                <h3 className="contatti-card-title">
                  <i className="fas fa-info-circle me-2"></i>
                  {translations.contactInfoTitle}
                </h3>
                <div className="contatti-card-content">
                  {contactInfo[0].items.map((item, itemIndex) => (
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

            {/* Colonna Form Contattaci */}
            <div className="col-lg-6 mb-4">
              <div className="contatti-form-card">
                <h3 className="contatti-card-title">
                  <i className="fas fa-envelope me-2"></i>
                  {translations.contactUsTitle || "Contattaci"}
                </h3>
                <p className="contatti-form-subtitle mb-4">
                  {translations.contactFormSubtitle || "Compila il modulo per inviarci un messaggio. Ti risponderemo il prima possibile."}
                </p>
                
                {submitSuccess && submitResponse ? (
                  <div className="alert alert-success">
                    <i className="fas fa-check-circle me-2"></i>
                    <strong>{translations.formSuccessTitle || "Messaggio inviato con successo!"}</strong>
                    <p className="mb-0 mt-2">
                      {submitResponse.message || translations.formSuccessMessage || "Grazie per il tuo messaggio! Ti risponderemo al più presto."}
                    </p>
                    {submitResponse.inquiry_id && (
                      <small className="d-block mt-2 text-muted">
                        ID Richiesta: #{submitResponse.inquiry_id}
                      </small>
                    )}
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="contatti-form" noValidate>
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">
                          {translations.formNameLabel || "Nome"} *
                        </label>
                        <input
                          type="text"
                          name="nome"
                          className={`form-control ${formErrors.nome ? 'is-invalid' : ''}`}
                          value={formData.nome}
                          onChange={handleInputChange}
                          placeholder={translations.formNamePlaceholder || "Il tuo nome"}
                        />
                        {formErrors.nome && (
                          <div className="invalid-feedback">{formErrors.nome}</div>
                        )}
                      </div>
                      
                      <div className="col-md-6 mb-3">
                        <label className="form-label">
                          {translations.formSurnameLabel || "Cognome"} *
                        </label>
                        <input
                          type="text"
                          name="cognome"
                          className={`form-control ${formErrors.cognome ? 'is-invalid' : ''}`}
                          value={formData.cognome}
                          onChange={handleInputChange}
                          placeholder={translations.formSurnamePlaceholder || "Il tuo cognome"}
                        />
                        {formErrors.cognome && (
                          <div className="invalid-feedback">{formErrors.cognome}</div>
                        )}
                      </div>
                    </div>
                    
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">
                          {translations.formEmailLabel || "Email"} *
                        </label>
                        <input
                          type="email"
                          name="email"
                          className={`form-control ${formErrors.email ? 'is-invalid' : ''}`}
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder={translations.formEmailPlaceholder || "tua.email@esempio.com"}
                        />
                        {formErrors.email && (
                          <div className="invalid-feedback">{formErrors.email}</div>
                        )}
                      </div>
                      
                      <div className="col-md-6 mb-3">
                        <label className="form-label">
                          {translations.formPhoneLabel || "Telefono"}
                        </label>
                        <input
                          type="tel"
                          name="telefono"
                          className={`form-control ${formErrors.telefono ? 'is-invalid' : ''}`}
                          value={formData.telefono}
                          onChange={handleInputChange}
                          placeholder={translations.formPhonePlaceholder || "+39 123 456 7890"}
                        />
                        {formErrors.telefono && (
                          <div className="invalid-feedback">{formErrors.telefono}</div>
                        )}
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <label className="form-label">
                        <i className="fas fa-building me-1"></i>
                        {translations.formDepartmentLabel || "Dipartimento"} *
                      </label>
                      <select
                        name="dipartimento"
                        className={`form-control ${formErrors.dipartimento ? 'is-invalid' : ''}`}
                        value={formData.dipartimento}
                        onChange={handleInputChange}
                      >
                        {departmentOptions.map(({ key, value, label }) => (
                          <option key={key} value={value}>
                            {label}
                          </option>
                        ))}
                      </select>
                      {formErrors.dipartimento && (
                        <div className="invalid-feedback">{formErrors.dipartimento}</div>
                      )}
                      <small className="text-muted d-block mt-1">
                        <i className="fas fa-info-circle"></i> {translations.departmentHelpText || "Seleziona il dipartimento appropriato per una risposta più rapida"}
                      </small>
                    </div>
                    
                    <div className="mb-3">
                      <label className="form-label">
                        {translations.formSubjectLabel || "Oggetto"} *
                      </label>
                      <input
                        type="text"
                        name="oggetto"
                        className={`form-control ${formErrors.oggetto ? 'is-invalid' : ''}`}
                        value={formData.oggetto}
                        onChange={handleInputChange}
                        placeholder={translations.formSubjectPlaceholder || "Inserisci l'oggetto del messaggio"}
                      />
                      {formErrors.oggetto && (
                        <div className="invalid-feedback">{formErrors.oggetto}</div>
                      )}
                    </div>
                    
                    <div className="mb-3">
                      <label className="form-label">
                        {translations.formMessageLabel || "Messaggio"} *
                      </label>
                      <textarea
                        name="messaggio"
                        className={`form-control ${formErrors.messaggio ? 'is-invalid' : ''}`}
                        value={formData.messaggio}
                        onChange={handleInputChange}
                        rows="4"
                        placeholder={translations.formMessagePlaceholder || "Scrivi qui il tuo messaggio..."}
                      />
                      {formErrors.messaggio && (
                        <div className="invalid-feedback">{formErrors.messaggio}</div>
                      )}
                      <small className="text-muted">
                        {formData.messaggio?.length || 0}/3000 {translations.characters || "caratteri"}
                      </small>
                    </div>
                    
                    <div className="mb-4">
                      <div className="form-check">
                        <input
                          type="checkbox"
                          name="privacy"
                          id="privacy"
                          className={`form-check-input ${formErrors.privacy ? 'is-invalid' : ''}`}
                          checked={formData.privacy}
                          onChange={handleInputChange}
                        />
                        <label className="form-check-label" htmlFor="privacy">
                          {translations.formPrivacyLabel || "Accetto la"} <a href="/privacy-policy" target="_blank" className="privacy-link">
                            {translations.formPrivacyLink || "privacy policy"} *
                          </a>
                        </label>
                        {formErrors.privacy && (
                          <div className="invalid-feedback d-block">{formErrors.privacy}</div>
                        )}
                      </div>
                    </div>
                    
                    {submitError && (
                      <div className="alert alert-danger mb-3">
                        <i className="fas fa-exclamation-circle me-2"></i>
                        {submitError}
                      </div>
                    )}
                    
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg w-100"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          {translations.formSubmitting || "Invio in corso..."}
                        </>
                      ) : (
                        <>
                          <i className="fas fa-paper-plane me-2"></i>
                          {translations.formSubmitButton || "Invia Messaggio"}
                        </>
                      )}
                    </button>
                    
                    <p className="form-note mt-3 text-muted">
                      <small>
                        <i className="fas fa-asterisk text-danger me-1" style={{ fontSize: '8px' }}></i> 
                        {translations.formRequiredFields || "Campi obbligatori"}
                      </small>
                    </p>
                  </form>
                )}
              </div>
            </div>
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
                          <i className="fas fa-phone me-2"></i>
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
                            title={translations.callButton || "Chiama ora"}
                          >
                            <i className="fas fa-phone me-1"></i> {translations.callButton || "Chiama"}
                          </button>
                          <button 
                            ref={copyButtonRef}
                            className={`btn btn-sm ${phoneCopied ? 'btn-success' : 'btn-copy'}`}
                            onClick={copyPhoneNumber}
                            title={translations.copyButton || "Copia numero"}
                          >
                            {phoneCopied ? (
                              <>
                                <i className="fas fa-check me-1"></i> {translations.copiedButton || "Copiato!"}
                              </>
                            ) : (
                              <>
                                <i className="fas fa-copy me-1"></i> {translations.copyButton || "Copia"}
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