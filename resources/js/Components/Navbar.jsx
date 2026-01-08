import React, { useEffect, useState } from "react";
import { Link } from "@inertiajs/react";
import "./css/Navbar.css";

const localesData = {
    it: { img: "/images/flags/it.png", label: "Italiano" },
    en: { img: "/images/flags/en.jpg", label: "English" },
    de: { img: "/images/flags/de.png", label: "Deutsch" },
    fr: { img: "/images/flags/fr.png", label: "Français" },
};

const USER_PREFS_KEY = "user_prefs";
const COOKIE_CONSENT_KEY = "cookie_consent";

const Navbar = () => {
    const [currentLocale, setCurrentLocale] = useState("it");
    const [translations, setTranslations] = useState({});
    const [scrolled, setScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // --- Funzione per ottenere la lingua preferita dall'utente ---
    const getPreferredLocale = () => {
        try {
            // 1. Controlla le preferenze utente salvate nel localStorage
            const savedPrefs = localStorage.getItem(USER_PREFS_KEY);
            if (savedPrefs) {
                const prefs = JSON.parse(savedPrefs);
                if (prefs.language && localesData[prefs.language]) {
                    console.log(`📖 Lingua preferita trovata: ${prefs.language}`);
                    return prefs.language;
                }
            }

            // 2. Controlla se c'è una lingua nei cookie (opzionale)
            const savedConsent = localStorage.getItem(COOKIE_CONSENT_KEY);
            if (savedConsent) {
                const consent = JSON.parse(savedConsent);
                if (consent.preferences?.language && localesData[consent.preferences.language]) {
                    console.log(`🍪 Lingua dai cookie: ${consent.preferences.language}`);
                    return consent.preferences.language;
                }
            }

            // 3. Fallback: lingua del browser
            const browserLang = navigator.language || navigator.userLanguage;
            const locale = browserLang.split("-")[0].toLowerCase();
            const supportedLocales = Object.keys(localesData);

            if (supportedLocales.includes(locale)) {
                console.log(`🌐 Lingua browser rilevata: ${locale}`);
                return locale;
            }

            console.log(`⚠️  Lingua non supportata, fallback a: it`);
            return "it";
        } catch (error) {
            console.error("❌ Errore nel recupero della lingua:", error);
            return "it";
        }
    };

    // --- Funzione per salvare la preferenza della lingua ---
    const saveLanguagePreference = (locale) => {
        try {
            // Leggi le preferenze esistenti
            const savedPrefs = localStorage.getItem(USER_PREFS_KEY);
            let prefs = savedPrefs ? JSON.parse(savedPrefs) : {};
            
            // Aggiorna la lingua e timestamp
            prefs.language = locale;
            prefs.lastLanguageUpdate = Date.now();
            
            // Salva di nuovo
            localStorage.setItem(USER_PREFS_KEY, JSON.stringify(prefs));
            
            console.log(`💾 Lingua "${locale}" salvata nelle preferenze utente`);
            
            // Aggiorna eventuali cookie con la lingua
            updateCookieLanguage(locale);
            
            return true;
        } catch (error) {
            console.error("❌ Errore nel salvataggio della lingua:", error);
            return false;
        }
    };

    // --- Aggiorna la lingua nei cookie esistenti ---
    const updateCookieLanguage = (locale) => {
        try {
            const savedConsent = localStorage.getItem(COOKIE_CONSENT_KEY);
            if (savedConsent) {
                const consent = JSON.parse(savedConsent);
                if (!consent.preferences) consent.preferences = {};
                consent.preferences.language = locale;
                localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(consent));
                console.log(`🍪 Lingua aggiornata nei cookie: ${locale}`);
            }
        } catch (error) {
            console.error("Errore aggiornamento lingua cookie:", error);
        }
    };

    // --- Funzione per caricare traduzioni ---
    const loadWelcomeTranslations = async (locale) => {
        try {
            console.log(`📂 Caricamento traduzioni per: ${locale}`);
            const data = await import(`../../i18n/${locale}/welcome.json`);
            const translations = data.default || data;
            setTranslations(translations);

            // Emetti evento per aggiornare altri componenti
            window.dispatchEvent(
                new CustomEvent("languageChanged", {
                    detail: { 
                        locale, 
                        welcomeTranslations: translations,
                        timestamp: Date.now()
                    },
                })
            );
            
            // Aggiorna il titolo della pagina
            updatePageTitle(translations);
            
            return translations;
        } catch (error) {
            console.error(`❌ Errore caricamento welcome (${locale}):`, error);
            
            // Fallback a italiano se il file non esiste
            if (locale !== "it") {
                console.warn("🔄 Tentativo di caricare italiano come fallback");
                return loadWelcomeTranslations("it");
            }
            
            return {};
        }
    };

    // --- Aggiorna il titolo della pagina con le traduzioni ---
    const updatePageTitle = (translations) => {
        if (translations.PAGE_TITLE) {
            document.title = translations.PAGE_TITLE;
        }
    };

    // --- Inizializza la lingua al primo caricamento ---
    useEffect(() => {
        const initializeLanguage = async () => {
            const preferredLocale = getPreferredLocale();
            console.log(`🚀 Navbar inizializzata con lingua: ${preferredLocale}`);
            setCurrentLocale(preferredLocale);
            await loadWelcomeTranslations(preferredLocale);
        };

        initializeLanguage();
    }, []);

    // --- Ascolta eventi di cambio lingua da altri componenti ---
    useEffect(() => {
        const handleCookieConsentSaved = (event) => {
            if (event.detail?.preferences?.language) {
                const newLocale = event.detail.preferences.language;
                if (newLocale !== currentLocale && localesData[newLocale]) {
                    console.log(`🍪 Lingua cambiata via cookie: ${newLocale}`);
                    handleChangeLocale(newLocale);
                }
            }
        };

        const handleExternalLanguageChange = (event) => {
            if (event.detail?.locale) {
                const newLocale = event.detail.locale;
                if (newLocale !== currentLocale && localesData[newLocale]) {
                    console.log(`📡 Lingua cambiata via evento esterno: ${newLocale}`);
                    handleChangeLocale(newLocale);
                }
            }
        };

        const handleCookieExpired = () => {
            console.log("⚠️  Cookie scaduti - mantengo lingua salvata");
            // La lingua rimane salvata in user_prefs, non viene resettata
        };

        window.addEventListener("cookieConsentSaved", handleCookieConsentSaved);
        window.addEventListener("externalLanguageChange", handleExternalLanguageChange);
        window.addEventListener("cookieExpired", handleCookieExpired);

        return () => {
            window.removeEventListener("cookieConsentSaved", handleCookieConsentSaved);
            window.removeEventListener("externalLanguageChange", handleExternalLanguageChange);
            window.removeEventListener("cookieExpired", handleCookieExpired);
        };
    }, [currentLocale]);

    // --- Gestione scroll per effetto trasparenza ---
    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 50;
            if (isScrolled !== scrolled) {
                setScrolled(isScrolled);
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        
        // Controlla immediatamente
        handleScroll();
        
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [scrolled]);

    // --- Gestione cambio lingua ---
    const handleChangeLocale = async (locale) => {
        if (locale === currentLocale || !localesData[locale]) {
            console.log(`⚠️  Lingua "${locale}" già selezionata o non supportata`);
            return;
        }

        console.log(`🔄 Cambio lingua a: ${locale}`);
        
        // 1. Aggiorna stato React
        setCurrentLocale(locale);
        
        // 2. Salva nelle preferenze
        saveLanguagePreference(locale);
        
        // 3. Carica traduzioni
        await loadWelcomeTranslations(locale);
        
        // 4. Chiudi dropdown se aperti
        closeAllDropdowns();
        
        // 5. Emetti evento per aggiornare altri componenti
        window.dispatchEvent(
            new CustomEvent("userLanguageChanged", { 
                detail: { 
                    locale,
                    timestamp: Date.now(),
                    source: "navbar"
                } 
            })
        );
        
        // 6. Forza re-render di componenti che potrebbero non ascoltare gli eventi
        window.dispatchEvent(new Event('resize'));
    };

    // --- Gestione chiusura menu mobile durante navigazione Inertia ---
    useEffect(() => {
        const handleInertiaNavigate = () => {
            closeMobileMenu();
            closeAllDropdowns();
        };

        window.addEventListener("inertia:navigate", handleInertiaNavigate);

        return () => {
            window.removeEventListener("inertia:navigate", handleInertiaNavigate);
        };
    }, []);

    // --- Monitora stato offcanvas Bootstrap ---
    useEffect(() => {
        const mobileMenu = document.getElementById("mobileMenu");
        if (mobileMenu) {
            const handleShow = () => setIsMobileMenuOpen(true);
            const handleHide = () => setIsMobileMenuOpen(false);
            
            mobileMenu.addEventListener("show.bs.offcanvas", handleShow);
            mobileMenu.addEventListener("hide.bs.offcanvas", handleHide);
            
            return () => {
                mobileMenu.removeEventListener("show.bs.offcanvas", handleShow);
                mobileMenu.removeEventListener("hide.bs.offcanvas", handleHide);
            };
        }
    }, []);

    // --- Funzione per chiudere il menu mobile ---
    const closeMobileMenu = () => {
        const mobileMenu = document.getElementById("mobileMenu");
        if (mobileMenu) {
            const bsOffcanvas = bootstrap.Offcanvas.getInstance(mobileMenu);
            if (bsOffcanvas) {
                bsOffcanvas.hide();
            }
            setIsMobileMenuOpen(false);
        }
    };

    // --- Funzione per chiudere tutti i dropdown ---
    const closeAllDropdowns = () => {
        // Chiudi dropdown Bootstrap
        const dropdowns = document.querySelectorAll('.dropdown-toggle');
        dropdowns.forEach(toggle => {
            if (toggle.getAttribute('aria-expanded') === 'true') {
                toggle.click();
            }
        });
        
        // Rimuovi classi show dai dropdown-menu
        const dropdownMenus = document.querySelectorAll('.dropdown-menu.show');
        dropdownMenus.forEach(menu => {
            menu.classList.remove('show');
        });
    };

    // --- Gestione click su link per chiudere menu su mobile ---
    const handleNavLinkClick = () => {
        if (window.innerWidth < 992) { // Breakpoint LG di Bootstrap
            closeMobileMenu();
        }
        closeAllDropdowns();
    };

    // --- Gestione tasto ESC per chiudere menu ---
    useEffect(() => {
        const handleEscKey = (event) => {
            if (event.key === 'Escape') {
                closeMobileMenu();
                closeAllDropdowns();
            }
        };

        document.addEventListener('keydown', handleEscKey);
        return () => document.removeEventListener('keydown', handleEscKey);
    }, []);

    // --- Icona chevron per dropdown ---
    const chevron = (
        <span className="dropdown-chevron ms-1">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                fill="currentColor"
                className="bi bi-chevron-down"
                viewBox="0 0 16 16"
            >
                <path
                    fillRule="evenodd"
                    d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"
                />
            </svg>
        </span>
    );

    // --- Render ---
    return (
        <>
            <nav
                id="header"
                className={`navbar navbar-expand-lg navbar-dark header-transparent fixed-top ${
                    scrolled ? "header-scrolled" : ""
                }`}
                aria-label="Navigazione principale"
            >
                <div className="container-fluid">
                    {/* Logo */}
                    <Link 
                        className="navbar-brand" 
                        href="/"
                        onClick={handleNavLinkClick}
                        aria-label="Methe Resort - Home"
                    >
                        <img
                            src="/images/logo-methe-resort.png"
                            alt="Methe Resort"
                            style={{ height: "40px" }}
                            loading="eager"
                        />
                    </Link>

                    {/* Dropdown lingua desktop */}
                    <div className="nav-item dropdown d-none d-lg-block ms-2 language-dropdown">
                        <a
                            className="nav-link dropdown-toggle d-flex align-items-center"
                            href="#"
                            role="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                            aria-label={`Lingua corrente: ${localesData[currentLocale].label}`}
                        >
                            <img
                                src={localesData[currentLocale].img}
                                alt={currentLocale}
                                width="20"
                                height="20"
                                style={{ marginRight: "5px" }}
                                loading="lazy"
                            />
                            <span className="d-none d-sm-inline">{currentLocale.toUpperCase()}</span>
                            {chevron}
                        </a>
                        <ul className="dropdown-menu dropdown-menu-end shadow">
                            {Object.entries(localesData).map(([code, locale]) => (
                                <li key={code}>
                                    <button
                                        className={`dropdown-item d-flex align-items-center ${
                                            code === currentLocale ? "active" : ""
                                        }`}
                                        onClick={() => handleChangeLocale(code)}
                                        aria-label={`Cambia lingua in ${locale.label}`}
                                        aria-pressed={code === currentLocale}
                                    >
                                        <img
                                            src={locale.img}
                                            alt={locale.label}
                                            width="20"
                                            height="20"
                                            style={{ marginRight: "10px" }}
                                            loading="lazy"
                                        />
                                        <span>{locale.label}</span>
                                        {code === currentLocale && (
                                            <span className="ms-auto text-primary">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-check" viewBox="0 0 16 16">
                                                    <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425z"/>
                                                </svg>
                                            </span>
                                        )}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Hamburger mobile */}
                    <button
                        className="navbar-toggler border-0"
                        type="button"
                        data-bs-toggle="offcanvas"
                        data-bs-target="#mobileMenu"
                        aria-controls="mobileMenu"
                        aria-label={isMobileMenuOpen ? "Chiudi menu" : "Apri menu"}
                        aria-expanded={isMobileMenuOpen}
                    >
                        {isMobileMenuOpen ? (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="27"
                                height="27"
                                fill="currentColor"
                                className="bi bi-x"
                                viewBox="0 0 16 16"
                            >
                                <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708"/>
                            </svg>
                        ) : (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="27"
                                height="27"
                                fill="currentColor"
                                className="bi bi-list"
                                viewBox="0 0 16 16"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"
                                />
                            </svg>
                        )}
                    </button>

                    {/* Menu desktop */}
                    <div className="collapse navbar-collapse justify-content-end">
                        <ul className="navbar-nav mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link 
                                    className="nav-link" 
                                    href="/"
                                    onClick={handleNavLinkClick}
                                    aria-current="page"
                                >
                                    {translations.HOME || "HOME"}
                                </Link>
                            </li>
                            
                            {/* Dropdown Villette */}
                            <li className="nav-item dropdown">
                                <a
                                    className="nav-link dropdown-toggle d-flex align-items-center"
                                    href="#"
                                    role="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    {translations.LE_VILLETTE || "LE VILLETTE"}
                                    {chevron}
                                </a>
                                <ul className="dropdown-menu dropdown-menu-end shadow">
                                    <li>
                                        <Link
                                            href="/malvasia"
                                            className="dropdown-item"
                                            onClick={handleNavLinkClick}
                                        >
                                            MALVASIA
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/minutolo"
                                            className="dropdown-item"
                                            onClick={handleNavLinkClick}
                                        >
                                            MINUTOLO
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/verdeca"
                                            className="dropdown-item"
                                            onClick={handleNavLinkClick}
                                        >
                                            VERDECA
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/negroamaro"
                                            className="dropdown-item"
                                            onClick={handleNavLinkClick}
                                        >
                                            NEGROAMARO
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/primitivo"
                                            className="dropdown-item"
                                            onClick={handleNavLinkClick}
                                        >
                                            PRIMITIVO
                                        </Link>
                                    </li>
                                </ul>
                            </li>
                            
                            {/* Dropdown Servizi */}
                            <li className="nav-item dropdown">
                                <a
                                    className="nav-link dropdown-toggle d-flex align-items-center"
                                    href="#"
                                    role="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    {translations.SERVIZI || "SERVIZI"}
                                    {chevron}
                                </a>
                                <ul className="dropdown-menu dropdown-menu-end shadow">
                                    <li>
                                        <Link
                                            href="/ristorante-bar"
                                            className="dropdown-item"
                                            onClick={handleNavLinkClick}
                                        >
                                            {translations["RISTORANTE&BAR"] || "RISTORANTE&BAR"}
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/eventi"
                                            className="dropdown-item"
                                            onClick={handleNavLinkClick}
                                        >
                                            {translations.EVENTI || "EVENTI"}
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/resort-spa"
                                            className="dropdown-item"
                                            onClick={handleNavLinkClick}
                                        >
                                            {translations["RESORT&SPA"] || "RESORT&SPA"}
                                        </Link>
                                    </li>
                                </ul>
                            </li>
                            
                            <li className="nav-item">
                                <Link 
                                    className="nav-link" 
                                    href="/contatti"
                                    onClick={handleNavLinkClick}
                                >
                                    {translations.CONTATTI || "CONTATTI"}
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link 
                                    className="nav-link" 
                                    href="/faq"
                                    onClick={handleNavLinkClick}
                                >
                                    {translations["F.A.Q."] || "F.A.Q."}
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            {/* Offcanvas mobile */}
            <div
                className="offcanvas offcanvas-end"
                tabIndex="-1"
                id="mobileMenu"
                aria-labelledby="mobileMenuLabel"
            >
                <div className="offcanvas-header border-bottom">
                    <h5 className="offcanvas-title" id="mobileMenuLabel">
                        <img
                            src="/images/logo-methe-resort.png"
                            alt="Methe Resort"
                            style={{ height: "30px" }}
                            loading="eager"
                        />
                    </h5>
                    <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="offcanvas"
                        aria-label="Chiudi menu"
                    ></button>
                </div>
                <div className="offcanvas-body pt-0">
                    {/* Lingua mobile */}
                    <div className="nav-item dropdown mb-4">
                        <a
                            className="nav-link dropdown-toggle d-flex align-items-center py-3 px-3 rounded"
                            href="#"
                            role="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                            style={{ backgroundColor: 'rgba(0,0,0,0.05)' }}
                        >
                            <img
                                src={localesData[currentLocale].img}
                                alt={currentLocale}
                                width="24"
                                height="24"
                                style={{ marginRight: "12px" }}
                                loading="lazy"
                            />
                            <div className="d-flex flex-column">
                                <span className="fw-bold">{currentLocale.toUpperCase()}</span>
                                <small className="text-muted">{localesData[currentLocale].label}</small>
                            </div>
                            {chevron}
                        </a>
                        <ul className="dropdown-menu w-100 shadow">
                            {Object.entries(localesData).map(([code, locale]) => (
                                <li key={code}>
                                    <button
                                        className={`dropdown-item d-flex align-items-center py-3 ${
                                            code === currentLocale ? "active" : ""
                                        }`}
                                        onClick={() => {
                                            handleChangeLocale(code);
                                            closeMobileMenu();
                                        }}
                                    >
                                        <img
                                            src={locale.img}
                                            alt={locale.label}
                                            width="24"
                                            height="24"
                                            style={{ marginRight: "12px" }}
                                            loading="lazy"
                                        />
                                        <div className="d-flex flex-column flex-grow-1">
                                            <span className="fw-medium">{locale.label}</span>
                                            <small className="text-muted">{code.toUpperCase()}</small>
                                        </div>
                                        {code === currentLocale && (
                                            <span className="ms-2 text-primary">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-check-lg" viewBox="0 0 16 16">
                                                    <path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425z"/>
                                                </svg>
                                            </span>
                                        )}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <hr className="my-2" />

                    {/* Menu mobile */}
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <Link 
                                className="nav-link py-3 px-3 d-flex align-items-center"
                                href="/" 
                                onClick={closeMobileMenu}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-house-door me-3" viewBox="0 0 16 16">
                                    <path d="M8.354 1.146a.5.5 0 0 0-.708 0l-6 6A.5.5 0 0 0 1.5 7.5v7a.5.5 0 0 0 .5.5h4.5a.5.5 0 0 0 .5-.5v-4h2v4a.5.5 0 0 0 .5.5H14a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.146-.354L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293zM2.5 14V7.707l5.5-5.5 5.5 5.5V14H10v-4a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5v4z"/>
                                </svg>
                                <span className="fs-5 fw-medium">{translations.HOME || "HOME"}</span>
                            </Link>
                        </li>

                        <li className="nav-item dropdown">
                            <a
                                className="nav-link dropdown-toggle d-flex align-items-center py-3 px-3"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-building me-3" viewBox="0 0 16 16">
                                    <path d="M4 2.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5zm3 0a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5zm3.5-.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zM4 5.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5zM7.5 5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm2.5.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5zM4.5 8a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm2.5.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5zm3.5-.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5z"/>
                                    <path d="M2 1a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1zm11 0H3v14h3v-2.5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 .5.5V15h3z"/>
                                </svg>
                                <div className="d-flex flex-column">
                                    <span className="fs-5 fw-medium">{translations.LE_VILLETTE || "LE VILLETTE"}</span>
                                    <small className="text-muted">Le nostre villette</small>
                                </div>
                                {chevron}
                            </a>
                            <ul className="dropdown-menu shadow">
                                <li>
                                    <Link
                                        href="/malvasia"
                                        className="dropdown-item py-3 px-4 d-flex align-items-center"
                                        onClick={closeMobileMenu}
                                    >
                                        <span className="flex-grow-1">MALVASIA</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-chevron-right" viewBox="0 0 16 16">
                                            <path fillRule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"/>
                                        </svg>
                                    </Link>
                                </li>
                                <li><hr className="dropdown-divider my-1" /></li>
                                <li>
                                    <Link
                                        href="/minutolo"
                                        className="dropdown-item py-3 px-4 d-flex align-items-center"
                                        onClick={closeMobileMenu}
                                    >
                                        <span className="flex-grow-1">MINUTOLO</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-chevron-right" viewBox="0 0 16 16">
                                            <path fillRule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"/>
                                        </svg>
                                    </Link>
                                </li>
                                <li><hr className="dropdown-divider my-1" /></li>
                                <li>
                                    <Link
                                        href="/verdeca"
                                        className="dropdown-item py-3 px-4 d-flex align-items-center"
                                        onClick={closeMobileMenu}
                                    >
                                        <span className="flex-grow-1">VERDECA</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-chevron-right" viewBox="0 0 16 16">
                                            <path fillRule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"/>
                                        </svg>
                                    </Link>
                                </li>
                                <li><hr className="dropdown-divider my-1" /></li>
                                <li>
                                    <Link
                                        href="/negroamaro"
                                        className="dropdown-item py-3 px-4 d-flex align-items-center"
                                        onClick={closeMobileMenu}
                                    >
                                        <span className="flex-grow-1">NEGROAMARO</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-chevron-right" viewBox="0 0 16 16">
                                            <path fillRule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"/>
                                        </svg>
                                    </Link>
                                </li>
                                <li><hr className="dropdown-divider my-1" /></li>
                                <li>
                                    <Link
                                        href="/primitivo"
                                        className="dropdown-item py-3 px-4 d-flex align-items-center"
                                        onClick={closeMobileMenu}
                                    >
                                        <span className="flex-grow-1">PRIMITIVO</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-chevron-right" viewBox="0 0 16 16">
                                            <path fillRule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"/>
                                        </svg>
                                    </Link>
                                </li>
                            </ul>
                        </li>

                        <li className="nav-item dropdown">
                            <a
                                className="nav-link dropdown-toggle d-flex align-items-center py-3 px-3"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-star me-3" viewBox="0 0 16 16">
                                    <path d="M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.56.56 0 0 0-.163-.505L1.71 6.745l4.052-.576a.53.53 0 0 0 .393-.288L8 2.223l1.847 3.658a.53.53 0 0 0 .393.288l4.052.575-2.906 2.77a.56.56 0 0 0-.163.506l.694 3.957-3.686-1.894a.5.5 0 0 0-.461 0z"/>
                                </svg>
                                <div className="d-flex flex-column">
                                    <span className="fs-5 fw-medium">{translations.SERVIZI || "SERVIZI"}</span>
                                    <small className="text-muted">I nostri servizi</small>
                                </div>
                                {chevron}
                            </a>
                            <ul className="dropdown-menu shadow">
                                <li>
                                    <Link
                                        href="/ristorante-bar"
                                        className="dropdown-item py-3 px-4 d-flex align-items-center"
                                        onClick={closeMobileMenu}
                                    >
                                        <span className="flex-grow-1">{translations["RISTORANTE&BAR"] || "RISTORANTE&BAR"}</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-chevron-right" viewBox="0 0 16 16">
                                            <path fillRule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"/>
                                        </svg>
                                    </Link>
                                </li>
                                <li><hr className="dropdown-divider my-1" /></li>
                                <li>
                                    <Link
                                        href="/eventi"
                                        className="dropdown-item py-3 px-4 d-flex align-items-center"
                                        onClick={closeMobileMenu}
                                    >
                                        <span className="flex-grow-1">{translations.EVENTI || "EVENTI"}</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-chevron-right" viewBox="0 0 16 16">
                                            <path fillRule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"/>
                                        </svg>
                                    </Link>
                                </li>
                                <li><hr className="dropdown-divider my-1" /></li>
                                <li>
                                    <Link
                                        href="/resort-spa"
                                        className="dropdown-item py-3 px-4 d-flex align-items-center"
                                        onClick={closeMobileMenu}
                                    >
                                        <span className="flex-grow-1">{translations["RESORT&SPA"] || "RESORT&SPA"}</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-chevron-right" viewBox="0 0 16 16">
                                            <path fillRule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"/>
                                        </svg>
                                    </Link>
                                </li>
                            </ul>
                        </li>

                        <li className="nav-item">
                            <Link 
                                className="nav-link py-3 px-3 d-flex align-items-center" 
                                href="/contatti"
                                onClick={closeMobileMenu}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-telephone me-3" viewBox="0 0 16 16">
                                    <path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.6 17.6 0 0 0 4.168 6.608 17.6 17.6 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.68.68 0 0 0-.58-.122l-2.19.547a1.75 1.75 0 0 1-1.657-.459L5.482 8.062a1.75 1.75 0 0 1-.46-1.657l.548-2.19a.68.68 0 0 0-.122-.58zM1.884.511a1.745 1.745 0 0 1 2.612.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"/>
                                </svg>
                                <span className="fs-5 fw-medium">{translations.CONTATTI || "CONTATTI"}</span>
                            </Link>
                        </li>
                        
                        <li className="nav-item">
                            <Link 
                                className="nav-link py-3 px-3 d-flex align-items-center" 
                                href="/faq"
                                onClick={closeMobileMenu}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-question-circle me-3" viewBox="0 0 16 16">
                                    <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/>
                                    <path d="M5.255 5.786a.237.237 0 0 0 .241.247h.825c.138 0 .248-.113.266-.25.09-.656.54-1.134 1.342-1.134.686 0 1.314.343 1.314 1.168 0 .635-.374.927-.965 1.371-.673.489-1.206 1.06-1.168 1.987l.003.217a.25.25 0 0 0 .25.246h.811a.25.25 0 0 0 .25-.25v-.105c0-.718.273-.927 1.01-1.486.609-.463 1.244-.977 1.244-2.056 0-1.511-1.276-2.241-2.673-2.241-1.267 0-2.655.59-2.75 2.286m1.557 5.763c0 .533.425.927 1.01.927.609 0 1.028-.394 1.028-.927 0-.552-.42-.94-1.029-.94-.584 0-1.009.388-1.009.94"/>
                                </svg>
                                <span className="fs-5 fw-medium">{translations["F.A.Q."] || "F.A.Q."}</span>
                            </Link>
                        </li>
                    </ul>

                    {/* Footer offcanvas */}
                    <div className="mt-auto pt-4 border-top">
                        <div className="text-center small text-muted">
                            <p className="mb-1">© {new Date().getFullYear()} Methe Resort</p>
                            <p className="mb-0">P.IVA 12345678901</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;