import React, { useEffect, useState } from "react";
import { Link } from "@inertiajs/react";
import "./css/Navbar.css";

const localesData = {
    it: { emoji: "🇮🇹", label: "IT" },
    en: { emoji: "🇬🇧", label: "EN" },
    de: { emoji: "🇩🇪", label: "DE" },
    fr: { emoji: "🇫🇷", label: "FR" },
};

const Navbar = () => {
    const [currentLocale, setCurrentLocale] = useState("it"); // default provvisorio
    const [translations, setTranslations] = useState({});
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [villetteOpen, setVilletteOpen] = useState(false);
    const [serviziOpen, setServiziOpen] = useState(false);
    const [langOpen, setLangOpen] = useState(false);

    // --- Funzione per caricare traduzioni ---
    const loadWelcomeTranslations = async (locale) => {
        try {
            const data = await import(`../../i18n/${locale}/welcome.json`);
            const translations = data.default || data;
            setTranslations(translations);

            // Eventi custom per aggiornare altri componenti (es. Modal)
            window.dispatchEvent(
                new CustomEvent("languageChanged", {
                    detail: { locale, welcomeTranslations: translations },
                })
            );
        } catch (err) {
            console.error(`Errore caricamento welcome (${locale}):`, err);
        }
    };

    // --- Rileva lingua browser al primo caricamento ---
    useEffect(() => {
        const browserLang = navigator.language || navigator.userLanguage; // es: "fr-FR"
        const locale = browserLang.split("-")[0]; // prende "fr"
        const supportedLocales = Object.keys(localesData);

        setCurrentLocale(supportedLocales.includes(locale) ? locale : "it");
    }, []);

    // --- Carica traduzioni ogni volta che cambia la lingua ---
    useEffect(() => {
        loadWelcomeTranslations(currentLocale);
    }, [currentLocale]);

    // --- Gestione scroll ---
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleChangeLocale = (locale) => setCurrentLocale(locale);

    /* -------------------- FIX iOS / BACK BUTTON -------------------- */
    useEffect(() => {
        const reset = () => {
            setMobileOpen(false);
            setVilletteOpen(false);
            setServiziOpen(false);
            setLangOpen(false);
            document.body.style.overflow = "";
        };

        reset();
        window.addEventListener("pageshow", reset);
        return () => window.removeEventListener("pageshow", reset);
    }, []);

    // --- Blocca scroll quando menu mobile aperto ---
    useEffect(() => {
        document.body.style.overflow = mobileOpen ? "hidden" : "";
    }, [mobileOpen]);

    const go = () => {
        setMobileOpen(false);
        setVilletteOpen(false);
        setServiziOpen(false);
        setLangOpen(false);
    };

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
                className={`navbar navbar-expand-lg navbar-dark fixed-top ${
                    scrolled ? "header-scrolled" : ""
                }`}
            >
                <div className="container-fluid">
                    {/* LOGO */}
                    <Link
                        className="navbar-brand"
                        href="/"
                        preserveState={false}
                    >
                        <img
                            src="/images/logo-methe-resort.png"
                            alt="Methe Resort"
                            style={{ height: "40px" }}
                        />
                    </Link>

                    {/* LINGUA DESKTOP */}
                    <div className="nav-item dropdown d-none d-lg-block ms-3 position-relative">
                        <button
                            className="nav-link btn btn-link text-white"
                            onClick={() => setLangOpen(!langOpen)}
                            type="button"
                        >
                            {localesData[currentLocale].emoji}{" "}
                            {currentLocale.toUpperCase()} {chevron}
                        </button>

                        {langOpen && (
                            <div className="dropdown-menu show dropdown-menu-end">
                                {Object.entries(localesData).map(
                                    ([code, locale]) => (
                                        <button
                                            key={code}
                                            className={`dropdown-item ${
                                                code === currentLocale
                                                    ? "active"
                                                    : ""
                                            }`}
                                            onClick={() => {
                                                handleChangeLocale(code);
                                                setLangOpen(false);
                                            }}
                                        >
                                            {locale.emoji} {locale.label}
                                        </button>
                                    )
                                )}
                            </div>
                        )}
                    </div>

                    {/* HAMBURGER */}
                    <button
                        className="navbar-toggler border-0"
                        type="button"
                        onClick={() => setMobileOpen(true)}
                    >
                        <svg
                            width="27"
                            height="27"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                        >
                            <path
                                fillRule="evenodd"
                                d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"
                            />
                        </svg>
                    </button>

                    {/* MENU DESKTOP */}
                    <div className="collapse navbar-collapse d-none d-lg-flex justify-content-end">
                        <ul className="navbar-nav align-items-center gap-3">
                            <li className="nav-item">
                                <Link className="nav-link" href="/">
                                    {translations.HOME || "HOME"}
                                </Link>
                            </li>

                            {/* VILLETTE */}
                            <li className="nav-item dropdown position-relative">
                                <button
                                    className="nav-link btn btn-link text-white"
                                    onClick={() =>
                                        setVilletteOpen(!villetteOpen)
                                    }
                                >
                                    {translations.LE_VILLETTE || "LE VILLETTE"}{" "}
                                    {chevron}
                                </button>

                                {villetteOpen && (
                                    <div className="dropdown-menu show dropdown-menu-end">
                                        {[
                                            "malvasia",
                                            "minutolo",
                                            "verdeca",
                                            "negroamaro",
                                            "primitivo",
                                        ].map((v) => (
                                            <Link
                                                key={v}
                                                href={`/${v}`}
                                                className="dropdown-item"
                                                onClick={() =>
                                                    setVilletteOpen(false)
                                                }
                                            >
                                                {v.toUpperCase()}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </li>

                            {/* SERVIZI */}
                            <li className="nav-item dropdown position-relative">
                                <button
                                    className="nav-link btn btn-link text-white"
                                    onClick={() => setServiziOpen(!serviziOpen)}
                                >
                                    {translations.SERVIZI || "SERVIZI"}{" "}
                                    {chevron}
                                </button>

                                {serviziOpen && (
                                    <div className="dropdown-menu show dropdown-menu-end">
                                        <Link
                                            href="/ristorante"
                                            className="dropdown-item"
                                        >
                                            {translations.RISTORANTE ||
                                                "RISTORANTE"}
                                        </Link>
                                        <Link
                                            href="/eventi"
                                            className="dropdown-item"
                                        >
                                            {translations.EVENTI || "EVENTI"}
                                        </Link>
                                        <Link
                                            href="/resort-spa"
                                            className="dropdown-item"
                                        >
                                            {translations["RESORT&SPA"] ||
                                                "RESORT & SPA"}
                                        </Link>
                                    </div>
                                )}
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" href="/contatti">
                                    {translations.CONTATTI || "CONTATTI"}
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" href="/faq">
                                    {translations["F.A.Q."] || "F.A.Q."}
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            {/* MOBILE MENU */}
            {mobileOpen && (
                <div className="mobile-menu-overlay">
                    <div className="mobile-menu">
                        <button
                            className="close-btn"
                            onClick={() => setMobileOpen(false)}
                        >
                            ✕
                        </button>

                        <Link href="/" onClick={() => setMobileOpen(false)}>
                            HOME
                        </Link>
                        <Link
                            href="/malvasia"
                            onClick={() => setMobileOpen(false)}
                        >
                            MALVASIA
                        </Link>
                        <Link
                            href="/minutolo"
                            onClick={() => setMobileOpen(false)}
                        >
                            MINUTOLO
                        </Link>
                        <Link
                            href="/verdeca"
                            onClick={() => setMobileOpen(false)}
                        >
                            VERDECA
                        </Link>
                        <Link
                            href="/negroamaro"
                            onClick={() => setMobileOpen(false)}
                        >
                            NEGROAMARO
                        </Link>
                        <Link
                            href="/primitivo"
                            onClick={() => setMobileOpen(false)}
                        >
                            PRIMITIVO
                        </Link>
                        <Link
                            href="/ristorante"
                            onClick={() => setMobileOpen(false)}
                        >
                            RISTORANTE
                        </Link>
                        <Link
                            href="/eventi"
                            onClick={() => setMobileOpen(false)}
                        >
                            EVENTI
                        </Link>
                        <Link
                            href="/resort-spa"
                            onClick={() => setMobileOpen(false)}
                        >
                            RESORT & SPA
                        </Link>
                        <Link
                            href="/contatti"
                            onClick={() => setMobileOpen(false)}
                        >
                            CONTATTI
                        </Link>
                        <Link href="/faq" onClick={() => setMobileOpen(false)}>
                            FAQ
                        </Link>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;
