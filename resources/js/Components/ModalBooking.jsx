import React, { useState, useEffect } from "react";
import "./css/ModalBooking.css";

// Componenti per le icone SVG
const CalendarIcon = () => (
  <svg className="icon-calendar" viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const HomeIcon = () => (
  <svg className="icon-home" viewBox="0 0 24 24">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
);

const UserIcon = () => (
  <svg className="icon-user" viewBox="0 0 24 24">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const ChildIcon = () => (
  <svg className="icon-child" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10"></circle>
    <circle cx="9.5" cy="10" r="1.5"></circle>
    <circle cx="14.5" cy="10" r="1.5"></circle>
    <path d="M8.5 14.5C8.5 14.5 9.5 16 12 16s3.5-1.5 3.5-1.5"></path>
  </svg>
);

const ArrowIcon = () => (
  <svg className="icon-arrow" viewBox="0 0 24 24">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

const BookIcon = () => (
  <svg className="icon-book" viewBox="0 0 24 24">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
  </svg>
);

export default function ModalBooking() {
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);

  const codice = "755767";

  // Stato traduzioni
  const [translations, setTranslations] = useState({});

  // Aggiorna traduzioni quando cambia la lingua globalmente
  useEffect(() => {
    const handleLangChange = (e) => {
      if (e.detail?.welcomeTranslations) {
        setTranslations(e.detail.welcomeTranslations);
      }
    };

    window.addEventListener("languageChanged", handleLangChange);
    return () =>
      window.removeEventListener("languageChanged", handleLangChange);
  }, []);

  // Funzioni per incrementare/decrementare gli ospiti
  const incrementAdults = () => setAdults(prev => Math.min(prev + 1, 10));
  const decrementAdults = () => setAdults(prev => Math.max(prev - 1, 1));
  const incrementChildren = () => setChildren(prev => Math.min(prev + 1, 10));
  const decrementChildren = () => setChildren(prev => Math.max(prev - 1, 0));

  // Formatta la data per display
  const formatDateForDisplay = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString('it-IT', {
      weekday: 'short',
      day: 'numeric',
      month: 'short'
    });
  };

  // Funzione di ricerca / prenotazione
  const handleSearch = (e) => {
    e.preventDefault();

    // Se checkin o checkout non sono selezionati, apri solo la pagina principale
    if (!checkin || !checkout) {
      window.open(
        `https://book.octorate.com/octobook/site/reservation/index.xhtml?codice=${codice}`,
        "_blank"
      );
      return;
    }

    const url = `https://book.octorate.com/octobook/site/reservation/result.xhtml?checkin=${checkin}&checkout=${checkout}&pax=${adults}&children=${children}&childrenAges=&codice=${codice}`;

    window.open(url, "_blank");
  };

  // Ottieni la data minima (oggi) e massima (un anno da oggi)
  const today = new Date().toISOString().split('T')[0];
  const maxDate = new Date();
  maxDate.setFullYear(maxDate.getFullYear() + 1);
  const maxDateStr = maxDate.toISOString().split('T')[0];

  return (
    <div
      className="modal fade"
      id="prenotaModal"
      tabIndex="-1"
      aria-labelledby="prenotaModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content custom-modal">
          {/* Header */}
          <div className="modal-header">
            <div className="modal-title-wrapper">
              <div className="modal-title-icon">
                <BookIcon />
              </div>
              <h5 className="modal-title" id="prenotaModalLabel">
                {translations.booking_title || "Prenota il tuo soggiorno"}
              </h5>
            </div>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label={translations.close || "Chiudi"}
            >
              <div className="close-icon"></div>
            </button>
          </div>

          {/* Body / Form */}
          <div className="modal-body">
            <form className="booking-form" onSubmit={handleSearch}>
              <div className="input-grid">
                {/* Arrivo */}
                <div className="form-group">
                  <label className="form-label">
                    <div className="label-icon">
                      <CalendarIcon />
                    </div>
                    {translations.checkin || "ARRIVO"}
                  </label>
                  <div className="input-container">
                    <div className="input-icon">
                      <CalendarIcon />
                    </div>
                    <input
                      type="date"
                      className="form-control booking-input"
                      value={checkin}
                      onChange={(e) => setCheckin(e.target.value)}
                      min={today}
                      max={maxDateStr}
                      required
                    />
                    {!checkin && (
                      <div className="date-placeholder" style={{
                        position: 'absolute',
                        left: '56px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        pointerEvents: 'none',
                        color: 'rgba(70, 105, 146, 0.6)'
                      }}>    
                      </div>
                    )}
                  </div>
                </div>

                {/* Partenza */}
                <div className="form-group">
                  <label className="form-label">
                    <div className="label-icon">
                      <HomeIcon />
                    </div>
                    {translations.checkout || "PARTENZA"}
                  </label>
                  <div className="input-container">
                    <div className="input-icon">
                      <HomeIcon />
                    </div>
                    <input
                      type="date"
                      className="form-control booking-input"
                      value={checkout}
                      onChange={(e) => setCheckout(e.target.value)}
                      min={checkin || today}
                      max={maxDateStr}
                      required
                    />
                    {!checkout && (
                      <div className="date-placeholder" style={{
                        position: 'absolute',
                        left: '56px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        pointerEvents: 'none',
                        color: 'rgba(70, 105, 146, 0.6)'
                      }}>
                      </div>
                    )}
                  </div>
                </div>

                {/* Adulti */}
                <div className="form-group">
                  <label className="form-label">
                    <div className="label-icon">
                      <UserIcon />
                    </div>
                    {translations.adults || "ADULTI"}
                  </label>
                  <div className="input-container">
                    <div className="input-icon">
                      <UserIcon />
                    </div>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      className="form-control booking-input"
                      value={adults}
                      onChange={(e) => setAdults(Math.max(1, Math.min(10, Number(e.target.value))))}
                      required
                    />
                    <div className="number-controls">
                      <button 
                        type="button" 
                        className="number-btn"
                        onClick={decrementAdults}
                        aria-label="Decrementa adulti"
                      >
                        -
                      </button>
                      <button 
                        type="button" 
                        className="number-btn"
                        onClick={incrementAdults}
                        aria-label="Incrementa adulti"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Bambini */}
                <div className="form-group">
                  <label className="form-label">
                    <div className="label-icon">
                      <ChildIcon />
                    </div>
                    {translations.children || "BAMBINI"}
                  </label>
                  <div className="input-container">
                    <div className="input-icon">
                      <ChildIcon />
                    </div>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      className="form-control booking-input"
                      value={children}
                      onChange={(e) => setChildren(Math.max(0, Math.min(10, Number(e.target.value))))}
                      required
                    />
                    <div className="number-controls">
                      <button 
                        type="button" 
                        className="number-btn"
                        onClick={decrementChildren}
                        aria-label="Decrementa bambini"
                      >
                        -
                      </button>
                      <button 
                        type="button" 
                        className="number-btn"
                        onClick={incrementChildren}
                        aria-label="Incrementa bambini"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button type="submit" className="btn booking-btn">
                  <span>{translations.search_availability || "VERIFICA DISPONIBILITÀ"}</span>
                  <div className="booking-btn-icon">
                    <ArrowIcon />
                  </div>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}