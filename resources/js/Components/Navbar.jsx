import React, { useEffect, useState } from "react";
import "./css/Navbar.css";

const localesData = {
    it: { emoji: "🇮🇹", label: "IT" },
    en: { emoji: "🇬🇧", label: "EN" },
    de: { emoji: "🇩🇪", label: "DE" },
    fr: { emoji: "🇫🇷", label: "FR" },
};

const Navbar = () => {
    const [currentLocale, setCurrentLocale] = useState("it");
    const [translations, setTranslations] = useState({});
    const [scrolled, setScrolled] = useState(false);

    const loadWelcomeTranslations = async (locale) => {
        try {
            const data = await import(`../../i18n/${locale}/welcome.json`);
            const translations = data.default || data;

            setTranslations(translations);

            // Evento immediato (forse perso)
            window.dispatchEvent(
                new CustomEvent("languageChanged", {
                    detail: {
                        locale,
                        welcomeTranslations: translations,
                    },
                })
            );

            // Evento ritardato: i componenti ora sono montati e lo ricevono
            setTimeout(() => {
                window.dispatchEvent(
                    new CustomEvent("languageChanged", {
                        detail: {
                            locale,
                            welcomeTranslations: translations,
                        },
                    })
                );
            }, 0);
        } catch (err) {
            console.error(`Errore caricamento welcome (${locale}):`, err);
        }
    };

    useEffect(() => {
        loadWelcomeTranslations(currentLocale);
    }, [currentLocale]);

    // Scroll per cambiare colore navbar
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) setScrolled(true);
            else setScrolled(false);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleChangeLocale = (locale) => {
        setCurrentLocale(locale);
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
                className={`navbar navbar-expand-lg navbar-dark header-transparent fixed-top ${
                    scrolled ? "header-scrolled" : ""
                }`}
            >
                <div className="container-fluid">
                    {/* Logo */}
                    <a className="navbar-brand" href={`/${currentLocale}/home`}>
                        <img
                            src="/images/logo-methe-resort.png"
                            alt="Methe Resort"
                            style={{ height: "40px" }}
                        />
                    </a>

                    {/* Dropdown lingua desktop */}
                    <div className="nav-item dropdown d-none d-lg-block ms-2 language-dropdown">
                        <a
                            className="nav-link dropdown-toggle"
                            href="#"
                            role="button"
                            data-bs-toggle="dropdown"
                        >
                            <span className="me-1">
                                {localesData[currentLocale].emoji}
                            </span>
                            {currentLocale.toUpperCase()}
                            {chevron}
                        </a>
                        <ul className="dropdown-menu dropdown-menu-end">
                            {Object.entries(localesData).map(
                                ([code, locale]) => (
                                    <li key={code}>
                                        <button
                                            className={`dropdown-item ${
                                                code === currentLocale
                                                    ? "active"
                                                    : ""
                                            }`}
                                            onClick={() =>
                                                handleChangeLocale(code)
                                            }
                                        >
                                            <span className="me-2">
                                                {locale.emoji}
                                            </span>
                                            {locale.label}
                                        </button>
                                    </li>
                                )
                            )}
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
                        <i
                            className="bi bi-list"
                            style={{ fontSize: "1.5rem" }}
                        ></i>
                    </button>

                    {/* Menu desktop */}
                    <div className="collapse navbar-collapse justify-content-end">
                        <ul className="navbar-nav mb-2 mb-lg-0">
                            <li className="nav-item">
                                <a className="nav-link" href="/">
                                    {translations.HOME || "HOME"}
                                </a>
                            </li>

                            {/* Dropdown Villette Desktop */}
                            <li className="nav-item dropdown">
                                <a
                                    className="nav-link dropdown-toggle d-flex align-items-center"
                                    href="#"
                                    role="button"
                                    data-bs-toggle="dropdown"
                                >
                                    {translations.LE_VILLETTE || "LE VILLETTE"}
                                    {chevron}
                                </a>
                                <ul className="dropdown-menu dropdown-menu-end">
                                    {[
                                        "malvasia",
                                        "minutolo",
                                        "verdeca",
                                        "negroamaro",
                                        "primitivo",
                                    ].map((v) => (
                                        <li key={v}>
                                            <a
                                                className="dropdown-item"
                                                href={`/${v}`}
                                            >
                                                {(
                                                    translations[`vill_${v}`] ||
                                                    v
                                                ).toUpperCase()}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </li>

                            {/* Dropdown Servizi */}
                            <li className="nav-item dropdown">
                                <a
                                    className="nav-link dropdown-toggle d-flex align-items-center"
                                    href="#"
                                    role="button"
                                    data-bs-toggle="dropdown"
                                >
                                    {translations.SERVIZI || "SERVIZI"}
                                    {chevron}
                                </a>
                                <ul className="dropdown-menu dropdown-menu-end">
                                    {["RISTORANTE", "EVENTI", "RESORT&SPA"].map(
                                        (s) => (
                                            <li key={s}>
                                                <a
                                                    className="dropdown-item"
                                                    href={`/${s.toLowerCase()}`}
                                                >
                                                    {translations[s] || s}
                                                </a>
                                            </li>
                                        )
                                    )}
                                </ul>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" href="/contatti">
                                    {translations.CONTATTI || "CONTATTI"}
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="/faq">
                                    {translations["F.A.Q."] || "F.A.Q."}
                                </a>
                            </li>
                        </ul>

                        <a
                            className="btn btn-accent ms-3 d-none d-xl-inline-block"
                            href="#"
                            data-bs-toggle="modal"
                            data-bs-target="#prenotaModal"
                        >
                            {translations.PRENOTA || "PRENOTA"}
                        </a>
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
                    ></button>
                </div>

                <div className="offcanvas-body">
                    {/* Lingua mobile */}
                    <div className="nav-item dropdown mb-3">
                        <a
                            className="nav-link dropdown-toggle d-flex align-items-center"
                            href="#"
                            role="button"
                            data-bs-toggle="dropdown"
                        >
                            <span className="me-1">
                                {localesData[currentLocale].emoji}
                            </span>
                            {currentLocale.toUpperCase()}
                            {chevron}
                        </a>
                        <ul className="dropdown-menu">
                            {Object.entries(localesData).map(
                                ([code, locale]) => (
                                    <li key={code}>
                                        <button
                                            className={`dropdown-item ${
                                                code === currentLocale
                                                    ? "active"
                                                    : ""
                                            }`}
                                            onClick={() =>
                                                handleChangeLocale(code)
                                            }
                                        >
                                            <span className="me-2">
                                                {locale.emoji}
                                            </span>
                                            {locale.label}
                                        </button>
                                    </li>
                                )
                            )}
                        </ul>
                    </div>

                    {/* Menu mobile */}
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <a className="nav-link" href="/">
                                {translations.HOME || "HOME"}
                            </a>
                        </li>

                        <li className="nav-item dropdown">
                            <a
                                className="nav-link dropdown-toggle d-flex align-items-center"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                            >
                                {translations.LE_VILLETTE || "LE VILLETTE"}
                                {chevron}
                            </a>

                            {/* Dropdown Villette Mobile */}
                            <ul className="dropdown-menu">
                                {[
                                    "malvasia",
                                    "minutolo",
                                    "verdeca",
                                    "negroamaro",
                                    "primitivo",
                                ].map((v) => (
                                    <li key={v}>
                                        <a
                                            className="dropdown-item"
                                            href={`/${v}`}
                                        >
                                            {(
                                                translations[`vill_${v}`] || v
                                            ).toUpperCase()}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </li>
                        <li className="nav-item dropdown">
                            <a
                                className="nav-link dropdown-toggle d-flex align-items-center"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                            >
                                {translations.SERVIZI || "SERVIZI"}
                                {chevron}
                            </a>
                            <ul className="dropdown-menu">
                                {["RISTORANTE", "EVENTI", "RESORT&SPA"].map(
                                    (s) => (
                                        <li key={s}>
                                            <a
                                                className="dropdown-item"
                                                href={`/${s.toLowerCase()}`}
                                            >
                                                {translations[s] || s}
                                            </a>
                                        </li>
                                    )
                                )}
                            </ul>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="/contatti">
                                {translations.CONTATTI || "CONTATTI"}
                            </a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="/faq">
                                {translations["F.A.Q."] || "F.A.Q."}
                            </a>
                        </li>
                        <li className="nav-item mt-3">
                            <a
                                className="btn btn-accent w-100"
                                href="#"
                                data-bs-toggle="modal"
                                data-bs-target="#prenotaModal"
                            >
                                {translations.PRENOTA || "PRENOTA"}
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    );
};

export default Navbar;
