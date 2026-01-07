// resources/js/Components/CookieConsent.jsx
import React, { useState, useEffect } from 'react';
import './css/CookieConsent.css';

const CookieConsent = () => {
    const [showBanner, setShowBanner] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [isHiding, setIsHiding] = useState(false);
    const [isModalHiding, setIsModalHiding] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [hasConsent, setHasConsent] = useState(false);
    const [preferences, setPreferences] = useState({
        necessary: true,
        analytics: false,
        marketing: false,
        preferences: false
    });

    // Categorie cookie
    const cookieCategories = [
        { 
            key: 'necessary', 
            title: 'Cookie Necessari', 
            icon: 'fa-lock', 
            desc: 'Essenziali per il funzionamento del sito. Questi cookie non possono essere disabilitati.',
            required: true 
        },
        { 
            key: 'analytics', 
            title: 'Cookie Analitici', 
            icon: 'fa-chart-line', 
            desc: 'Ci aiutano a capire come gli utenti interagiscono con il sito, per migliorare l\'esperienza.',
            required: false 
        },
        { 
            key: 'marketing', 
            title: 'Cookie Marketing', 
            icon: 'fa-bullhorn', 
            desc: 'Utilizzati per mostrarti annunci pertinenti e campagne promozionali personalizzate.',
            required: false 
        },
        { 
            key: 'preferences', 
            title: 'Cookie Preferenze', 
            icon: 'fa-sliders-h', 
            desc: 'Memorizzano le tue impostazioni personali come lingua, tema e altre preferenze.',
            required: false 
        }
    ];

    // Durata GDPR reale: 6 mesi (182.5 giorni)
    const COOKIE_DURATION_DAYS = 182.5;
    const COOKIE_DURATION_SECONDS = COOKIE_DURATION_DAYS * 24 * 60 * 60;

    // Funzione per verificare se i cookie sono scaduti
    const areCookiesExpired = (consentDate) => {
        if (!consentDate) return true;
        
        const consentTime = new Date(consentDate).getTime();
        const currentTime = Date.now();
        const sixMonthsInMs = COOKIE_DURATION_DAYS * 24 * 60 * 60 * 1000;
        
        return (currentTime - consentTime) > sixMonthsInMs;
    };

    // Funzioni helper per gestione cookie
    const getCookie = (name) => {
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2) return parts.pop().split(';').shift();
        return null;
    };

    const setCookie = (name, value, days) => {
        const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
        document.cookie = `${name}=${value}; expires=${expires}; path=/; SameSite=Lax`;
    };

    const deleteCookie = (name) => {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    };

    // Inizializza dai cookie salvati
    useEffect(() => {
        const checkCookieConsent = () => {
            // Controlla se esiste il consenso nei cookie HTTP
            const cookieConsent = getCookie('metheresort_cookie_consent');
            const cookiePrefs = getCookie('metheresort_cookie_prefs');
            
            // Controlla anche localStorage per retrocompatibilità
            const savedConsent = localStorage.getItem('metheresort_cookie_consent');
            const savedPrefs = localStorage.getItem('metheresort_cookie_prefs');
            const consentTimestamp = localStorage.getItem('metheresort_cookie_timestamp');
            
            // Usa prima i cookie HTTP, poi localStorage
            let consentType = cookieConsent || savedConsent;
            let preferencesData = cookiePrefs || savedPrefs;
            
            if (consentType && preferencesData) {
                try {
                    // Decodifica le preferenze se vengono dai cookie HTTP
                    if (cookiePrefs) {
                        preferencesData = decodeURIComponent(preferencesData);
                    }
                    
                    const parsedPrefs = JSON.parse(preferencesData);
                    setPreferences(parsedPrefs);
                    
                    // Controlla se i cookie sono scaduti
                    const isExpired = areCookiesExpired(consentTimestamp);
                    
                    if (isExpired) {
                        // Cookie scaduti, mostra di nuovo il banner
                        console.log('Cookie scaduti, mostro di nuovo il banner');
                        localStorage.removeItem('metheresort_cookie_consent');
                        localStorage.removeItem('metheresort_cookie_prefs');
                        localStorage.removeItem('metheresort_cookie_timestamp');
                        
                        // Rimuovi anche i cookie HTTP scaduti
                        deleteCookie('metheresort_cookie_consent');
                        deleteCookie('metheresort_cookie_prefs');
                        
                        setTimeout(() => setShowBanner(true), 1000);
                        setHasConsent(false);
                    } else {
                        // Cookie validi, non mostrare banner
                        setHasConsent(true);
                        loadScripts(parsedPrefs);
                    }
                    
                } catch (error) {
                    console.error('Errore nel parsing delle preferenze:', error);
                    setShowBanner(true);
                    setHasConsent(false);
                }
            } else {
                // Nessun consenso trovato, mostra banner
                setTimeout(() => setShowBanner(true), 1000);
                setHasConsent(false);
            }
        };

        checkCookieConsent();
    }, []);

    // Gestione scroll quando il modal è aperto
    useEffect(() => {
        if (showModal) {
            document.body.classList.add('cookie-modal-open');
        } else {
            document.body.classList.remove('cookie-modal-open');
        }
        
        return () => {
            document.body.classList.remove('cookie-modal-open');
        };
    }, [showModal]);

    // Funzione per salvare i dati sul server
    const saveCookieConsentToServer = async (prefs, consentType) => {
        const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;
        
        if (!csrfToken) {
            console.warn('CSRF token non trovato');
            return false;
        }
        
        const endpoints = [
            '/cookie-consent/track',
            '/api/cookie-consent/track'
        ];
        
        for (const endpoint of endpoints) {
            try {
                const response = await fetch(endpoint, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRF-TOKEN': csrfToken,
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        consent_type: consentType,
                        preferences: prefs
                    }),
                    credentials: 'same-origin'
                });
                
                if (response.ok) {
                    return true;
                }
                
            } catch (error) {
                continue;
            }
        }
        
        return false;
    };

    // Funzione per gestire la chiusura del banner
    const handleCloseBanner = () => {
        setIsHiding(true);
        setTimeout(() => {
            setShowBanner(false);
            setIsHiding(false);
        }, 500);
    };

    // Chiudi banner SENZA salvare - IMPORTANTE: ora salva come "rejected" GDPR-compliant
    const handleCloseWithoutChoice = () => {
        const onlyNecessary = {
            necessary: true,
            analytics: false,
            marketing: false,
            preferences: false
        };
        savePreferences(onlyNecessary, 'rejected');
    };

    const handleOpenModal = () => {
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setIsModalHiding(true);
        setTimeout(() => {
            setShowModal(false);
            setIsModalHiding(false);
        }, 300);
    };

    // Chiudi modal cliccando sull'overlay
    const handleOverlayClick = (e) => {
        if (e.target.classList.contains('cookie-modal-overlay') && !isSaving) {
            handleCloseModal();
        }
    };

    // Salva preferenze con durata GDPR di 6 mesi
    const savePreferences = async (prefs, consentType) => {
        setIsSaving(true);
        
        try {
            const now = new Date();
            const timestamp = now.toISOString();
            
            // 1. Salva in localStorage con timestamp
            localStorage.setItem('metheresort_cookie_consent', consentType);
            localStorage.setItem('metheresort_cookie_prefs', JSON.stringify(prefs));
            localStorage.setItem('metheresort_cookie_timestamp', timestamp);
            
            // 2. Imposta cookie HTTP con scadenza di 6 mesi (GDPR compliant)
            const expires = new Date(now.getTime() + COOKIE_DURATION_SECONDS * 1000);
            const cookieOptions = `expires=${expires.toUTCString()}; path=/; SameSite=Lax`;
            
            document.cookie = `metheresort_cookie_consent=${consentType}; ${cookieOptions}`;
            document.cookie = `metheresort_cookie_prefs=${encodeURIComponent(JSON.stringify(prefs))}; ${cookieOptions}`;
            
            // 3. Segna che l'utente ha dato il consenso
            setHasConsent(true);
            
            // 4. Salva sul server (senza attendere)
            saveCookieConsentToServer(prefs, consentType).catch(console.error);
            
            // 5. Carica gli script appropriati
            loadScripts(prefs);
            
            // 6. Chiudi le interfacce
            handleCloseBanner();
            handleCloseModal();
            
        } catch (error) {
            console.error('Errore nel salvataggio delle preferenze:', error);
        } finally {
            setIsSaving(false);
        }
    };

    // Gestione scelte rapide
    const handleAcceptAll = () => {
        const allAccepted = {
            necessary: true,
            analytics: true,
            marketing: true,
            preferences: true
        };
        savePreferences(allAccepted, 'all');
    };

    const handleAcceptSelected = () => {
        savePreferences(preferences, 'selected');
    };

    // AGGIUNGI QUESTA FUNZIONE CHE MANCAVA
    const handleRejectAll = () => {
        const onlyNecessary = {
            necessary: true,
            analytics: false,
            marketing: false,
            preferences: false
        };
        savePreferences(onlyNecessary, 'rejected');
    };

    // AGGIUNGI ANCHE QUESTA FUNZIONE CHE POTREBBE MANCARE
    const handleResetPreferences = () => {
        setPreferences({
            necessary: true,
            analytics: false,
            marketing: false,
            preferences: false
        });
    };

    const togglePreference = (key) => {
        if (key === 'necessary') return;
        setPreferences(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    // Funzione per caricare script esterni
    const loadScripts = (prefs) => {
        // Analitici (Google Analytics 4)
        if (prefs.analytics && !window.gaLoaded) {
            try {
                const gaId = 'G-XXXXXXXXXX';
                
                const script = document.createElement('script');
                script.async = true;
                script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
                document.head.appendChild(script);
                
                window.dataLayer = window.dataLayer || [];
                window.gtag = function(){window.dataLayer.push(arguments);}
                window.gtag('js', new Date());
                window.gtag('config', gaId);
                
                window.gaLoaded = true;
            } catch (error) {
                console.error('Errore nel caricamento di Google Analytics:', error);
            }
        }

        // Marketing (Facebook Pixel)
        if (prefs.marketing && !window.fbqLoaded) {
            try {
                const pixelId = 'YOUR_PIXEL_ID';
                
                const script = document.createElement('script');
                script.innerHTML = `
                    !function(f,b,e,v,n,t,s){
                        if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                        n.queue=[];t=b.createElement(e);t.async=!0;
                        t.src=v;s=b.getElementsByTagName(e)[0];
                        s.parentNode.insertBefore(t,s)
                    }(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
                    
                    fbq('init', '${pixelId}');
                    fbq('track', 'PageView');
                `;
                document.head.appendChild(script);
                
                window.fbqLoaded = true;
            } catch (error) {
                console.error('Errore nel caricamento di Facebook Pixel:', error);
            }
        }

        // Preferenze
        if (prefs.preferences && !window.prefsLoaded) {
            try {
                const savedTheme = localStorage.getItem('metheresort_theme');
                if (savedTheme === 'dark') {
                    document.documentElement.setAttribute('data-theme', 'dark');
                    document.body.classList.add('dark-mode');
                }
                
                window.prefsLoaded = true;
            } catch (error) {
                console.error('Errore nel caricamento script preferenze:', error);
            }
        }
    };

    // Calcola quante categorie sono attive
    const activeCount = Object.values(preferences).filter(Boolean).length;

    // Se l'utente ha già dato il consenso, mostra solo il bottone per modificare
    if (hasConsent && !showBanner && !showModal) {
        return (
            <button 
                className="cookie-settings-btn"
                onClick={() => setShowModal(true)}
                title="Modifica preferenze cookie"
                aria-label="Modifica preferenze cookie"
                disabled={isSaving}
            >
                <i className="fas fa-cookie-bite"></i>
            </button>
        );
    }

    return (
        <>
            {/* Banner principale in basso */}
            {showBanner && (
                <div className={`cookie-consent ${isHiding ? 'hiding' : ''}`}>
                    <div className="cookie-banner">
                        {/* Bottone X per chiudere in alto a destra */}
                        <button 
                            className="cookie-close-btn"
                            onClick={handleCloseWithoutChoice}
                            aria-label="Chiudi banner cookie"
                            disabled={isSaving}
                        >
                            <i className="fas fa-times"></i>
                        </button>
                        
                        <div className="cookie-content">
                            <div className="cookie-header">
                                <div className="cookie-icon">
                                   <i className="fa-solid fa-cookie-bite"></i>
                                </div>
                                <h5>Gestione Cookie</h5>
                                <span className="cookie-gdpr-compact">
                                    <i className="fas fa-shield-alt"></i>
                                    GDPR compliant
                                </span>
                            </div>

                            <div className="cookie-text">
                                <p>
                                    Il MetheResort utilizza cookie per migliorare la tua esperienza. 
                                    Personalizza le tue preferenze o accetta tutti i cookie.
                                </p>
                                <a href="/privacy" className="cookie-link" target="_blank" rel="noopener noreferrer">
                                    <i className="fas fa-info-circle"></i>
                                    Scopri di più sulla nostra policy
                                </a>
                            </div>
                        </div>
                        
                        {/* Avviso GDPR */}
                        <div className="cookie-gdpr-notice">
                            <i className="fas fa-clock"></i>
                            <p>
                                <strong>Durata del consenso:</strong> Le tue preferenze sono valide per <strong>6 mesi</strong> 
                                (come previsto dal GDPR), poi ti chiederemo di nuovo.
                            </p>
                        </div>
                        
                        <div className="cookie-buttons justify-content-center mt-5">
                            <button 
                                className="btn btn-settings"
                                onClick={handleOpenModal}
                                disabled={isSaving}
                            >
                                <i className="fas fa-cog"></i>
                                {isSaving ? 'Salvataggio...' : 'Impostazioni'}
                            </button>
                            <button 
                                className="btn btn-reject"
                                onClick={handleRejectAll}  
                                disabled={isSaving}
                            >
                                <i className="fas fa-times"></i>
                                Rifiuta
                            </button>
                            <button 
                                className="btn btn-accept-selected"
                                onClick={handleAcceptSelected}
                                disabled={isSaving}
                            >
                                <i className="fas fa-check"></i>
                                Accetta scelti
                            </button>
                            <button 
                                className="btn btn-accept-all"
                                onClick={handleAcceptAll}
                                disabled={isSaving}
                            >
                                <i className="fas fa-check-double"></i>
                                Accetta tutti
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal impostazioni */}
            {showModal && (
                <div 
                    className={`cookie-modal-overlay ${isModalHiding ? 'hiding' : ''}`}
                    onClick={handleOverlayClick}
                >
                    <div className={`cookie-modal ${isModalHiding ? 'hiding' : ''}`}>
                        <div className="cookie-modal-header">
                            <h4>
                                <i className="fas fa-sliders-h"></i>
                                Personalizza i Cookie
                            </h4>
                            <button 
                                className="cookie-modal-close" 
                                onClick={handleCloseModal}
                                aria-label="Chiudi"
                                disabled={isSaving}
                            >
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        <div className="cookie-modal-body">
                            <p className="cookie-modal-intro">
                                Seleziona le categorie di cookie che vuoi accettare. I cookie necessari 
                                sono sempre attivi per garantire il funzionamento del sito.
                                <span className="gdpr-badge">GDPR 6 mesi</span>
                            </p>

                            <div className="cookie-categories-list">
                                {cookieCategories.map(category => (
                                    <div key={category.key} className="cookie-category-modal">
                                        <div className="cookie-category-header">
                                            <div className="category-title">
                                                <div className="category-icon-modal">
                                                    <i className={`fas ${category.icon}`}></i>
                                                </div>
                                                <h5>{category.title}</h5>
                                            </div>
                                            {category.required && (
                                                <span className="category-required">Obbligatorio</span>
                                            )}
                                        </div>
                                        
                                        <p className="cookie-category-description">
                                            {category.desc}
                                        </p>

                                        <div className="cookie-switch-container">
                                            <span className="switch-label">
                                                {preferences[category.key] ? 'Attivato' : 'Disattivato'}
                                            </span>
                                            <div className="form-check form-switch">
                                                <input
                                                    type="checkbox"
                                                    className="form-check-input modal-switch"
                                                    checked={preferences[category.key]}
                                                    onChange={() => togglePreference(category.key)}
                                                    disabled={category.required || isSaving}
                                                    id={`switch-${category.key}`}
                                                />
                                                <label 
                                                    className="form-check-label" 
                                                    htmlFor={`switch-${category.key}`}
                                                ></label>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="cookie-modal-footer">
                                <div className="modal-footer-left">
                                    <button 
                                        className="btn btn-modal-reset"
                                        onClick={handleResetPreferences} 
                                        disabled={isSaving}
                                    >
                                        <i className="fas fa-undo"></i>
                                        Reimposta
                                    </button>
                                    <div className="selected-count">
                                        <small>
                                            <i className="fas fa-check-circle"></i>
                                            {activeCount} di {cookieCategories.length} categorie attive
                                        </small>
                                    </div>
                                </div>
                                
                                <div className="modal-footer-right">
                                    <button 
                                        className="btn btn-modal-cancel"
                                        onClick={handleCloseModal}
                                        disabled={isSaving}
                                    >
                                        <i className="fas fa-times"></i>
                                        Chiudi
                                    </button>
                                    <button 
                                        className="btn btn-modal-save"
                                        onClick={handleAcceptSelected}
                                        disabled={isSaving}
                                    >
                                        {isSaving ? (
                                            <>
                                                <i className="fas fa-spinner fa-spin me-2"></i>
                                                Salvataggio...
                                            </>
                                        ) : (
                                            <>
                                                <i className="fas fa-save"></i>
                                                Salva preferenze
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                            
                            {/* Informazioni aggiuntive - AGGIORNATO con durata GDPR */}
                            <div className="cookie-info">
                                <div className="cookie-gdpr-notice-modal">
                                    <i className="fas fa-shield-alt"></i>
                                    <p>
                                        <strong>Sistema GDPR compliant:</strong> Le tue scelte saranno memorizzate per 
                                        <strong> 6 mesi</strong> (durata massima consentita). 
                                        Dopo questo periodo, ti chiederemo di nuovo il consenso. 
                                        Puoi modificare le preferenze in qualsiasi momento.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default CookieConsent;