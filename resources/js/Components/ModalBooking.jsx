import React, { useState, useEffect } from "react";
import "./css/ModalBooking.css";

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
          <div className="modal-header border-0">
            <h5 className="modal-title" id="prenotaModalLabel">
              {translations.booking_title || "Prenota il tuo soggiorno"}
            </h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              data-bs-dismiss="modal"
              aria-label={translations.close || "Chiudi"}
            ></button>
          </div>

          {/* Body / Form */}
          <div className="modal-body">
            <form className="booking-form" onSubmit={handleSearch}>
              <div className="row g-4">
                <div className="col-md-6">
                  <label className="form-label">
                    {translations.checkin || "Arrivo"}
                  </label>
                  <input
                    type="date"
                    className="form-control booking-input"
                    value={checkin}
                    onChange={(e) => setCheckin(e.target.value)}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">
                    {translations.checkout || "Partenza"}
                  </label>
                  <input
                    type="date"
                    className="form-control booking-input"
                    value={checkout}
                    onChange={(e) => setCheckout(e.target.value)}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">
                    {translations.adults || "Adulti"}
                  </label>
                  <input
                    type="number"
                    min="1"
                    className="form-control booking-input"
                    value={adults}
                    onChange={(e) => setAdults(e.target.value)}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">
                    {translations.children || "Bambini"}
                  </label>
                  <input
                    type="number"
                    min="0"
                    className="form-control booking-input"
                    value={children}
                    onChange={(e) => setChildren(e.target.value)}
                  />
                </div>
              </div>

              <div className="text-center mt-4">
                <button type="submit" className="btn booking-btn">
                  {translations.search_availability || "Cerca disponibilità"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
