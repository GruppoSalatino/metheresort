import React, { useState, useEffect } from 'react';
import { Head, usePage } from "@inertiajs/react";
import Navbar from "../../Components/Navbar";
import ModalBooking from "../../Components/ModalBooking";
import Footer from "../../Components/Footer";
import CtaBookingBtn from "../../Components/CtaBookingBtn";
import CookieConsent from '../../Components/CookieConsent';
import { toast } from 'react-toastify';
import './css/EventiPage.css';

// Import dei file di traduzione
import itServizi from "../../../i18n/it/servizi.json";
import enServizi from "../../../i18n/en/servizi.json";
import frServizi from "../../../i18n/fr/servizi.json";
import deServizi from "../../../i18n/de/servizi.json";

// Import hook traduzione automatica
import useAutoTranslate from '../../hooks/useAutoTranslate';

const translationsMap = { it: itServizi, en: enServizi, fr: frServizi, de: deServizi };

const Eventi = () => {
  const { props } = usePage();
  const events = props.events || [];
  
  const [translations, setTranslations] = useState(translationsMap.it);
  const [currentLocale, setCurrentLocale] = useState("it");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Mappa delle lingue per API traduzione
  const languageCodes = {
    it: 'it',
    en: 'en',
    fr: 'fr',
    de: 'de'
  };
  
  // Componente per testo tradotto
  const TranslatedText = ({ text, className = '' }) => {
    const { translatedText, isTranslating } = useAutoTranslate(
      text, 
      'it', // lingua sorgente (i tuoi dati sono in italiano)
      languageCodes[currentLocale] || 'it' // lingua destinazione
    );
    
    if (isTranslating) {
      return (
        <span className={`${className} placeholder-glow`}>
          <span className="placeholder col-12"></span>
        </span>
      );
    }
    
    return <span className={className}>{translatedText || text}</span>;
  };
  
  // Funzione per ottenere la data di oggi (gennaio 2026)
  const getToday = () => {
    return new Date(); // Gennaio 2026
  };
  
  // Filtra eventi visibili
  const getVisibleEvents = (events) => {
    const today = getToday();
    today.setHours(0, 0, 0, 0);
    
    return events.filter(event => {
      if (!['pubblicato', 'in_arrivo'].includes(event.status)) {
        return false;
      }
      
      return true;
    });
  };
  
  const visibleEvents = getVisibleEvents(events);
  
  // Separa gli eventi in arrivo da quelli pubblicati
  const upcomingEvents = visibleEvents.filter(event => event.status === 'in_arrivo');
  const publishedEvents = visibleEvents.filter(event => event.status === 'pubblicato');
  
  // Funzione per normalizzare le date (rimuove ore/minuti/secondi)
  const normalizeDate = (date) => {
    if (!date) return null;
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
  };
  
  // Funzione per identificare eventi passati (data < oggi)
  const getPastEvents = (events) => {
    const today = getToday();
    today.setHours(0, 0, 0, 0);
    
    return events.filter(event => {
      if (event.status !== 'pubblicato') {
        return false;
      }
      
      if (!event.date) {
        return false;
      }
      
      const eventDate = normalizeDate(event.date);
      return eventDate < today;
    });
  };
  
  // Funzione per identificare eventi futuri (data >= oggi)
  const getFutureEvents = (events) => {
    const today = getToday();
    today.setHours(0, 0, 0, 0);
    
    return events.filter(event => {
      if (event.status !== 'pubblicato') {
        return false;
      }
      
      if (!event.date) {
        return false;
      }
      
      const eventDate = normalizeDate(event.date);
      return eventDate >= today;
    });
  };
  
  // Ordina gli eventi in arrivo per data di creazione (più recenti prima)
  const sortedUpcomingEvents = [...upcomingEvents].sort((a, b) => {
    return new Date(b.created_at) - new Date(a.created_at);
  });
  
  // Eventi pubblicati futuri (data >= gennaio 2026)
  const futureEvents = getFutureEvents(publishedEvents);
  const sortedFutureEvents = [...futureEvents].sort((a, b) => {
    const dateA = a.date ? new Date(a.date) : new Date('9999-12-31');
    const dateB = b.date ? new Date(b.date) : new Date('9999-12-31');
    return dateA - dateB; // Più vicini prima
  });
  
  // Eventi passati (data < gennaio 2026)
  const pastEvents = getPastEvents(publishedEvents);
  const sortedPastEvents = [...pastEvents].sort((a, b) => {
    const dateA = a.date ? new Date(a.date) : new Date(0);
    const dateB = b.date ? new Date(b.date) : new Date(0);
    return dateB - dateA; // Più recenti prima
  });
  
  // Cambio lingua
  const loadTranslations = (locale) => {
    setTranslations(translationsMap[locale] || translationsMap.it);
    setCurrentLocale(locale);
  };

  // Funzione per aprire il modal
  const openEventModal = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  // Funzione per chiudere il modal
  const closeEventModal = () => {
    setSelectedEvent(null);
    setIsModalOpen(false);
  };

  // Funzione per aggiungere evento al calendario Google
  const addToCalendar = (event) => {
    if (!event.date) {
      toast.warning(translations.toast_no_date, {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }
    
    // Usa il titolo e descrizione originali per il calendario
    const eventDate = new Date(event.date);
    const eventDateStr = eventDate.toISOString().replace(/-|:|\.\d+/g, '');
    
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title || translations.placeholders.no_title)}&dates=${eventDateStr}/${eventDateStr}&details=${encodeURIComponent(event.description || translations.placeholders.no_description)}&location=${encodeURIComponent(event.location || translations.placeholders.location)}`;
    
    window.open(googleCalendarUrl, '_blank');
  };

  // Funzione per formattare la data
  const formatEventDate = (dateString) => {
    if (!dateString) return translations.date_undefined;
    
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) {
        return translations.date_undefined;
      }
      
      const options = {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      };
      
      return date.toLocaleDateString(currentLocale === 'it' ? 'it-IT' : currentLocale, options);
    } catch (error) {
      console.error('Errore formattazione data:', error);
      return translations.date_undefined;
    }
  };

  // Funzione per formattare l'orario
  const formatEventTime = (timeString) => {
    if (!timeString) return '--:--';
    
    if (typeof timeString === 'string' && timeString.match(/^\d{2}:\d{2}$/)) {
      return timeString;
    }
    
    if (typeof timeString === 'string' && timeString.includes(':')) {
      const parts = timeString.split(':');
      if (parts.length >= 2) {
        return `${parts[0].padStart(2, '0')}:${parts[1].padStart(2, '0')}`;
      }
    }
    
    return '20:00';
  };

  // Funzione per calcolare quanto tempo è passato
  const getTimePassedText = (eventDate) => {
    if (!eventDate) return '';
    
    const today = getToday();
    const event = new Date(eventDate);
    
    const diffTime = Math.abs(today - event);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const diffMonths = Math.floor(diffDays / 30);
    const diffYears = Math.floor(diffDays / 365);
    
    if (diffYears > 0) {
      return diffYears === 1 ? translations.time_ago.year_singular : translations.time_ago.year_plural.replace('{years}', diffYears);
    } else if (diffMonths > 0) {
      return diffMonths === 1 ? translations.time_ago.month_singular : translations.time_ago.month_plural.replace('{months}', diffMonths);
    } else if (diffDays > 0) {
      return diffDays === 1 ? translations.time_ago.day_singular : translations.time_ago.day_plural.replace('{days}', diffDays);
    } else {
      return translations.time_ago.today;
    }
  };

  // Funzione per ottenere il colore del badge in base allo stato
  const getEventBadgeColor = (event) => {
    const today = getToday();
    today.setHours(0, 0, 0, 0);
    const eventDate = normalizeDate(event.date);
    
    // EVENTO PASSATO (data < oggi)
    if (eventDate && eventDate < today) {
      return 'eventi-badge-past';
    }
    
    // EVENTO IN ARRIVO (manuale)
    if (event.status === 'in_arrivo') return 'eventi-badge-upcoming';

    if (event.is_featured) return 'eventi-badge-featured';

    if (!event.date) return 'eventi-badge-upcoming';

    // EVENTO FUTURO (data >= oggi)
    const diffDays = Math.floor((eventDate - today) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'eventi-badge-soon';
    if (diffDays <= 3) return 'eventi-badge-soon';
    if (diffDays <= 7) return 'eventi-badge-upcoming';

    return 'eventi-badge-upcoming';
  };

  // Funzione per ottenere il testo del badge
  const getEventBadgeText = (event) => {
    const today = getToday();
    today.setHours(0, 0, 0, 0);
    const eventDate = normalizeDate(event.date);
    
    // EVENTO PASSATO (data < oggi)
    if (eventDate && eventDate < today) {
      return getTimePassedText(event.date);
    }
    
    // EVENTO IN ARRIVO (manuale)
    if (event.status === 'in_arrivo') return translations.badges.upcoming;

    if (event.is_featured) return translations.badges.featured;

    if (!event.date) return translations.badges.scheduled;

    // EVENTO FUTURO (data >= oggi)
    const diffDays = Math.floor((eventDate - today) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return translations.badges.today;
    if (diffDays === 1) return translations.badges.tomorrow;
    if (diffDays <= 3) return translations.badges.coming_soon;
    if (diffDays <= 7) return translations.badges.upcoming_soon;

    return translations.badges.scheduled;
  };

  // Funzione per ottenere l'icona in base al tipo di evento
  const getEventIcon = (type) => {
    const icons = {
      concerto: 'bi-music-note-beamed',
      matrimonio: 'bi-heart',
      degustazione: 'bi-cup-straw',
      conferenza: 'bi-mic',
      workshop: 'bi-tools',
      festa: 'bi-balloon',
      aperitivo: 'bi-cup',
      cena: 'bi-egg-fried',
      osservazione_stelle: 'bi-stars',
      decorazioni: 'bi-flower1',
      altro: 'bi-calendar-event'
    };
    return icons[type] || 'bi-calendar-event';
  };

  // Funzione per ottenere il tipo evento come stringa
  const getEventTypeLabel = (event) => {
    if (event.type_label) return event.type_label;
    
    const typeMap = {
      concerto: translations.event_types.concert,
      matrimonio: translations.event_types.wedding,
      degustazione: translations.event_types.tasting,
      conferenza: translations.event_types.conference,
      workshop: translations.event_types.workshop,
      festa: translations.event_types.party,
      aperitivo: translations.event_types.aperitif,
      cena: translations.event_types.dinner,
      osservazione_stelle: translations.event_types.stargazing,
      decorazioni: translations.event_types.decorations,
    };
    
    return typeMap[event.type] || translations.event_types.other;
  };

  useEffect(() => {
    const handleLangChange = (e) => {
      const locale = e.detail?.locale;
      if (locale) {
        loadTranslations(locale);
      }
    };
    window.addEventListener("languageChanged", handleLangChange);
    return () => window.removeEventListener("languageChanged", handleLangChange);
  }, []);

  // Aggiungi queste funzioni per gestire il blocco dello scroll
  const handleOpenModal = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
    // Blocca lo scroll della pagina
    document.body.classList.add('eventi-modal-open');
  };

  const handleCloseModal = () => {
    setSelectedEvent(null);
    setIsModalOpen(false);
    // Riabilita lo scroll della pagina
    document.body.classList.remove('eventi-modal-open');
  };

  // Nel useEffect, aggiungi la pulizia
  useEffect(() => {
    const handleLangChange = (e) => {
      const locale = e.detail?.locale;
      if (locale) {
        loadTranslations(locale);
      }
    };
    
    window.addEventListener("languageChanged", handleLangChange);
    
    // Pulisci quando il componente viene smontato
    return () => {
      window.removeEventListener("languageChanged", handleLangChange);
      document.body.classList.remove('eventi-modal-open');
    };
  }, []);

  return (
    <div className="eventi-page">
      <Head title="Methe Resort - Eventi" />
      <Navbar />
      <ModalBooking />
      <CtaBookingBtn />
      <CookieConsent />

      {/* Hero Section */}
      <section className="eventi-hero">
        <div className="container text-center mt-4">
          <h1 className="eventi-hero-title">{translations.hero.title}</h1>
          <p className="eventi-hero-subtitle">{translations.hero.subtitle}</p>
        </div>
      </section>

      {/* Eventi Futuri (data >= gennaio 2026) */}
      {sortedFutureEvents.length > 0 && (
        <section className="events-grid-container">
          <div className="container">
            <h2 className="eventi-section-title">{translations.sections.published_events.title}</h2>
            <div className="events-grid">
              {sortedFutureEvents.map((event) => (
                <div 
                  key={event.id} 
                  className="eventi-poster-card"
                  onClick={() => handleOpenModal(event)}
                >
                  <span className={`eventi-poster-badge ${getEventBadgeColor(event)}`}>
                    {getEventBadgeText(event)}
                  </span>
                  <img 
                    src={event.image_url || event.poster_url || '/images/placeholder-event.jpg'}
                    alt={event.title || 'Evento'}
                    className="eventi-poster-image"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/images/placeholder-event.jpg';
                    }}
                  />
                  <div className="eventi-poster-overlay">
                    <div className="eventi-poster-content">
                      <h3 className="eventi-poster-title">
                        <TranslatedText text={event.title || translations.placeholders.no_title} />
                      </h3>
                      <p className="eventi-poster-subtitle">
                        {formatEventDate(event.date)}
                      </p>
                      <button className="eventi-poster-cta">
                        <i className="bi bi-info-circle me-2"></i>
                        Clicca per dettagli
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Eventi in Arrivo (manuali) */}
      {sortedUpcomingEvents.length > 0 && (
        <section className="events-grid-container">
          <div className="container">
            <h2 className="eventi-section-title">{translations.sections.upcoming_events.title}</h2>
            <div className="events-grid">
              {sortedUpcomingEvents.map((event) => (
                <div 
                  key={event.id} 
                  className="eventi-poster-card"
                  onClick={() => openEventModal(event)}
                >
                  <span className={`eventi-poster-badge ${getEventBadgeColor(event)}`}>
                    {getEventBadgeText(event)}
                  </span>
                  <img 
                    src={event.image_url || event.poster_url || '/images/placeholder-event.jpg'}
                    alt={event.title || 'Evento'}
                    className="eventi-poster-image"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/images/placeholder-event.jpg';
                    }}
                  />
                  <div className="eventi-poster-overlay">
                    <div className="eventi-poster-content">
                      <h3 className="eventi-poster-title">
                        <TranslatedText text={event.title || translations.placeholders.no_title} />
                      </h3>
                      <p className="eventi-poster-subtitle">
                        {formatEventDate(event.date) || translations.placeholders.undefined}
                      </p>
                      <button className="eventi-poster-cta">
                        <i className="bi bi-info-circle me-2"></i>
                        Clicca per dettagli
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Messaggio se non ci sono eventi futuri */}
      {sortedFutureEvents.length === 0 && sortedUpcomingEvents.length === 0 && (
        <section className="eventi-empty-section">
          <div className="container">
            <div className="text-center py-5">
              <div className="eventi-empty-icon">
                <i className="bi bi-calendar-x"></i>
              </div>
              <h4 className="eventi-empty-title">{translations.messages.no_events_title}</h4>
              <p className="eventi-empty-subtitle">{translations.messages.no_events_subtitle}</p>
            </div>
          </div>
        </section>
      )}

      {/* Eventi Passati (data < gennaio 2026) */}
      {sortedPastEvents.length > 0 && (
        <section className="events-grid-container">
          <div className="container">
            <h2 className="eventi-section-title">{translations.sections.past_events.title}</h2>
            <p className="eventi-empty-subtitle text-center mb-5">
              {translations.sections.past_events.subtitle}
            </p>
            <div className="events-grid">
              {sortedPastEvents.map((event) => (
                <div 
                  key={`past-${event.id}`} 
                  className="eventi-poster-card"
                  onClick={() => openEventModal(event)}
                >
                  <span className={`eventi-poster-badge ${getEventBadgeColor(event)}`}>
                    {getEventBadgeText(event)}
                  </span>
                  <img 
                    src={event.image_url || event.poster_url || '/images/placeholder-event.jpg'}
                    alt={event.title || 'Evento'}
                    className="eventi-poster-image"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/images/placeholder-event.jpg';
                    }}
                  />
                  <div className="eventi-poster-overlay">
                    <div className="eventi-poster-content">
                      <h3 className="eventi-poster-title">
                        <TranslatedText text={event.title || translations.placeholders.no_title} />
                      </h3>
                      <p className="eventi-poster-subtitle">
                        {formatEventDate(event.date)}
                      </p>
                      <button className="eventi-poster-cta">
                        <i className="bi bi-clock-history me-2"></i>
                        Evento passato
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Modal Event Details */}
      {isModalOpen && selectedEvent && (
        <div className="eventi-modal-overlay" onClick={handleCloseModal}>
          <div className="eventi-modal" onClick={(e) => e.stopPropagation()}>
            <button className="eventi-modal-close" onClick={handleCloseModal}>
              <i className="bi bi-x-lg"></i>
            </button>
            
            <div className="eventi-modal-content">
              {/* Colonna Sinistra - Locandina */}
              <div className="eventi-modal-poster">
                <img 
                  src={selectedEvent.image_url || selectedEvent.poster_url || '/images/placeholder-event.jpg'}
                  alt={selectedEvent.title || 'Evento'}
                  className="eventi-modal-image"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/images/placeholder-event.jpg';
                  }}
                />
              </div>
              
              {/* Colonna Destra - Dettagli */}
              <div className="eventi-modal-details">
                <div className="eventi-modal-header">
                  <span className={`eventi-modal-badge ${getEventBadgeColor(selectedEvent)}`}>
                    {getEventBadgeText(selectedEvent)}
                  </span>
                  <h2 className="eventi-modal-title">
                    <TranslatedText text={selectedEvent.title || translations.placeholders.no_title} />
                  </h2>
                  <div className="eventi-modal-type">
                    <i className={`bi ${getEventIcon(selectedEvent.type)}`}></i>
                    <span><TranslatedText text={getEventTypeLabel(selectedEvent)} /></span>
                  </div>
                </div>
                
                <div className="eventi-modal-body">
                  <p className="eventi-modal-description">
                    <TranslatedText text={selectedEvent.description || translations.placeholders.no_description} />
                  </p>
                  
                  <div className="eventi-modal-info-grid">
                    <div className="eventi-modal-info-item">
                      <span className="eventi-modal-info-label">Data</span>
                      <span className="eventi-modal-info-value">
                        <i className="bi bi-calendar-date"></i>
                        {formatEventDate(selectedEvent.date)}
                      </span>
                    </div>
                    
                    <div className="eventi-modal-info-item">
                      <span className="eventi-modal-info-label">Ora</span>
                      <span className="eventi-modal-info-value">
                        <i className="bi bi-clock"></i>
                        {formatEventTime(selectedEvent.time)}
                      </span>
                    </div>
                    
                    <div className="eventi-modal-info-item">
                      <span className="eventi-modal-info-label">Luogo</span>
                      <span className="eventi-modal-info-value">
                        <i className="bi bi-geo-alt"></i>
                        <TranslatedText text={selectedEvent.location || translations.placeholders.location} />
                      </span>
                    </div>
                    
                    <div className="eventi-modal-info-item">
                      <span className="eventi-modal-info-label">Prezzo</span>
                      <span className="eventi-modal-info-value">
                        <i className="bi bi-tag"></i>
                        {selectedEvent.price > 0 
                          ? `€ ${Number(selectedEvent.price).toFixed(2)}`
                          : translations.events_labels.free}
                      </span>
                    </div>
                  </div>
                  
                  {selectedEvent.max_attendees && (
                    <div className="eventi-modal-info-item">
                      <span className="eventi-modal-info-label">Posti disponibili</span>
                      <span className="eventi-modal-info-value">
                        <i className="bi bi-people"></i>
                        {selectedEvent.max_attendees}
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="eventi-modal-actions">
                  <button 
                    className="eventi-modal-btn eventi-modal-btn-primary"
                    onClick={() => {
                      addToCalendar(selectedEvent);
                      closeEventModal();
                    }}
                    disabled={!selectedEvent.date}
                  >
                    <i className="bi bi-calendar-plus"></i>
                    {selectedEvent.date ? translations.buttons.add_to_calendar : translations.buttons.date_undefined}
                  </button>
                  
                  <button 
                    className="eventi-modal-btn eventi-modal-btn-secondary"
                    onClick={closeEventModal}
                  >
                    <i className="bi bi-x-circle"></i>
                    Chiudi
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Eventi;