import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./css/Testimonies.css";

import itTestimonial from "../../i18n/it/testimonial.json";
import enTestimonial from "../../i18n/en/testimonial.json";
import frTestimonial from "../../i18n/fr/testimonial.json";
import deTestimonial from "../../i18n/de/testimonial.json";

const translationsMap = {
  it: itTestimonial,
  en: enTestimonial,
  fr: frTestimonial,
  de: deTestimonial,
};

const Testimonials = () => {
  const [translations, setTranslations] = useState(translationsMap.it);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [debug, setDebug] = useState({});

  // Carica le testimonianze dal database
  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        setLoading(true);
        setError(null);
        
        console.log('📢 Caricamento testimonianze...');
        const response = await fetch('/api/testimonials');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.success) {
          // Mappa le testimonianze dal DB con quelle tradotte
          const enrichedTestimonials = data.data.map(testimonial => {
            // Usa l'ID del DB come chiave per le traduzioni
            // Se vuoi un mapping specifico, puoi usare un campo 'code' nel DB
            const translationKey = testimonial.code || testimonial.id.toString();
            
            // Prendi le traduzioni se disponibili
            const translatedContent = translations.testimonials?.[translationKey];
            
            return {
              ...testimonial,
              // Usa la traduzione se disponibile, altrimenti usa i dati del DB
              translatedName: translatedContent?.name || testimonial.name,
              translatedCountry: translatedContent?.country || testimonial.country,
              translatedText: translatedContent?.text || testimonial.text
            };
          });
          
          setTestimonials(enrichedTestimonials);
          setDebug({ count: data.count, total: data.data.length });
        } else {
          setError(data.message || 'Errore nel caricamento delle testimonianze');
        }
      } catch (error) {
        setError('Impossibile caricare le testimonianze. Riprova più tardi.');
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  // SINGOLO LISTENER per il cambio lingua
  useEffect(() => {
    const handleLangChange = (e) => {
      console.log('🌍 Testimonials - Evento ricevuto:', e.detail);
      
      // Ottieni la lingua
      let newLang = null;
      
      if (e.detail?.locale) {
        newLang = e.detail.locale;
      } else if (e.detail?.lang) {
        newLang = e.detail.lang;
      } else {
        // Se non riceviamo la lingua dall'evento, usa quella del documento
        newLang = document.documentElement.lang;
      }
      
      console.log(`✅ Cambio lingua a: ${newLang}`);
      
      if (newLang && translationsMap[newLang]) {
        setTranslations(translationsMap[newLang]);
        
        // Aggiorna le testimonianze con le nuove traduzioni
        setTestimonials(prev => prev.map(testimonial => {
          const translationKey = testimonial.code || testimonial.id.toString();
          const translatedContent = translationsMap[newLang].testimonials?.[translationKey];
          
          return {
            ...testimonial,
            translatedName: translatedContent?.name || testimonial.name,
            translatedCountry: translatedContent?.country || testimonial.country,
            translatedText: translatedContent?.text || testimonial.text
          };
        }));
      }
    };

    window.addEventListener("languageChanged", handleLangChange);
    
    // Inizializza con la lingua dal documento all'avvio
    const initialLang = document.documentElement.lang || 'it';
    console.log(`🚀 Inizializzazione con lingua: ${initialLang}`);
    
    if (translationsMap[initialLang]) {
      setTranslations(translationsMap[initialLang]);
    }
    
    return () => window.removeEventListener("languageChanged", handleLangChange);
  }, []);

  const settings = {
    dots: true,
    infinite: testimonials.length > 1,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: testimonials.length > 1,
    autoplaySpeed: 3000,
    arrows: false,
    pauseOnHover: true,
    fade: true,
  };

  if (loading) {
    return (
      <section className="testimony-section">
        <div className="container">
          <div className="section-header text-center">
            <h2>{translations.testimonies_title}</h2>
            <div className="testimonials-lines">
              <span></span>
              <span></span>
            </div>
          </div>
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Caricamento testimonianze...</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="testimony-section">
        <div className="container">
          <div className="section-header text-center">
            <h2>{translations.testimonies_title}</h2>
            <div className="testimonials-lines">
              <span></span>
              <span></span>
            </div>
          </div>
          <div className="alert alert-danger text-center" role="alert">
            <i className="bi bi-exclamation-triangle me-2"></i>
            {error}
          </div>
          {process.env.NODE_ENV === 'development' && (
            <div className="alert alert-info text-center small">
              Debug: {JSON.stringify(debug)}
            </div>
          )}
        </div>
      </section>
    );
  }

  if (testimonials.length === 0) {
    return (
      <section className="testimony-section">
        <div className="container">
          <div className="section-header text-center">
            <h2>{translations.testimonies_title}</h2>
            <div className="testimonials-lines">
              <span></span>
              <span></span>
            </div>
          </div>
          <div className="text-center py-4">
            <p className="text-muted">Nessuna testimonianza disponibile al momento.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="testimony-section">
      <div className="container">
        <div className="section-header text-center">
          <h2>{translations.testimonies_title}</h2>
          <div className="testimonials-lines">
            <span></span>
            <span></span>
          </div>
        </div>

        <Slider {...settings} className="testimonials-slider">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-wrapper">
              <div className="testimonial-card">
                <div className="testimonial-header">
                  <h3>{testimonial.translatedName}</h3>
                  {testimonial.translatedCountry && (
                    <span className="country">{testimonial.translatedCountry}</span>
                  )}
                  <span className="quote-circle">
                    <span className="quote-icon">“</span>
                  </span>
                </div>
              </div>
              <p className="testimonial-text">
                "{testimonial.translatedText}"
              </p>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Testimonials;