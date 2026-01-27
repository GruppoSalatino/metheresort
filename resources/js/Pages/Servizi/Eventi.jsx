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
  
  // Data di oggi (gennaio 2026)
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  // Normalizza date (rimuove ore/minuti/secondi)
  const normalizeDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    date.setHours(0, 0, 0, 0);
    return date;
  };
  
  // Filtra eventi visibili (pubblicati o in_arrivo)
  const visibleEvents = events.filter(event => 
    ['pubblicato', 'in_arrivo'].includes(event.status)
  );
  
  // Separa gli eventi
  const inArrivoEvents = visibleEvents.filter(event => 
    event.status === 'in_arrivo'
  );
  
  const pubblicatoEvents = visibleEvents.filter(event => 
    event.status === 'pubblicato'
  );
  
  // Eventi futuri (data >= oggi)
  const futureEvents = pubblicatoEvents.filter(event => {
    if (!event.date) return false;
    const eventDate = normalizeDate(event.date);
    return eventDate >= today;
  });
  
  // Eventi passati (data < oggi)
  const pastEvents = pubblicatoEvents.filter(event => {
    if (!event.date) return false;
    const eventDate = normalizeDate(event.date);
    return eventDate < today;
  });
  
  // Ordina eventi
  const sortedInArrivoEvents = [...inArrivoEvents].sort((a, b) => 
    new Date(b.created_at) - new Date(a.created_at)
  );
  
  const sortedFutureEvents = [...futureEvents].sort((a, b) => {
    const dateA = a.date ? normalizeDate(a.date) : new Date('9999-12-31');
    const dateB = b.date ? normalizeDate(b.date) : new Date('9999-12-31');
    return dateA - dateB;
  });
  
  const sortedPastEvents = [...pastEvents].sort((a, b) => {
    const dateA = a.date ? normalizeDate(a.date) : new Date(0);
    const dateB = b.date ? normalizeDate(b.date) : new Date(0);
    return dateB - dateA;
  });
  
  // Funzione per calcolare tempo passato
  const getTimePassedText = (eventDate) => {
    if (!eventDate) return '';
    
    const event = normalizeDate(eventDate);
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
  
  // Calcola giorni rimanenti per eventi futuri
  const getDaysRemaining = (eventDate) => {
    if (!eventDate) return null;
    const event = normalizeDate(eventDate);
    const diffTime = event - today;
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
  };
  
  // Formatta data
  const formatEventDate = (dateString) => {
    if (!dateString) return 'Data da definire';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return 'Data da definire';
      
      return date.toLocaleDateString('it-IT', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    } catch (error) {
      return 'Data da definire';
    }
  };
  
  // Formatta ora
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
  
  // Aggiungi al calendario Google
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
  
  // Icone e colori
  const getEventIcon = (type) => {
    const icons = {
      concerto: 'bi-music-note-beamed',
      matrimonio: 'bi-heart',
      degustazione: 'bi-cup-straw',
      conferenza: 'bi-mic',
      workshop: 'bi-tools',
      festa: 'bi-balloon',
      aperitivo: 'bi-cup',
      cena: 'bi bi-fork-knife',
      osservazione_stelle: 'bi-stars',
      decorazioni: 'bi bi-flower1',
      altro: 'bi-calendar-event'
    };
    return icons[type] || 'bi-calendar-event';
  };
  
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
  
  // Badge color e testo
  const getEventBadgeColor = (event) => {
    if (event.status === 'in_arrivo') return 'eventi-inarrivo-badge';
    if (event.is_featured) return 'eventi-featured-badge';
    
    if (!event.date) return 'eventi-scheduled-badge';
    
    const eventDate = normalizeDate(event.date);
    if (eventDate < today) {
      const diffDays = Math.floor((today - eventDate) / (1000 * 60 * 60 * 24));
      if (diffDays <= 7) return 'eventi-past-recent-badge';
      if (diffDays <= 30) return 'eventi-past-month-badge';
      if (diffDays <= 90) return 'eventi-past-season-badge';
      return 'eventi-past-old-badge';
    } else {
      const daysRemaining = getDaysRemaining(event.date);
      if (daysRemaining === 0) return 'eventi-today-badge';
      if (daysRemaining <= 3) return 'eventi-soon-badge';
      if (daysRemaining <= 7) return 'eventi-future-week-badge';
      return 'eventi-future-badge';
    }
  };
  
  const getEventBadgeText = (event) => {
    if (event.status === 'in_arrivo') return 'In Arrivo';
    if (event.is_featured) return 'In Evidenza';
    if (!event.date) return 'Pianificato';
    
    const eventDate = normalizeDate(event.date);
    if (eventDate < today) {
      return getTimePassedText(event.date);
    } else {
      const daysRemaining = getDaysRemaining(event.date);
      if (daysRemaining === 0) return 'Oggi';
      if (daysRemaining === 1) return 'Domani';
      if (daysRemaining <= 3) return 'Tra pochi giorni';
      if (daysRemaining <= 7) return 'Questa settimana';
      return 'Prossimamente';
    }
  };
  
  // Cambio lingua
  useEffect(() => {
    const handleLangChange = (e) => {
      const locale = e.detail?.locale;
      if (locale) {
        setTranslations(translationsMap[locale] || translationsMap.it);
        setCurrentLocale(locale);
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
          <h1 className="eventi-hero-title">{translations.eventi_hero_title || "Eventi Methe Resort"}</h1>
          <p className="eventi-hero-subtitle">{translations.eventi_hero_subtitle || "Scopri i nostri eventi esclusivi"}</p>
        </div>
      </section>
      
      {/* Eventi In Arrivo */}
      {sortedInArrivoEvents.length > 0 && (
        <section className="eventi-inarrivo-section py-5">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-10">
                <h2 className="eventi-section-title text-center mb-3">
                  <i className="bi bi-hourglass-split me-2"></i>
                  Eventi In Arrivo
                </h2>
                <div className="eventi-double-lines text-center mb-4">
                  <span></span><span></span>
                </div>
                <p className="text-center text-muted mb-5">
                  Scopri i prossimi eventi che stiamo organizzando per te
                </p>
                
                <div className="row">
                  {sortedInArrivoEvents.map((event) => (
                    <div key={event.id} className="col-md-6 mb-4">
                      <div className="eventi-card eventi-inarrivo-card">
                        <div className="row g-0 h-100">
                          {/* Immagine */}
                          <div className="col-md-5">
                            <div className="eventi-card-image h-100">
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
                                      <div class="eventi-card-placeholder h-100 d-flex flex-column align-items-center justify-content-center">
                                        <i class="${getEventIcon(event.type)} fs-1"></i>
                                        <small class="mt-2">Locandina non disponibile</small>
                                      </div>
                                    `;
                                  }}
                                />
                              ) : (
                                <div className="eventi-card-placeholder h-100 d-flex flex-column align-items-center justify-content-center">
                                  <i className={getEventIcon(event.type)}></i>
                                  <small className="mt-2">Locandina non disponibile</small>
                                </div>
                              )}
                            </div>
                          </div>
                          
                          {/* Contenuto */}
                          <div className="col-md-7">
                            <div className="eventi-card-content p-3 h-100 d-flex flex-column">
                              <div className="mb-2">
                                <span className={`eventi-badge ${getEventBadgeColor(event)}`}>
                                  {getEventBadgeText(event)}
                                </span>
                              </div>
                              
                              <h3 className="eventi-card-title mb-2">{event.title}</h3>
                              
                              <div className="eventi-card-type mb-3">
                                <i className={`bi ${getEventIcon(event.type)} me-1`} 
                                   style={{ color: getEventIconColor(event.type) }}></i>
                                <span>{getEventTypeLabel(event)}</span>
                              </div>
                              
                              <p className="eventi-card-desc flex-grow-1">
                                {event.description && event.description.length > 120 
                                  ? `${event.description.substring(0, 120)}...` 
                                  : event.description || 'Nessuna descrizione disponibile'}
                              </p>
                              
                              <div className="eventi-card-details mt-3 pt-3 border-top">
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
      
      {/* Eventi Futuri (in programma) */}
      {sortedFutureEvents.length > 0 && (
        <section className="eventi-future-section py-5">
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
                  <div className="eventi-card eventi-future-card">
                    <div className="row g-0 h-100">
                      {/* Immagine */}
                      <div className="col-md-5">
                        <div className="eventi-card-image h-100 position-relative">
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
                                  <div class="eventi-card-placeholder h-100 d-flex flex-column align-items-center justify-content-center">
                                    <i class="${getEventIcon(event.type)} fs-1"></i>
                                    <small class="mt-2">Locandina non disponibile</small>
                                  </div>
                                `;
                              }}
                            />
                          ) : (
                            <div className="eventi-card-placeholder h-100 d-flex flex-column align-items-center justify-content-center">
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
                      
                      {/* Contenuto */}
                      <div className="col-md-7">
                        <div className="eventi-card-content p-3 h-100 d-flex flex-column">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <span className={`eventi-badge ${getEventBadgeColor(event)}`}>
                              {getEventBadgeText(event)}
                            </span>
                            <span className="eventi-type-badge">
                              <i className={`bi ${getEventIcon(event.type)} me-1`}></i>
                              {getEventTypeLabel(event)}
                            </span>
                          </div>
                          
                          <h3 className="eventi-card-title mb-2">{event.title}</h3>
                          
                          <div className="eventi-card-details flex-grow-1">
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
      
      {/* Messaggio se non ci sono eventi futuri o in arrivo */}
      {sortedInArrivoEvents.length === 0 && sortedFutureEvents.length === 0 && (
        <section className="eventi-future-section py-5">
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
      
      {/* Eventi Passati */}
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
                      <div className="eventi-card eventi-past-card">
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
                        <div className="eventi-card-content p-3">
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
                          
                          <h4 className="eventi-card-title mb-2">{event.title}</h4>
                          
                          <p className="eventi-card-desc">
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
                  {translations.eventi_info_title || "Informazioni Utili"}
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
                    {translations.eventi_info_note || "Per maggiori informazioni contattaci."}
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