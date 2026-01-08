import React, { useState, useEffect } from "react";
import "./css/CookieConsent.css";

// Key per il localStorage
const COOKIE_STORAGE_KEY = "cookie_consent";

// Durata cookie: produzione → 6 mesi, test → 5 minuti
// const COOKIE_DURATION_MS = 182.5 * 24 * 60 * 60 * 1000; // 6 mesi
const COOKIE_DURATION_MS = 5 * 60 * 1000; // 5 minuti per test

const GA4_ID = "G-78FL2822XF"; // sostituisci con la tua chiave GA4

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);
  const [prefs, setPrefs] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
  });
  const [userPrefs, setUserPrefs] = useState({
    language: navigator.language || "it",
    theme: "light",
    lastPage: "/",
  });

  // Controlla il consenso e le preferenze all'avvio
  useEffect(() => {
    // 1. Consenso cookie
    const savedConsent = localStorage.getItem(COOKIE_STORAGE_KEY);
    if (savedConsent) {
      const parsed = JSON.parse(savedConsent);
      const now = Date.now();

      // Se scaduto → mostra banner
      if (parsed.expiresAt && now > parsed.expiresAt) {
        localStorage.removeItem(COOKIE_STORAGE_KEY);
        setVisible(true);
      } else {
        setPrefs(parsed.preferences);
        window.cookiePrefs = parsed.preferences;

        if (parsed.preferences.analytics) initGA4();
      }
    } else {
      setVisible(true);
    }

    // 2. Preferenze UX dell'utente
    const savedPrefs = localStorage.getItem("user_prefs");
    if (savedPrefs) {
      setUserPrefs(JSON.parse(savedPrefs));
    }
  }, []);

  // Inizializza GA4 in modo GDPR‑safe
  const initGA4 = () => {
    if (window.ga4Initialized) return;

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };

    window.gtag("js", new Date());
    window.gtag("config", GA4_ID, { anonymize_ip: true });
    window.ga4Initialized = true;
  };

  // Rimuove eventuali cookie GA se l’utente rifiuta
  const removeGACookies = () => {
    ["_ga", "_gid", "_gat"].forEach((name) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    });
  };

  // Pulisce eventuali cookie residui del vecchio sistema
  const cleanOldCookies = () => {
    [
      "metheresort_cookie_consent",
      "metheresort_cookie_prefs",
      "metheresort_cookie_timestamp",
    ].forEach((name) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    });
  };

  // Salva il consenso nel localStorage
  const saveConsent = (preferences) => {
    const expiresAt = Date.now() + COOKIE_DURATION_MS;
    const payload = { preferences, expiresAt };
    localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(payload));
    setPrefs(preferences);
    window.cookiePrefs = preferences;
    cleanOldCookies();
    setVisible(false);
  };

  const handleAcceptAll = () => {
    saveConsent({ necessary: true, analytics: true, marketing: true });
    initGA4();
  };

  const handleRejectAll = () => {
    saveConsent({ necessary: true, analytics: false, marketing: false });
    removeGACookies();
  };

  // Salva preferenze UX utente (lingua, tema, ultima pagina)
  const saveUserPrefs = (newPrefs) => {
    const updated = { ...userPrefs, ...newPrefs };
    setUserPrefs(updated);
    localStorage.setItem("user_prefs", JSON.stringify(updated));
  };

  // Esempio: funzione da chiamare quando l’utente cambia lingua
  const changeLanguage = (lang) => {
    saveUserPrefs({ language: lang });
  };

  // Esempio: funzione da chiamare quando l’utente cambia tema
  const changeTheme = (theme) => {
    saveUserPrefs({ theme });
  };

  // Esempio: aggiornamento ultima pagina visitata
  const updateLastPage = (path) => {
    saveUserPrefs({ lastPage: path });
  };

  if (!visible) return null;

  return (
    <>
      {/* Overlay */}
      <div className="cookie-overlay"></div>

      {/* Banner */}
      <div className="cookie-box-wrapper">
        <div className="cookie-box">
          <div className="cookie-box-header">
            <i className="fas fa-cookie-bite"></i>
            <h6>Utilizzo dei cookie</h6>
          </div>

          <p>
            Questo sito utilizza cookie tecnici necessari e, previo consenso,
            cookie analitici e di marketing per migliorare la tua esperienza di
            navigazione.
          </p>

          <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">
            Informativa sulla privacy
          </a>

          <div className="cookie-box-actions">
            <button className="cookie-btn-reject" onClick={handleRejectAll}>
              Rifiuta
            </button>
            <button className="cookie-btn-accept" onClick={handleAcceptAll}>
              Accetta tutti
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CookieConsent;
