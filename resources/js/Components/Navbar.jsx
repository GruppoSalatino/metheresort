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

const Navbar = () => {
    const [currentLocale, setCurrentLocale] = useState("it");
    const [translations, setTranslations] = useState({});
    const [scrolled, setScrolled] = useState(false);

    // --- Funzione per ottenere la lingua preferita dall'utente ---
    const getPreferredLocale = () => {
        try {
            // 1. Controlla se i cookie sono scaduti
            const savedConsent = localStorage.getItem(COOKIE_CONSENT_KEY);
            const cookieExpired = (() => {
            if (!savedConsent) return true; // Nessun cookie = scaduti
            try {
                const consent = JSON.parse(savedConsent);
                if (!consent.expiresAt) return true; // Nessuna scadenza = scaduti
                return Date.now() > consent.expiresAt;
            } catch {
                return true; // Errore parsing = scaduti
            }
            })();

            // Se i cookie sono scaduti, FORZA italiano
            if (cookieExpired) {
            console.log("Cookie scaduti, lingua forzata a italiano");
            return "it";
            }

            // 2. Controlla le preferenze utente
            const savedPrefs = localStorage.getItem(USER_PREFS_KEY);
            if (savedPrefs) {
            const prefs = JSON.parse(savedPrefs);
            if (prefs.language && localesData[prefs.language]) {
                return prefs.language;
            }
            }

            // 3. Fallback: lingua del browser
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
            // Leggi le preferenze esistenti
            const savedPrefs = localStorage.getItem(USER_PREFS_KEY);
            let prefs = savedPrefs ? JSON.parse(savedPrefs) : {};
            
            // Aggiorna la lingua
            prefs.language = locale;
            
            // Salva di nuovo
            localStorage.setItem(USER_PREFS_KEY, JSON.stringify(prefs));
            
            console.log(`Lingua ${locale} salvata nelle preferenze utente`);
        } catch (e) {
            console.error("Errore nel salvataggio della lingua:", e);
        }
    };

    // --- Funzione per caricare traduzioni ---
    const loadWelcomeTranslations = async (locale) => {
        try {
            const data = await import(`../../i18n/${locale}/welcome.json`);
            const translations = data.default || data;
            setTranslations(translations);

            // Emetti evento per aggiornare altri componenti
            window.dispatchEvent(
                new CustomEvent("languageChanged", {
                    detail: { locale, welcomeTranslations: translations },
                })
            );
        } catch (err) {
            console.error(`Errore caricamento welcome (${locale}):`, err);
            // Fallback a italiano se il file non esiste
            if (locale !== "it") {
                console.warn("Tentativo di caricare italiano come fallback");
                loadWelcomeTranslations("it");
            }
        }
    };

    // --- Inizializza la lingua al primo caricamento ---
    useEffect(() => {
        const preferredLocale = getPreferredLocale();
        console.log(`Lingua inizializzata a: ${preferredLocale}`);
        setCurrentLocale(preferredLocale);
        loadWelcomeTranslations(preferredLocale);
    }, []);

    // --- Ascolta eventi di cambio lingua da altri componenti ---
    useEffect(() => {
        const handleCookieConsentSaved = (event) => {
            if (event.detail && event.detail.preferences && event.detail.preferences.language) {
                const newLocale = event.detail.preferences.language;
                if (newLocale !== currentLocale && localesData[newLocale]) {
                    console.log(`Lingua cambiata via cookie: ${newLocale}`);
                    handleChangeLocale(newLocale);
                }
            }
        };

        const handleExternalLanguageChange = (event) => {
            if (event.detail && event.detail.locale) {
                const newLocale = event.detail.locale;
                if (newLocale !== currentLocale && localesData[newLocale]) {
                    console.log(`Lingua cambiata via evento esterno: ${newLocale}`);
                    handleChangeLocale(newLocale);
                }
            }
        };

        window.addEventListener("cookieConsentSaved", handleCookieConsentSaved);
        window.addEventListener("externalLanguageChange", handleExternalLanguageChange);

        return () => {
            window.removeEventListener("cookieConsentSaved", handleCookieConsentSaved);
            window.removeEventListener("externalLanguageChange", handleExternalLanguageChange);
        };
    }, [currentLocale]);

    // --- Gestione scroll ---
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // --- Gestione cambio lingua ---
    const handleChangeLocale = (locale) => {
        if (locale === currentLocale || !localesData[locale]) return;

        console.log(`Cambio lingua a: ${locale}`);
        setCurrentLocale(locale);
        saveLanguagePreference(locale);
        loadWelcomeTranslations(locale);

        // Emetti evento per aggiornare altri componenti
        window.dispatchEvent(
            new CustomEvent("userLanguageChanged", { 
                detail: { 
                    locale,
                    timestamp: Date.now()
                } 
            })
        );
    };

    // --- Gestione chiusura menu mobile durante navigazione Inertia ---
    useEffect(() => {
        const handleInertiaNavigate = () => {
            closeMobileMenu();
            closeAllDropdowns();
        };

        const closeAllDropdowns = () => {
            const dropdowns = document.querySelectorAll(".dropdown-menu.show");
            dropdowns.forEach((dropdown) => dropdown.classList.remove("show"));
        };

        window.addEventListener("inertia:navigate", handleInertiaNavigate);

        return () => {
            window.removeEventListener("inertia:navigate", handleInertiaNavigate);
        };
    }, []);

    // --- Funzione per chiudere il menu mobile ---
    const closeMobileMenu = () => {
        const mobileMenu = document.getElementById("mobileMenu");
        if (mobileMenu && mobileMenu.classList.contains("show")) {
            const bsOffcanvas = bootstrap.Offcanvas.getInstance(mobileMenu);
            if (bsOffcanvas) {
                bsOffcanvas.hide();
            }
        }
    };

    // --- Funzione per chiudere dropdown quando si clicca fuori ---
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (!event.target.matches('.dropdown-toggle')) {
                const dropdowns = document.querySelectorAll('.dropdown-menu.show');
                dropdowns.forEach(dropdown => {
                    dropdown.classList.remove('show');
                });
            }
        };

        document.addEventListener('click', handleClickOutside);
        return () => {
            document.removeEventListener('click', handleClickOutside);
        };
    }, []);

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

    return (
        <>
            <nav
                id="header"
                className={`navbar navbar-expand-lg navbar-dark header-transparent fixed-top ${
                    scrolled ? "header-scrolled" : ""
                }`}
            >
                <div className="container-fluid">
                    {/* Logo */}
                    <Link className="navbar-brand" href="/home">
                        <img
                            src="/images/logo-methe-resort.png"
                            alt="Methe Resort"
                            style={{ height: "40px" }}
                        />
                    </Link>

                    {/* Dropdown lingua desktop */}
                    <div className="nav-item dropdown d-none d-lg-block ms-2 language-dropdown">
                        <a
                            className="nav-link dropdown-toggle"
                            href="#"
                            role="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            <img
                                src={localesData[currentLocale].img}
                                alt={currentLocale}
                                style={{ width: "20px", height: "20px", marginRight: "5px" }}
                            />
                            {currentLocale.toUpperCase()}
                            {chevron}
                        </a>
                        <ul className="dropdown-menu dropdown-menu-end">
                            {Object.entries(localesData).map(([code, locale]) => (
                                <li key={code}>
                                    <button
                                        className={`dropdown-item d-flex align-items-center ${
                                            code === currentLocale ? "active" : ""
                                        }`}
                                        onClick={() => handleChangeLocale(code)}
                                    >
                                        <img
                                            src={locale.img}
                                            alt={locale.label}
                                            style={{ width: "20px", height: "20px", marginRight: "10px" }}
                                        />
                                        <span>{locale.label}</span>
                                        {code === currentLocale && (
                                            <span className="ms-auto">✓</span>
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
                        aria-label="Toggle navigation"
                    >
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
                    </button>

                    {/* Menu desktop */}
                    <div className="collapse navbar-collapse justify-content-end">
                        <ul className="navbar-nav mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link 
                                    className="nav-link" 
                                    href="/"
                                    onClick={closeMobileMenu}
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
                                <ul className="dropdown-menu dropdown-menu-end">
                                    <li>
                                        <Link
                                            href="/malvasia"
                                            className="dropdown-item"
                                            onClick={closeMobileMenu}
                                        >
                                            MALVASIA
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/minutolo"
                                            className="dropdown-item"
                                            onClick={closeMobileMenu}
                                        >
                                            MINUTOLO
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/verdeca"
                                            className="dropdown-item"
                                            onClick={closeMobileMenu}
                                        >
                                            VERDECA
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/negroamaro"
                                            className="dropdown-item"
                                            onClick={closeMobileMenu}
                                        >
                                            NEGROAMARO
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/primitivo"
                                            className="dropdown-item"
                                            onClick={closeMobileMenu}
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
                                <ul className="dropdown-menu dropdown-menu-end">
                                    <li>
                                        <Link
                                            href="/ristorante-bar"
                                            className="dropdown-item"
                                            onClick={closeMobileMenu}
                                        >
                                            {translations["RISTORANTE&BAR"] || "RISTORANTE&BAR"}
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/eventi"
                                            className="dropdown-item"
                                            onClick={closeMobileMenu}
                                        >
                                            {translations.EVENTI || "EVENTI"}
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/resort-spa"
                                            className="dropdown-item"
                                            onClick={closeMobileMenu}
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
                                    onClick={closeMobileMenu}
                                >
                                    {translations.CONTATTI || "CONTATTI"}
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link 
                                    className="nav-link" 
                                    href="/faq"
                                    onClick={closeMobileMenu}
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
            >
                <div className="offcanvas-header">
                    <h5 className="offcanvas-title">
                        <img
                            src="/images/logo-methe-resort.png"
                            alt="Methe Resort"
                            style={{ height: "30px" }}
                        />
                    </h5>
                    <button
                        type="button"
                        className="btn-close text-reset"
                        data-bs-dismiss="offcanvas"
                        aria-label="Close"
                    ></button>
                </div>
                <div className="offcanvas-body">
                    {/* Lingua mobile */}
                    <div className="nav-item dropdown mb-4">
                        <a
                            className="nav-link dropdown-toggle d-flex align-items-center"
                            href="#"
                            role="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            <img
                                src={localesData[currentLocale].img}
                                alt={currentLocale}
                                style={{
                                    width: "24px",
                                    height: "24px",
                                    marginRight: "10px",
                                }}
                            />
                            <span className="fw-bold">{currentLocale.toUpperCase()}</span>
                            {chevron}
                        </a>
                        <ul className="dropdown-menu">
                            {Object.entries(localesData).map(([code, locale]) => (
                                <li key={code}>
                                    <button
                                        className={`dropdown-item d-flex align-items-center ${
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
                                            style={{
                                                width: "20px",
                                                height: "20px",
                                                marginRight: "10px",
                                            }}
                                        />
                                        <span>{locale.label}</span>
                                        {code === currentLocale && (
                                            <span className="ms-auto">✓</span>
                                        )}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <hr className="my-3" />

                    {/* Menu mobile */}
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <Link 
                                className="nav-link py-2" 
                                href="/" 
                                onClick={closeMobileMenu}
                            >
                                <span className="fs-5">{translations.HOME || "HOME"}</span>
                            </Link>
                        </li>

                        <li className="nav-item dropdown">
                            <a
                                className="nav-link dropdown-toggle d-flex align-items-center py-2"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                            >
                                <span className="fs-5">{translations.LE_VILLETTE || "LE VILLETTE"}</span>
                                {chevron}
                            </a>
                            <ul className="dropdown-menu">
                                <li>
                                    <Link
                                        href="/malvasia"
                                        className="dropdown-item py-2"
                                        onClick={closeMobileMenu}
                                    >
                                        MALVASIA
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/minutolo"
                                        className="dropdown-item py-2"
                                        onClick={closeMobileMenu}
                                    >
                                        MINUTOLO
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/verdeca"
                                        className="dropdown-item py-2"
                                        onClick={closeMobileMenu}
                                    >
                                        VERDECA
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/negroamaro"
                                        className="dropdown-item py-2"
                                        onClick={closeMobileMenu}
                                    >
                                        NEGROAMARO
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/primitivo"
                                        className="dropdown-item py-2"
                                        onClick={closeMobileMenu}
                                    >
                                        PRIMITIVO
                                    </Link>
                                </li>
                            </ul>
                        </li>

                        <li className="nav-item dropdown">
                            <a
                                className="nav-link dropdown-toggle d-flex align-items-center py-2"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                            >
                                <span className="fs-5">{translations.SERVIZI || "SERVIZI"}</span>
                                {chevron}
                            </a>
                            <ul className="dropdown-menu">
                                <li>
                                    <Link
                                        href="/ristorante-bar"
                                        className="dropdown-item py-2"
                                        onClick={closeMobileMenu}
                                    >
                                        {translations["RISTORANTE&BAR"] || "RISTORANTE&BAR"}
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/eventi"
                                        className="dropdown-item py-2"
                                        onClick={closeMobileMenu}
                                    >
                                        {translations.EVENTI || "EVENTI"}
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/resort-spa"
                                        className="dropdown-item py-2"
                                        onClick={closeMobileMenu}
                                    >
                                        {translations["RESORT&SPA"] || "RESORT&SPA"}
                                    </Link>
                                </li>
                            </ul>
                        </li>

                        <li className="nav-item">
                            <Link 
                                className="nav-link py-2" 
                                href="/contatti"
                                onClick={closeMobileMenu}
                            >
                                <span className="fs-5">{translations.CONTATTI || "CONTATTI"}</span>
                            </Link>
                        </li>
                        
                        <li className="nav-item">
                            <Link 
                                className="nav-link py-2" 
                                href="/faq"
                                onClick={closeMobileMenu}
                            >
                                <span className="fs-5">{translations["F.A.Q."] || "F.A.Q."}</span>
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    );
};

export default Navbar;