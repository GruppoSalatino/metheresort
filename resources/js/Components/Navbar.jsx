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
    const [currentLocale, setCurrentLocale] = useState("it");
    const [translations, setTranslations] = useState({});
    const [scrolled, setScrolled] = useState(false);

    // Carica traduzioni per la homepage (welcome)
    const loadWelcomeTranslations = async (locale) => {
        try {
            const data = await import(`../../i18n/${locale}/welcome.json`);
            const translations = data.default || data;
            setTranslations(translations);

            // Eventi custom per altri componenti se serve
            window.dispatchEvent(
                new CustomEvent("languageChanged", {
                    detail: { locale, welcomeTranslations: translations },
                })
            );
        } catch (err) {
            console.error(`Errore caricamento welcome (${locale}):`, err);
        }
    };

    useEffect(() => {
        loadWelcomeTranslations(currentLocale);
    }, [currentLocale]);

    // Scroll navbar
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const offcanvasLinks = document.querySelectorAll(
            ".offcanvas .nav-link, .offcanvas .dropdown-item, .offcanvas .btn-accent"
        );

        offcanvasLinks.forEach((link) => {
            link.addEventListener("click", () => {
                const offcanvasEl = document.querySelector(".offcanvas.show");
                if (offcanvasEl) {
                    const bsOffcanvas =
                        bootstrap.Offcanvas.getInstance(offcanvasEl);
                    if (bsOffcanvas) bsOffcanvas.hide();
                }
            });
        });

        return () => {
            offcanvasLinks.forEach((link) => {
                link.removeEventListener("click", () => {});
            });
        };
    }, []);

    const handleChangeLocale = (locale) => setCurrentLocale(locale);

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
                    <Link className="navbar-brand" href="/">
                        <img
                            src="images/logo-methe-resort.png"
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
                                <Link className="nav-link" href="/">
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
                                >
                                    {translations.LE_VILLETTE || "LE VILLETTE"}
                                    {chevron}
                                </a>
                                <ul className="dropdown-menu dropdown-menu-end">
                                    <li>
                                        <Link
                                            href="/malvasia"
                                            className="dropdown-item"
                                        >
                                            MALVASIA
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/minutolo"
                                            className="dropdown-item"
                                        >
                                            MINUTOLO
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/verdeca"
                                            className="dropdown-item"
                                        >
                                            VERDECA
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/negroamaro"
                                            className="dropdown-item"
                                        >
                                            NEGROAMARO
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/primitivo"
                                            className="dropdown-item"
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
                                >
                                    {translations.SERVIZI || "SERVIZI"}
                                    {chevron}
                                </a>
                                <ul className="dropdown-menu dropdown-menu-end">
                                    <li>
                                        <Link
                                            href="/ristorante"
                                            className="dropdown-item"
                                        >
                                            {translations.RISTORANTE ||
                                                "RISTORANTE"}
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/eventi"
                                            className="dropdown-item"
                                        >
                                            {translations.EVENTI || "EVENTI"}
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/resort&spa"
                                            className="dropdown-item"
                                        >
                                            {translations["RESORT&SPA"] ||
                                                "RESORT&SPA"}
                                        </Link>
                                    </li>
                                </ul>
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
                            src="images/logo-methe-resort.png"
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
                            <Link className="nav-link" href="/">
                                {translations.HOME || "HOME"}
                            </Link>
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
                            <ul className="dropdown-menu">
                                <li>
                                    <Link
                                        href="/malvasia"
                                        className="dropdown-item"
                                    >
                                        MALVASIA
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/minutolo"
                                        className="dropdown-item"
                                    >
                                        MINUTOLO
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/verdeca"
                                        className="dropdown-item"
                                    >
                                        VERDECA
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/negroamaro"
                                        className="dropdown-item"
                                    >
                                        NEGROAMARO
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/primitivo"
                                        className="dropdown-item"
                                    >
                                        PRIMITIVO
                                    </Link>
                                </li>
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
                                <li>
                                    <Link
                                        href="/ristorante"
                                        className="dropdown-item"
                                    >
                                        {translations.RISTORANTE ||
                                            "RISTORANTE"}
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/eventi"
                                        className="dropdown-item"
                                    >
                                        {translations.EVENTI || "EVENTI"}
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/resort&spa"
                                        className="dropdown-item"
                                    >
                                        {translations["RESORT&SPA"] ||
                                            "RESORT&SPA"}
                                    </Link>
                                </li>
                            </ul>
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
