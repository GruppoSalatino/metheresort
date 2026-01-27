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

const translationsMap = { it: itServizi, en: enServizi, fr: frServizi, de: deServizi };

const Eventi = () => {
  const { props } = usePage();
  const events = props.events || [];
  
  const [translations, setTranslations] = useState(translationsMap.it);
  const [currentLocale, setCurrentLocale] = useState("it");
  
  // Funzione per ottenere la data di oggi (gennaio 2026)
  const getToday = () => {
    // Se il backend invia già la data corrente, usa quella
    // Altrimenti usa la data del browser (che potrebbe essere diversa)
    return new Date(); // Gennaio 2026
  };
  
  // Filtra eventi visibili
  const getVisibleEvents = (events) => {
    const today = getToday();
    today.setHours(0, 0, 0, 0);
    
    return events.filter(event => {
      // Solo eventi pubblicati o in_arrivo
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
      // Solo eventi pubblicati
      if (event.status !== 'pubblicato') {
        return false;
      }
      
      // Deve avere una data
      if (!event.date) {
        return false;
      }
      
      // La data deve essere passata rispetto a oggi (gennaio 2026)
      const eventDate = normalizeDate(event.date);
      return eventDate < today;
    });
  };
  
  // Funzione per identificare eventi futuri (data >= oggi)
  const getFutureEvents = (events) => {
    const today = getToday();
    today.setHours(0, 0, 0, 0);
    
    return events.filter(event => {
      // Solo eventi pubblicati
      if (event.status !== 'pubblicato') {
        return false;
      }
      
      // Deve avere una data
      if (!event.date) {
        return false;
      }
      
      // La data deve essere futura o oggi rispetto a oggi (gennaio 2026)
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

  // Funzione per aggiungere evento al calendario Google
  const addToCalendar = (event) => {
    if (!event.date) {
      toast.warning('Questo evento non ha una data definita!', {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }
    
    const eventDate = new Date(event.date);
    const eventDateStr = eventDate.toISOString().replace(/-|:|\.\d+/g, '');
    
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${eventDateStr}/${eventDateStr}&details=${encodeURIComponent(event.description || '')}&location=${encodeURIComponent(event.location || '')}`;
    
    window.open(googleCalendarUrl, '_blank');
  };

  // Funzione per formattare la data
  const formatEventDate = (dateString) => {
    if (!dateString) return 'Data da definire';
    
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) {
        return 'Data da definire';
      }
      
      return date.toLocaleDateString('it-IT', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    } catch (error) {
      console.error('Errore formattazione data:', error);
      return 'Data da definire';
    }
  };

  // Funzione per formattare l'orario
  const formatEventTime = (timeString) => {
    if (!timeString) return '--:--';
    
    // Se è già nel formato HH:MM
    if (typeof timeString === 'string' && timeString.match(/^\d{2}:\d{2}$/)) {
      return timeString;
    }
    
    // Se è nel formato HH:MM:SS, prendi solo HH:MM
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
      return diffYears === 1 ? '1 anno fa' : `${diffYears} anni fa`;
    } else if (diffMonths > 0) {
      return diffMonths === 1 ? '1 mese fa' : `${diffMonths} mesi fa`;
    } else if (diffDays > 0) {
      return diffDays === 1 ? '1 giorno fa' : `${diffDays} giorni fa`;
    } else {
      return 'Oggi';
    }
  };

  // Funzione per ottenere il colore del badge in base allo stato
  const getEventBadgeColor = (event) => {
    const today = getToday();
    today.setHours(0, 0, 0, 0);
    const eventDate = normalizeDate(event.date);
    
    // EVENTO PASSATO (data < oggi)
    if (eventDate && eventDate < today) {
      const diffDays = Math.floor((today - eventDate) / (1000 * 60 * 60 * 24));
      
      if (diffDays <= 7) return 'eventi-past-recent-badge';
      if (diffDays <= 30) return 'eventi-past-month-badge';
      if (diffDays <= 90) return 'eventi-past-season-badge';
      return 'eventi-past-old-badge';
    }
    
    // EVENTO IN ARRIVO (manuale)
    if (event.status === 'in_arrivo') return 'eventi-upcoming-badge';

    if (event.is_featured) return 'eventi-featured-badge';

    if (!event.date) return 'eventi-scheduled-badge';

    // EVENTO FUTURO (data >= oggi)
    const diffDays = Math.floor((eventDate - today) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'eventi-today-badge';
    if (diffDays <= 3) return 'eventi-soon-badge';
    if (diffDays <= 7) return 'eventi-upcoming-badge';

    return 'eventi-scheduled-badge';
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
    if (event.status === 'in_arrivo') return 'Prossimamente';

    if (event.is_featured) return 'In Evidenza';

    if (!event.date) return 'Pianificato';

    // EVENTO FUTURO (data >= oggi)
    const diffDays = Math.floor((eventDate - today) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Oggi';
    if (diffDays === 1) return 'Domani';
    if (diffDays <= 3) return 'Prossimamente';
    if (diffDays <= 7) return 'In Arrivo';

    return 'Pianificato';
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

  // Funzione per ottenere il colore dell'icona
  const getEventIconColor = (type) => {
    const colors = {
      concerto: '#ff6b6b',
      matrimonio: '#ff9ff3',
      degustazione: '#ff9f43',
      conferenza: '#54a0ff',
      workshop: '#48dbfb',
      festa: '#f368e0',
      aperitivo: '#ffd166',
      cena: '#ef476f',
      osservazione_stelle: '#118ab2',
      decorazioni: '#06d6a0',
      altro: '#8395a7'
    };
    return colors[type] || '#8395a7';
  };

  // Funzione per ottenere il tipo evento come stringa
  const getEventTypeLabel = (event) => {
    return event.type_label || 
           (event.type === 'concerto' ? 'Concerto' :
            event.type === 'matrimonio' ? 'Matrimonio' :
            event.type === 'degustazione' ? 'Degustazione' :
            event.type === 'conferenza' ? 'Conferenza' :
            event.type === 'workshop' ? 'Workshop' :
            event.type === 'festa' ? 'Festa' :
            event.type === 'aperitivo' ? 'Aperitivo' :
            event.type === 'cena' ? 'Cena' :
            event.type === 'osservazione_stelle' ? 'Osservazione Stelle' :
            event.type === 'decorazioni' ? 'Decorazioni' : 'Evento');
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
          <h1 className="eventi-hero-title">{translations.eventi_hero_title}</h1>
          <p className="eventi-hero-subtitle">{translations.eventi_hero_subtitle}</p>
        </div>
      </section>

      {/* Eventi in Arrivo (manuali) */}
      {sortedUpcomingEvents.length > 0 && (
        <section className="eventi-upcoming-section py-5">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-10">
                <h2 className="eventi-section-title text-center mb-3">
                  <i className="bi bi-hourglass-split me-2"></i>
                  Eventi in Arrivo
                </h2>
                <div className="eventi-double-lines text-center mb-4">
                  <span></span><span></span>
                </div>
                <p className="text-center text-muted mb-5">
                  Scopri i prossimi eventi che stiamo organizzando per te
                </p>
                
                <div className="row">
                  {sortedUpcomingEvents.map((event) => (
                    <div key={event.id} className="col-md-6 mb-4">
                      <div className="eventi-upcoming-card">
                        <div className="row g-0 h-100">
                          {/* Colonna Immagine */}
                          <div className="col-md-5">
                            <div className="eventi-upcoming-image h-100">
                              {event.image_url || event.poster_url ? (
                                <img 
                                  src={event.image_url || event.poster_url} 
                                  alt={event.title}
                                  className="img-fluid h-100 w-100"
                                  style={{ objectFit: 'cover' }}
                                  onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.style.display = 'none';
                                    e.target.parentElement.innerHTML = `
                                      <div class="eventi-upcoming-placeholder h-100 d-flex flex-column align-items-center justify-content-center">
                                        <i class="${getEventIcon(event.type)} fs-1"></i>
                                        <small class="mt-2">Locandina non disponibile</small>
                                      </div>
                                    `;
                                  }}
                                />
                              ) : (
                                <div className="eventi-upcoming-placeholder h-100 d-flex flex-column align-items-center justify-content-center">
                                  <i className={getEventIcon(event.type)}></i>
                                  <small className="mt-2">Locandina non disponibile</small>
                                </div>
                              )}
                            </div>
                          </div>
                          
                          {/* Colonna Info */}
                          <div className="col-md-7">
                            <div className="eventi-upcoming-content p-3 h-100 d-flex flex-column">
                              <div className="mb-2">
                                <span className={`eventi-badge ${getEventBadgeColor(event)}`}>
                                  {getEventBadgeText(event)}
                                </span>
                              </div>
                              
                              <h3 className="eventi-upcoming-title mb-2">{event.title}</h3>
                              
                              <div className="eventi-upcoming-type mb-3">
                                <i className={`bi ${getEventIcon(event.type)} me-1`} 
                                   style={{ color: getEventIconColor(event.type) }}></i>
                                <span>{getEventTypeLabel(event)}</span>
                              </div>
                              
                              <p className="eventi-upcoming-desc flex-grow-1">
                                {event.description && event.description.length > 120 
                                  ? `${event.description.substring(0, 120)}...` 
                                  : event.description || 'Nessuna descrizione disponibile'}
                              </p>
                              
                              <div className="eventi-upcoming-details mt-3 pt-3 border-top">
                                <div className="row">
                                  <div className="col-6">
                                    <small className="text-muted d-block">Data</small>
                                    <span className="fw-medium">{event.date ? formatEventDate(event.date) : 'Da definire'}</span>
                                  </div>
                                  <div className="col-6">
                                    <small className="text-muted d-block">Location</small>
                                    <span className="fw-medium">{event.location || 'Da definire'}</span>
                                  </div>
                                </div>
                              </div>
                              
                              <div className="mt-3">
                                <button 
                                  className="btn btn-add-calendar btn-sm w-100"
                                  onClick={() => addToCalendar(event)}
                                  disabled={!event.date}
                                >
                                  <i className="bi bi-calendar-plus me-1"></i>
                                  {event.date ? 'Aggiungi al Calendario' : 'Data da definire'}
                                </button>
                              </div>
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
      )}

      {/* Eventi Futuri (data >= gennaio 2026) */}
      {sortedFutureEvents.length > 0 && (
        <section className="eventi-published-section py-5">
          <div className="container">
            <h2 className="eventi-section-title text-center mb-3">
              <i className="bi bi-calendar3 me-2"></i>
              Eventi in Programma
            </h2>
            <div className="eventi-double-lines text-center mb-4">
              <span></span><span></span>
            </div>
            
            <div className="row">
              {sortedFutureEvents.map((event) => (
                <div key={event.id} className="col-md-6 mb-4">
                  <div className="eventi-published-card">
                    <div className="row g-0 h-100">
                      {/* Colonna Immagine */}
                      <div className="col-md-5">
                        <div className="eventi-published-image h-100 position-relative">
                          {event.image_url || event.poster_url ? (
                            <img 
                              src={event.image_url || event.poster_url} 
                              alt={event.title}
                              className="img-fluid h-100 w-100"
                              style={{ objectFit: 'cover' }}
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.style.display = 'none';
                                e.target.parentElement.innerHTML = `
                                  <div class="eventi-published-placeholder h-100 d-flex flex-column align-items-center justify-content-center">
                                    <i class="${getEventIcon(event.type)} fs-1"></i>
                                    <small class="mt-2">Locandina non disponibile</small>
                                  </div>
                                `;
                              }}
                            />
                          ) : (
                            <div className="eventi-published-placeholder h-100 d-flex flex-column align-items-center justify-content-center">
                              <i className={getEventIcon(event.type)}></i>
                              <small className="mt-2">Locandina non disponibile</small>
                            </div>
                          )}
                          {event.is_featured && (
                            <div className="eventi-featured-tag">
                              <i className="bi bi-star-fill me-1"></i>
                              In Evidenza
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {/* Colonna Info */}
                      <div className="col-md-7">
                        <div className="eventi-published-content p-3 h-100 d-flex flex-column">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <span className={`eventi-badge ${getEventBadgeColor(event)}`}>
                              {getEventBadgeText(event)}
                            </span>
                            <span className="eventi-type-badge">
                              <i className={`bi ${getEventIcon(event.type)} me-1`}></i>
                              {getEventTypeLabel(event)}
                            </span>
                          </div>
                          
                          <h3 className="eventi-published-title mb-2">{event.title}</h3>
                          
                          <div className="eventi-published-details flex-grow-1">
                            <div className="mb-2">
                              <i className="bi bi-calendar-date me-2"></i>
                              <strong>Data:</strong> {formatEventDate(event.date)}
                            </div>
                            <div className="mb-2">
                              <i className="bi bi-clock me-2"></i>
                              <strong>Ora:</strong> {formatEventTime(event.time)}
                            </div>
                            <div className="mb-2">
                              <i className="bi bi-geo-alt me-2"></i>
                              <strong>Location:</strong> {event.location}
                            </div>
                            {event.price > 0 ? (
                              <div className="mb-2">
                                <i className="bi bi-tag me-2"></i>
                                <strong>Prezzo:</strong> € {Number(event.price).toFixed(2)}
                              </div>
                            ) : (
                              <div className="mb-2">
                                <i className="bi bi-gift me-2"></i>
                                <strong>Ingresso:</strong> Gratuito
                              </div>
                            )}
                            {event.max_attendees && (
                              <div className="mb-3">
                                <i className="bi bi-people me-2"></i>
                                <strong>Posti disponibili:</strong> {event.max_attendees}
                              </div>
                            )}
                          </div>
                          
                          <div className="mt-auto pt-3 border-top">
                            <div className="d-flex gap-2">
                              <button 
                                className="btn btn-add-calendar flex-grow-1"
                                onClick={() => addToCalendar(event)}
                                disabled={!event.date}
                              >
                                <i className="bi bi-calendar-plus me-1"></i>
                                {event.date ? 'Aggiungi al Calendario' : 'Data da definire'}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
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
        <section className="eventi-published-section py-5">
          <div className="container">
            <h2 className="eventi-section-title text-center mb-3">
              <i className="bi bi-calendar3 me-2"></i>
              Eventi in Programma
            </h2>
            <div className="eventi-double-lines text-center mb-4">
              <span></span><span></span>
            </div>
            
            <div className="text-center py-5">
              <i className="bi bi-calendar-x display-4 text-muted mb-3"></i>
              <h4 className="text-muted mb-3">Nessun evento in programma al momento</h4>
              <p className="text-muted">Torna a trovarci presto per scoprire i nostri prossimi eventi!</p>
            </div>
          </div>
        </section>
      )}

      {/* Eventi Passati (data < gennaio 2026) */}
      {sortedPastEvents.length > 0 && (
        <section className="eventi-past-section py-5">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-10">
                <h2 className="eventi-section-title text-center mb-3">
                  <i className="bi bi-clock-history me-2"></i>
                  Eventi Passati
                </h2>
                <div className="eventi-double-lines text-center mb-4">
                  <span></span><span></span>
                </div>
                <p className="text-center text-muted mb-5">
                  Rivivi i momenti speciali che abbiamo condiviso insieme
                </p>
                
                <div className="row">
                  {sortedPastEvents.slice(0, 6).map((event) => (
                    <div key={`past-${event.id}`} className="col-md-4 mb-4">
                      <div className="eventi-past-card">
                        {/* Immagine */}
                        <div className="eventi-past-image">
                          {event.image_url || event.poster_url ? (
                            <img 
                              src={event.image_url || event.poster_url} 
                              alt={event.title}
                              className="img-fluid"
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.style.display = 'none';
                                e.target.parentElement.innerHTML = `
                                  <div class="eventi-past-placeholder d-flex flex-column align-items-center justify-content-center">
                                    <i class="${getEventIcon(event.type)} fs-1"></i>
                                    <small class="mt-2">Immagine non disponibile</small>
                                  </div>
                                `;
                              }}
                            />
                          ) : (
                            <div className="eventi-past-placeholder d-flex flex-column align-items-center justify-content-center">
                              <i className={getEventIcon(event.type)}></i>
                              <small className="mt-2">Immagine non disponibile</small>
                            </div>
                          )}
                          <div className="eventi-past-overlay">
                            <span className={`eventi-badge ${getEventBadgeColor(event)}`}>
                              {getTimePassedText(event.date)}
                            </span>
                          </div>
                        </div>
                        
                        {/* Contenuto */}
                        <div className="eventi-past-content p-3">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <span className="eventi-past-date text-muted">
                              <i className="bi bi-calendar-date me-1"></i>
                              {formatEventDate(event.date)}
                            </span>
                            <span className="eventi-type-badge">
                              <i className={`bi ${getEventIcon(event.type)} me-1`}></i>
                              {getEventTypeLabel(event)}
                            </span>
                          </div>
                          
                          <h4 className="eventi-past-title mb-2">{event.title}</h4>
                          
                          <p className="eventi-past-desc">
                            {event.description && event.description.length > 100 
                              ? `${event.description.substring(0, 100)}...` 
                              : event.description || 'Nessuna descrizione disponibile'}
                          </p>
                          
                          <div className="eventi-past-details">
                            <div className="mb-1">
                              <i className="bi bi-geo-alt me-1"></i>
                              <small>{event.location}</small>
                            </div>
                            {event.price > 0 && (
                              <div className="mb-1">
                                <i className="bi bi-tag me-1"></i>
                                <small>€ {Number(event.price).toFixed(2)}</small>
                              </div>
                            )}
                          </div>
                          
                          <button 
                            className="btn btn-view-details btn-sm w-100 mt-3"
                            onClick={() => toast.info('La galleria degli eventi passati sarà presto disponibile!', {
                              position: "top-right",
                              autoClose: 3000,
                            })}
                          >
                            <i className="bi bi-images me-1"></i>
                            Vedi Galleria
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Bottone per vedere tutti gli eventi passati */}
                {sortedPastEvents.length > 6 && (
                  <div className="text-center mt-5">
                    <button 
                      className="btn btn-view-all-past"
                      onClick={() => toast.info('La galleria completa degli eventi passati sarà presto disponibile!', {
                        position: "top-right",
                        autoClose: 3000,
                      })}
                    >
                      <i className="bi bi-arrow-right-circle me-2"></i>
                      Vedi Tutti gli Eventi Passati ({sortedPastEvents.length})
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Informazioni Utili */}
      <section className="eventi-info-section py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="eventi-info-box text-center p-4">
                <h3 className="eventi-info-titolo mb-4">
                  <i className="bi bi-info-circle me-2"></i>
                  {translations.eventi_info_title}
                </h3>
                <div className="row">
                  {translations.info_items?.map((item, idx) => (
                    <div key={idx} className="col-md-6 mb-3">
                      <div className="eventi-info-item p-3">
                        <i className={`bi ${
                          idx === 0 ? 'bi-calendar-check' : 'bi-bell'
                        } eventi-icon-info`}></i>
                        <h5>{item.eventi_titolo}</h5>
                        <p>{item.eventi_testo}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <p className="eventi-info-note">
                    <i className="bi bi-exclamation-circle me-2"></i>
                    {translations.eventi_info_note}
                  </p>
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

export default Eventi;