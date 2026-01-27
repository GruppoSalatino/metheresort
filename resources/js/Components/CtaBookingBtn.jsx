import React, { useState, useEffect } from "react";
import "./css/CtaBookingBtn.css";

const CtaBookingBtn = () => {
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

    return (
        <button
            className="booking-floating"
            data-bs-toggle="modal"
            data-bs-target="#prenotaModal"
            aria-label={translations.PRENOTA_ORA || "Prenota Ora"}
        >
            {translations.PRENOTA_ORA || "Prenota Ora"}
        </button>
    );
};

export default CtaBookingBtn;