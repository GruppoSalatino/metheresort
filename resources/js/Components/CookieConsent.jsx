import React, { useState, useEffect } from "react";
import "./css/CookieConsent.css";

const COOKIE_STORAGE_KEY = "cookie_consent";
const COOKIE_DURATION_MS = 5 * 60 * 1000; // 5 minuti per test
// const COOKIE_DURATION_MS = 182.5 * 24 * 60 * 60 * 1000; // 6 mesi
const GA4_ID = "G-78FL2822XF"; // sostituisci con la tua chiave GA4

const CookieConsent = ({ appLanguage, setAppLanguage }) => {
  const [visible, setVisible] = useState(false);
  const [prefs, setPrefs] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
  });

  // -------------------------------
  // All'avvio controlla consenso e lingua
  // -------------------------------
  useEffect(() => {
    const saved = localStorage.getItem(COOKIE_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      const now = Date.now();

      // Se il consenso è scaduto → mostra banner
      if (parsed.expiresAt && now > parsed.expiresAt) {
        localStorage.removeItem(COOKIE_STORAGE_KEY);
        setVisible(true);
      } else {
        // Imposta le preferenze cookie
        setPrefs(parsed.preferences);
        window.cookiePrefs = parsed.preferences;

        // Inizializza GA4 se consentito
        if (parsed.preferences.analytics) initGA4();

        // Imposta lingua salvata (se presente)
        if (parsed.language) setAppLanguage(parsed.language);
      }
    } else {
      setVisible(true);
    }

    // Imposta lingua salvata separatamente (fallback se non nel payload cookie)
    const savedLang = localStorage.getItem("userLanguage");
    if (savedLang) setAppLanguage(savedLang);
  }, []);

  // -------------------------------
  // Inizializza GA4 in modo GDPR-safe
  // -------------------------------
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

  // -------------------------------
  // Rimuove eventuali cookie GA precedenti
  // -------------------------------
  const removeGACookies = () => {
    ["_ga", "_gid", "_gat"].forEach((name) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    });
  };

  // -------------------------------
  // Pulisce eventuali cookie residui vecchi
  // -------------------------------
  const cleanOldCookies = () => {
    [
      "metheresort_cookie_consent",
      "metheresort_cookie_prefs",
      "metheresort_cookie_timestamp",
    ].forEach((name) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    });
  };

  // -------------------------------
  // Salva il consenso e lingua
  // -------------------------------
  const saveConsent = (preferences, language) => {
    const expiresAt = Date.now() + COOKIE_DURATION_MS;
    const payload = { preferences, expiresAt, language };
    localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(payload));
    setPrefs(preferences);
    window.cookiePrefs = preferences;

    // Salva lingua anche separatamente
    if (language) localStorage.setItem("userLanguage", language);

    cleanOldCookies();
    setVisible(false);
  };

  // -------------------------------
  // Gestione accetta tutto
  // -------------------------------
  const handleAcceptAll = () => {
    saveConsent(
      { necessary: true, analytics: true, marketing: true },
      appLanguage || "it"
    );
    initGA4();
  };

  // -------------------------------
  // Gestione rifiuta tutto
  // -------------------------------
  const handleRejectAll = () => {
    saveConsent(
      { necessary: true, analytics: false, marketing: false },
      appLanguage || "it"
    );
    removeGACookies();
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
            cookie analitici per migliorare la tua esperienza di navigazione. La
            lingua che scegli verrà ricordata per i tuoi prossimi accessi.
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
