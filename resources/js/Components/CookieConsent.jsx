// resources/js/Components/CookieConsent.jsx
import React, { useState, useEffect } from 'react';
import './css/cookie-consent.css';

const CookieConsent = () => {
    const [showBanner, setShowBanner] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [isHiding, setIsHiding] = useState(false);
    const [isModalHiding, setIsModalHiding] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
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

    // Inizializza dai cookie salvati
    useEffect(() => {
        const savedConsent = localStorage.getItem('metheresort_cookie_consent');
        const savedPrefs = localStorage.getItem('metheresort_cookie_prefs');
        
        if (!savedConsent) {
            // Nessun consenso salvato, mostra il banner dopo un breve ritardo
            const timer = setTimeout(() => {
                setShowBanner(true);
            }, 1000);
            return () => clearTimeout(timer);
        } else if (savedPrefs) {
            // Consenso già dato, carica le preferenze
            try {
                const parsedPrefs = JSON.parse(savedPrefs);
                setPreferences(parsedPrefs);
                loadScripts(parsedPrefs);
            } catch (error) {
                console.error('Errore nel parsing delle preferenze cookie:', error);
                setShowBanner(true);
            }
        }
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
        console.log('🔄 Salvataggio consenso cookie...', { prefs, consentType });
        
        const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;
        
        if (!csrfToken) {
            console.error('❌ CSRF Token non trovato!');
            return false;
        }
        
        // PROVA PRIMA con /cookie-consent/track (route principale)
        const endpoints = [
            '/cookie-consent/track',  // Prima prova questa
            '/api/cookie-consent/track'  // Poi questa se la prima fallisce
        ];
        
        for (const endpoint of endpoints) {
            try {
                console.log(`🔍 Tentativo con endpoint: ${endpoint}`);
                
                const response = await fetch(endpoint, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRF-TOKEN': csrfToken,
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        consent_type: consentType,
                        preferences: prefs,
                        page_url: window.location.href
                    }),
                    credentials: 'same-origin'
                });
                
                console.log(`📤 Risposta da ${endpoint}:`, {
                    status: response.status,
                    ok: response.ok
                });
                
                if (response.ok) {
                    const result = await response.json();
                    console.log('✅ Consenso salvato:', result);
                    return true;
                } else {
                    const errorText = await response.text();
                    console.warn(`⚠️ Endpoint ${endpoint} fallito:`, errorText);
                    // Prova il prossimo endpoint
                }
                
            } catch (error) {
                console.error(`❌ Errore con endpoint ${endpoint}:`, error);
                // Prova il prossimo endpoint
            }
        }
        
        // Se tutti gli endpoint falliscono, prova con FormData come fallback
        console.log('🔄 Tentativo fallback con FormData...');
        
        try {
            const formData = new FormData();
            formData.append('consent_type', consentType);
            formData.append('preferences', JSON.stringify(prefs));
            formData.append('page_url', window.location.href);
            formData.append('_token', csrfToken);
            
            const response = await fetch('/cookie-consent/track', {
                method: 'POST',
                body: formData,
                credentials: 'same-origin'
            });
            
            if (response.ok) {
                console.log('✅ Fallback riuscito');
                return true;
            }
        } catch (fallbackError) {
            console.error('❌ Fallback fallito:', fallbackError);
        }
        
        return false;
    };

    // Funzione per gestire la chiusura del banner
    const handleClose = () => {
        setIsHiding(true);
        setTimeout(() => {
            setShowBanner(false);
            setIsHiding(false);
        }, 500);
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

    // Salva preferenze
    const savePreferences = async (prefs, consentType) => {
        setIsSaving(true);
        
        try {
            // 1. Salva in localStorage
            localStorage.setItem('metheresort_cookie_consent', consentType);
            localStorage.setItem('metheresort_cookie_prefs', JSON.stringify(prefs));
            
            // 2. Imposta cookie HTTP
            const cookieOptions = `path=/; max-age=31536000; SameSite=Lax`;
            document.cookie = `cookie_consent=${consentType}; ${cookieOptions}`;
            document.cookie = `cookie_preferences=${encodeURIComponent(JSON.stringify(prefs))}; ${cookieOptions}`;
            
            // 3. Salva sul server (senza attendere)
            saveCookieConsentToServer(prefs, consentType).catch(console.error);
            
            // 4. Carica gli script appropriati
            loadScripts(prefs);
            
            // 5. Chiudi le interfacce
            handleClose();
            handleCloseModal();
            
            // 6. Notifica l'utente (opzionale)
            console.log(`✅ Preferenze cookie salvate: ${consentType}`);
            
        } catch (error) {
            console.error('❌ Errore nel salvataggio delle preferenze:', error);
            // Mostra un messaggio di errore all'utente se necessario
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

    const handleRejectAll = () => {
        const onlyNecessary = {
            necessary: true,
            analytics: false,
            marketing: false,
            preferences: false
        };
        savePreferences(onlyNecessary, 'rejected');
    };

    const handleResetPreferences = () => {
        setPreferences({
            necessary: true,
            analytics: false,
            marketing: false,
            preferences: false
        });
    };

    const togglePreference = (key) => {
        if (key === 'necessary') return; // Non permettere di disabilitare i necessari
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
                // Sostituisci G-XXXXXXXXXX con il tuo ID di misurazione GA4
                const gaId = 'G-XXXXXXXXXX';
                
                // Inietta lo script gtag.js
                const script = document.createElement('script');
                script.async = true;
                script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
                document.head.appendChild(script);
                
                // Inizializza GA4
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', gaId);
                
                // Evento personalizzato per tracciare il consenso
                gtag('event', 'cookie_consent_given', {
                    consent_type: localStorage.getItem('metheresort_cookie_consent'),
                    analytics_enabled: prefs.analytics,
                    marketing_enabled: prefs.marketing,
                    preferences_enabled: prefs.preferences
                });
                
                window.gaLoaded = true;
                console.log('✅ Google Analytics caricato');
            } catch (error) {
                console.error('❌ Errore nel caricamento di Google Analytics:', error);
            }
        }

        // Marketing (Facebook Pixel)
        if (prefs.marketing && !window.fbqLoaded) {
            try {
                // Sostituisci 'YOUR_PIXEL_ID' con il tuo ID Facebook Pixel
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
                    
                    // Traccia evento consenso cookie
                    fbq('trackCustom', 'CookieConsent', {
                        consent_type: '${localStorage.getItem('metheresort_cookie_consent')}',
                        analytics: ${prefs.analytics},
                        marketing: ${prefs.marketing},
                        preferences: ${prefs.preferences}
                    });
                `;
                document.head.appendChild(script);
                
                // Aggiungi anche noscript per i browser che lo supportano
                const noscript = document.createElement('noscript');
                noscript.innerHTML = `<img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1" />`;
                document.body.appendChild(noscript);
                
                window.fbqLoaded = true;
                console.log('✅ Facebook Pixel caricato');
            } catch (error) {
                console.error('❌ Errore nel caricamento di Facebook Pixel:', error);
            }
        }

        // Preferenze (esempio: carica script per personalizzazioni)
        if (prefs.preferences && !window.prefsLoaded) {
            try {
                // Esempio: carica script per tema scuro, lingua, ecc.
                console.log('⚙️ Script preferenze caricati');
                
                // Esempio: applica tema salvato
                const savedTheme = localStorage.getItem('metheresort_theme');
                if (savedTheme === 'dark') {
                    document.documentElement.setAttribute('data-theme', 'dark');
                    document.body.classList.add('dark-mode');
                }
                
                window.prefsLoaded = true;
            } catch (error) {
                console.error('❌ Errore nel caricamento script preferenze:', error);
            }
        }
    };

    // Calcola quante categorie sono attive
    const activeCount = Object.values(preferences).filter(Boolean).length;

    // Bottone fisso per riaprire (mostrato quando il banner è chiuso)
    if (!showBanner && !showModal) {
        return (
            <button 
                className="cookie-settings-btn"
                onClick={() => setShowBanner(true)}
                title="Impostazioni Cookie"
                aria-label="Apri impostazioni cookie"
                disabled={isSaving}
            >
                <i className="fas fa-cookie-bite"></i>
                {isSaving && (
                    <span className="cookie-saving-spinner"></span>
                )}
            </button>
        );
    }

    return (
        <>
            {showBanner && (
                <div className={`cookie-consent ${isHiding ? 'hiding' : ''}`}>
                    <div className="cookie-banner">
                        <div className="cookie-header">
                            <div className="cookie-icon">
                                <i className="fas fa-cookie-bite"></i>
                            </div>
                            <h5>Gestione Cookie</h5>
                        </div>

                        <div className="cookie-content">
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

                            <div className="cookie-buttons">
                                <button 
                                    className="btn btn-settings"
                                    onClick={handleOpenModal}
                                    disabled={isSaving}
                                >
                                    <i className="fas fa-cog"></i>
                                    {isSaving ? 'Salvataggio...' : 'Impostazioni'}
                                    {isSaving && <span className="spinner-border spinner-border-sm ms-2"></span>}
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
                                            <i className="fas fa-check-circle text-success me-1"></i>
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
                                                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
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
                            
                            {/* Informazioni aggiuntive */}
                            <div className="cookie-info mt-4 pt-3 border-top">
                                <small className="text-muted">
                                    <i className="fas fa-info-circle me-1"></i>
                                    Le tue preferenze verranno salvate per 1 anno. Puoi modificare le tue scelte in qualsiasi momento.
                                </small>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default CookieConsent;