import React, { useEffect, useState } from "react";
import { Link } from "@inertiajs/react";
import "./css/Navbar.css";

const localesData = {
    it: { img: "/images/flags/it.png", label: "IT" },
    en: { img: "/images/flags/en.jpg", label: "EN" },
    de: { img: "/images/flags/de.png", label: "DE" },
    fr: { img: "/images/flags/fr.png", label: "FR" },
};

const USER_PREFS_KEY = "user_prefs";
const COOKIE_CONSENT_KEY = "cookie_consent";

const Navbar = () => {
    const [currentLocale, setCurrentLocale] = useState("it");
    const [translations, setTranslations] = useState({});
    const [scrolled, setScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // --- Controlla se i cookie sono scaduti ---
    const areCookiesExpired = () => {
        const savedConsent = localStorage.getItem(COOKIE_CONSENT_KEY);
        if (!savedConsent) return true;
        
        try {
            const consent = JSON.parse(savedConsent);
            if (!consent.expiresAt) return true;
            return Date.now() > consent.expiresAt;
        } catch {
            return true;
        }
    };

    // --- Funzione per ottenere la lingua preferita dall'utente ---
    const getPreferredLocale = () => {
        try {
            // Se i cookie sono scaduti, ritorna italiano
            if (areCookiesExpired()) {
                // Forza il salvataggio della lingua italiana nelle preferenze
                const savedPrefs = localStorage.getItem(USER_PREFS_KEY);
                let prefs = savedPrefs ? JSON.parse(savedPrefs) : {};
                prefs.language = "it";
                localStorage.setItem(USER_PREFS_KEY, JSON.stringify(prefs));
                return "it";
            }

            // Altrimenti, controlla le preferenze utente
            const savedPrefs = localStorage.getItem(USER_PREFS_KEY);
            if (savedPrefs) {
                const prefs = JSON.parse(savedPrefs);
                if (prefs.language && localesData[prefs.language]) {
                    return prefs.language;
                }
            }

            // Fallback: lingua del browser
            const browserLang = navigator.language || navigator.userLanguage;
            const locale = browserLang.split("-")[0].toLowerCase();
            const supportedLocales = Object.keys(localesData);

            if (supportedLocales.includes(locale)) {
                return locale;
            }

            return "it";
        } catch (error) {
            console.error("Errore nel recupero della lingua:", error);
            return "it";
        }
    };

    // --- Funzione per salvare la preferenza della lingua ---
    const saveLanguagePreference = (locale) => {
        try {
            const savedPrefs = localStorage.getItem(USER_PREFS_KEY);
            let prefs = savedPrefs ? JSON.parse(savedPrefs) : {};
            prefs.language = locale;
            localStorage.setItem(USER_PREFS_KEY, JSON.stringify(prefs));
        } catch (error) {
            console.error("Errore nel salvataggio della lingua:", error);
        }
    };

    // --- Funzione per caricare traduzioni ---
    const loadWelcomeTranslations = async (locale) => {
        try {
            const data = await import(`../../i18n/${locale}/welcome.json`);
            const translations = data.default || data;
            setTranslations(translations);

            window.dispatchEvent(
                new CustomEvent("languageChanged", {
                    detail: { locale, welcomeTranslations: translations },
                })
            );
        } catch (error) {
            console.error(`Errore caricamento traduzioni (${locale}):`, error);
            
            if (locale !== "it") {
                loadWelcomeTranslations("it");
            }
        }
    };

    // --- Inizializza la lingua al primo caricamento ---
    useEffect(() => {
        const preferredLocale = getPreferredLocale();
        setCurrentLocale(preferredLocale);
        loadWelcomeTranslations(preferredLocale);
    }, []);

    // --- Ascolta eventi di cambio lingua ---
    useEffect(() => {
        const handleCookieConsentSaved = (event) => {
            if (event.detail?.preferences?.language) {
                const newLocale = event.detail.preferences.language;
                if (newLocale !== currentLocale && localesData[newLocale]) {
                    handleChangeLocale(newLocale);
                }
            }
        };

        const handleCookieExpired = () => {
            // Quando i cookie scadono, forza italiano
            handleChangeLocale("it");
        };

        window.addEventListener("cookieConsentSaved", handleCookieConsentSaved);
        window.addEventListener("cookieExpired", handleCookieExpired);

        return () => {
            window.removeEventListener("cookieConsentSaved", handleCookieConsentSaved);
            window.removeEventListener("cookieExpired", handleCookieExpired);
        };
    }, [currentLocale]);

    // --- Gestione scroll ---
    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 50;
            if (isScrolled !== scrolled) {
                setScrolled(isScrolled);
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [scrolled]);

    // --- Gestione cambio lingua ---
    const handleChangeLocale = async (locale) => {
        if (locale === currentLocale || !localesData[locale]) {
            return;
        }
        
        setCurrentLocale(locale);
        saveLanguagePreference(locale);
        await loadWelcomeTranslations(locale);
        closeAllDropdowns();

        window.dispatchEvent(
            new CustomEvent("userLanguageChanged", { 
                detail: { 
                    locale,
                    timestamp: Date.now(),
                } 
            })
        );
    };

    // --- Gestione chiusura menu durante navigazione ---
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

    // --- Monitora stato offcanvas ---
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
        const dropdowns = document.querySelectorAll('.dropdown-toggle');
        dropdowns.forEach(toggle => {
            if (toggle.getAttribute('aria-expanded') === 'true') {
                toggle.click();
            }
        });
    };

    // --- Gestione click su link ---
    const handleNavLinkClick = () => {
        if (window.innerWidth < 992) {
            closeMobileMenu();
        }
        closeAllDropdowns();
    };

    // --- Gestione tasto ESC ---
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

    // --- Icona chevron ---
    const chevron = (
        <span className="dropdown-chevron ms-3">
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
                            src="/images/loghi/logo-methe-resort.png"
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
                            <span>{currentLocale.toUpperCase()}</span>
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
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#ffffff" className="bi bi-check" viewBox="0 0 16 16">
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
                                    <li>
                                        <Link
                                            href="/matrimoni"
                                            className="dropdown-item"
                                            onClick={handleNavLinkClick}
                                        >
                                            {translations.MATRIMONI || "MATRIMONI"}
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/piscina"
                                            className="dropdown-item"
                                            onClick={handleNavLinkClick}
                                        >
                                            {translations.PISCINA || "PISCINA"}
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
                            src="/images/loghi/logo-methe-resort.png"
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
                    ><i className="bi bi-x" style={{fontSize: '30px'}}></i></button>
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
                            <span className="fw-bold">{currentLocale.toUpperCase()}</span>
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
                                        <span>{locale.label}</span>
                                        {code === currentLocale && (
                                            <span className="ms-auto text-primary">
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
                                <span className="fs-5 fw-medium">{translations.LE_VILLETTE || "LE VILLETTE"}</span>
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
                                <span className="fs-5 fw-medium">{translations.SERVIZI || "SERVIZI"}</span>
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
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/matrimoni"
                                        className="dropdown-item py-3 px-4 d-flex align-items-center"
                                        onClick={closeMobileMenu}
                                    >
                                        <span className="flex-grow-1">{translations.MATRIMONI || "MATRIMONI"}</span>
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/piscina"
                                        className="dropdown-item py-3 px-4 d-flex align-items-center"
                                        onClick={closeMobileMenu}
                                    >
                                        <span className="flex-grow-1">{translations.PISCINA || "PISCINA"}</span>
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
                                <span className="fs-5 fw-medium">{translations.CONTATTI || "CONTATTI"}</span>
                            </Link>
                        </li>
                        
                        <li className="nav-item">
                            <Link 
                                className="nav-link py-3 px-3 d-flex align-items-center" 
                                href="/faq"
                                onClick={closeMobileMenu}
                            >
                                <span className="fs-5 fw-medium">{translations["F.A.Q."] || "F.A.Q."}</span>
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    );
};

export default Navbar;