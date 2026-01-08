import React, { useState, useEffect } from "react";
import "./css/CookieConsent.css";

// Import dei file di traduzione
import itCookie from "../../../i18n/it/cookie.json";
import enCookie from "../../../i18n/en/cookie.json";
import frCookie from "../../../i18n/fr/cookie.json";
import deCookie from "../../../i18n/de/cookie.json";

const translationsMap = { it: itCookie, en: enCookie, fr: frCookie, de: deCookie };

const COOKIE_STORAGE_KEY = "cookie_consent";
const USER_PREFS_KEY = "user_prefs";
const COOKIE_DURATION_MS = 5 * 60 * 1000; // 5 minuti per test
const GA4_ID = "G-78FL2822XF";

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);
  const [translations, setTranslations] = useState(translationsMap.it);
  const [currentLocale, setCurrentLocale] = useState("it");
  const [prefs, setPrefs] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
  });

  // Cambio lingua
  const loadTranslations = (locale) => {
    setTranslations(translationsMap[locale] || translationsMap.it);
    setCurrentLocale(locale);
  };

  useEffect(() => {
    const handleLangChange = (e) => {
      const locale = e.detail?.locale;
      if (locale) {
        loadTranslations(locale);
        // Quando cambia lingua, resetta la card attiva
        setActiveEvent(null);
      }
    };
    window.addEventListener("languageChanged", handleLangChange);
    return () => window.removeEventListener("languageChanged", handleLangChange);
  }, []);

  // Controlla il consenso all'avvio
  useEffect(() => {
    const savedConsent = localStorage.getItem(COOKIE_STORAGE_KEY);
    if (savedConsent) {
      try {
        const parsed = JSON.parse(savedConsent);
        const now = Date.now();

        // Se scaduto → rimuovi tutto e resetta lingua
        if (parsed.expiresAt && now > parsed.expiresAt) {
          localStorage.removeItem(COOKIE_STORAGE_KEY);
          removeGACookies();
          resetLanguageToItalian(); // Questo emette entrambi gli eventi
          setVisible(true);
          delete window.cookiePrefs;
        } else {
          // Cookie ancora validi
          setPrefs(parsed.preferences);
          window.cookiePrefs = parsed.preferences;

          if (parsed.preferences.analytics) initGA4();
        }
      } catch (e) {
        console.error("Errore parsing cookie:", e);
        localStorage.removeItem(COOKIE_STORAGE_KEY);
        resetLanguageToItalian();
        setVisible(true);
      }
    } else {
      // Nessun consenso salvato
      setVisible(true);
    }
  }, []);

  // Funzione per resettare la lingua a italiano
  const resetLanguageToItalian = () => {
    try {
      const savedPrefs = localStorage.getItem(USER_PREFS_KEY);
      let prefs = savedPrefs ? JSON.parse(savedPrefs) : {};
      
      // Forza la lingua a italiano
      prefs.language = "it";
      prefs.languageResetAt = Date.now();
      
      localStorage.setItem(USER_PREFS_KEY, JSON.stringify(prefs));
      
      // Emetti evento per aggiornare la navbar e altri componenti
      window.dispatchEvent(
        new CustomEvent("languageResetToItalian", {
          detail: { timestamp: Date.now() }
        })
      );
      
      // Emetti anche l'evento cookieExpired per compatibilità
      window.dispatchEvent(new CustomEvent("cookieExpired"));
    } catch (e) {
      console.error("Errore reset lingua:", e);
    }
  };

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
    ["_ga", "_gid", "_gat", "_ga_" + GA4_ID.replace("G-", "")].forEach((name) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${window.location.hostname};`;
    });
    
    // Rimuovi anche i cookie di terze parti
    document.cookie = `_ga=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.google.com;`;
    document.cookie = `_gid=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.google.com;`;
    
    // Resetta GA4
    window.ga4Initialized = false;
    delete window.dataLayer;
    delete window.gtag;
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

  // Salva il consenso
  const saveConsent = (preferences) => {
    const expiresAt = Date.now() + COOKIE_DURATION_MS;
    const payload = { 
      preferences: {
        necessary: preferences.necessary,
        analytics: preferences.analytics,
        marketing: preferences.marketing
      }, 
      expiresAt 
    };
    
    localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(payload));
    setPrefs(preferences);
    window.cookiePrefs = preferences;
    cleanOldCookies();
    setVisible(false);

    // Emetti evento
    window.dispatchEvent(
      new CustomEvent("cookieConsentSaved", { 
        detail: { 
          preferences: payload.preferences,
          action: preferences.analytics ? "accepted" : "rejected"
        } 
      })
    );

    // Se accetta analytics, inizializza GA4
    if (preferences.analytics) {
      initGA4();
    } else {
      removeGACookies();
    }
  };

  const handleAcceptAll = () => {
    saveConsent({ necessary: true, analytics: true, marketing: true });
  };

  const handleRejectAll = () => {
    saveConsent({ necessary: true, analytics: false, marketing: false });
  };

  if (!visible) return null;

  return (
    <>
      <div className="cookie-overlay"></div>
      <div className="cookie-box-wrapper">
        <div className="cookie-box">
          <div className="cookie-box-header">
            <i className="fas fa-cookie-bite"></i>
            <h6>{translations.cookie_title}</h6>
          </div>

          <p>{translations.cookie_info}</p>

          <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">
            <i className="bi bi-info-circle-fill me-2"></i>{translations.cookie_privacy_info}
          </a>

          <div className="cookie-box-actions">
            <button className="cookie-btn-reject" onClick={handleRejectAll}>
              {translations.cookie_btn_rejected}
            </button>
            <button className="cookie-btn-accept" onClick={handleAcceptAll}>
              {translations.cookie_btn_accepted}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CookieConsent;