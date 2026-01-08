import React, { useState, useEffect } from "react";
import "./css/CookieConsent.css";

const COOKIE_STORAGE_KEY = "cookie_consent";
const USER_PREFS_KEY = "user_prefs";
const COOKIE_DURATION_MS = 5 * 60 * 1000; // 5 minuti per test
const GA4_ID = "G-78FL2822XF";

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);
  const [prefs, setPrefs] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
  });

  // Controlla il consenso all'avvio
  useEffect(() => {
    const savedConsent = localStorage.getItem(COOKIE_STORAGE_KEY);
    if (savedConsent) {
      const parsed = JSON.parse(savedConsent);
      const now = Date.now();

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
  }, []);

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

  const removeGACookies = () => {
    ["_ga", "_gid", "_gat"].forEach((name) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    });
  };

  const cleanOldCookies = () => {
    [
      "metheresort_cookie_consent",
      "metheresort_cookie_prefs",
      "metheresort_cookie_timestamp",
    ].forEach((name) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    });
  };

  // Salva il consenso e aggiungi la lingua se disponibile
  const saveConsent = (preferences) => {
    const expiresAt = Date.now() + COOKIE_DURATION_MS;
    const payload = { preferences, expiresAt };
    localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(payload));
    setPrefs(preferences);
    window.cookiePrefs = preferences;
    cleanOldCookies();
    setVisible(false);

    // Leggi la lingua dalle preferenze utente
    const savedPrefs = localStorage.getItem(USER_PREFS_KEY);
    if (savedPrefs) {
      try {
        const userPrefs = JSON.parse(savedPrefs);
        if (userPrefs.language) {
          // Includi la lingua nelle preferenze cookie (opzionale)
          preferences.language = userPrefs.language;
          
          // Emetti evento per aggiornare la Navbar
          window.dispatchEvent(
            new CustomEvent("cookieConsentSaved", { 
              detail: { preferences: { ...preferences, language: userPrefs.language } } 
            })
          );
          return;
        }
      } catch (e) {
        console.error("Errore lettura preferenze utente:", e);
      }
    }

    // Emetti comunque l'evento senza lingua
    window.dispatchEvent(
      new CustomEvent("cookieConsentSaved", { detail: { preferences } })
    );
  };

  const handleAcceptAll = () => {
    saveConsent({ necessary: true, analytics: true, marketing: true });
    initGA4();
  };

  const handleRejectAll = () => {
    saveConsent({ necessary: true, analytics: false, marketing: false });
    removeGACookies();
  };

  if (!visible) return null;

  return (
    <>
      <div className="cookie-overlay"></div>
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