import React, { useEffect, useState } from "react";
import "./css/Footer.css";

const Footer = () => {
    const [translations, setTranslations] = useState({});

    // Listener globale per il cambio lingua
    useEffect(() => {
        const handleLangChange = (e) => {
            if (e.detail?.welcomeTranslations) {
                setTranslations(e.detail.welcomeTranslations);
            }
        };

        window.addEventListener("languageChanged", handleLangChange);
        return () =>
            window.removeEventListener("languageChanged", handleLangChange);
    }, []);

    return (
        <footer className="footer-section">
            <div className="container">
                {/* TOP SECTION */}
                <div className="footer-top d-flex flex-wrap justify-content-center gap-4">
                    {/* LOGO CARD E DESCRIZIONE */}
                    <div className="footer-col footer-card text-center">
                        <img
                            src="/images/logo-methe-resort-footer.png"
                            alt="Methe Resort"
                            className="logo-footer img-fluid"
                        />
                        <p
                            className="footer-description"
                            data-i18n="footer_reception_hours"
                        >
                            {translations.footer_reception_hours ||
                                "Orari Reception"}
                        </p>
                    </div>

                    {/* LINK UTILI */}
                    <div className="footer-col">
                        <h3 data-i18n="footer_links_title">
                            {translations.footer_links_title || "Link utili"}
                        </h3>
                        <ul className="list-unstyled">
                            <li>
                                <a href="/">
                                    {translations.footer_home || "Home"}
                                </a>
                            </li>
                            <li>
                                <a href="/faq">
                                    {translations.footer_faq || "FAQ"}
                                </a>
                            </li>
                            <li>
                                <a href="/terms-of-service">
                                    {translations.footer_terms || "Termini"}
                                </a>
                            </li>
                            <li>
                                <a href="/privacy-policy">
                                    {translations.footer_privacy || "Privacy"}
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* VILLETTE */}
                    <div className="footer-col">
                        <h3 data-i18n="footer_villette_title">
                            {translations.footer_villette_title || "Villette"}
                        </h3>
                        <ul className="list-unstyled">
                            <li>
                                <a href="/malvasia">MALVASIA</a>
                            </li>
                            <li>
                                <a href="/minutolo">MINUTOLO</a>
                            </li>
                            <li>
                                <a href="/verdeca">VERDECA</a>
                            </li>
                            <li>
                                <a href="/negroamaro">NEGROAMARO</a>
                            </li>
                            <li>
                                <a href="/primitivo">PRIMITIVO</a>
                            </li>
                        </ul>
                    </div>

                    {/* CONTATTI */}
                    <div className="footer-col">
                        <h3 data-i18n="footer_contact_title">
                            {translations.footer_contact_title || "Contatti"}
                        </h3>
                        <ul className="contact-list list-unstyled">
                            <li className="d-flex align-items-start gap-2">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="20"
                                    height="20"
                                    fill="currentColor"
                                    className="bi bi-geo-alt-fill"
                                    viewBox="0 0 16 16"
                                >
                                    <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6" />
                                </svg>
                                <span>
                                    Via Enrico Galvaligi, 74020 Lizzano (TA)
                                </span>
                            </li>
                            <li className="d-flex align-items-center gap-2">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="18"
                                    height="18"
                                    fill="currentColor"
                                    className="bi bi-telephone-fill"
                                    viewBox="0 0 16 16"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"
                                    />
                                </svg>
                                <a href="tel:+393273752236">+39 327 375 2236</a>
                            </li>
                            <li className="d-flex align-items-center gap-2">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="18"
                                    height="18"
                                    fill="currentColor"
                                    className="bi bi-envelope-fill"
                                    viewBox="0 0 16 16"
                                >
                                    <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414zM0 4.697v7.104l5.803-3.558zM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586zm3.436-.586L16 11.801V4.697z" />
                                </svg>
                                <a href="mailto:info@metheresort.it">
                                    info@metheresort.it
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <hr className="footer-divider" />

                {/* BOTTOM SECTION */}
                <div className="footer-bottom d-flex justify-content-between flex-wrap gap-2">
                    <div>
                        {translations.footer_copyright || "© Methe Resort 2025"}
                    </div>
                    <div>
                        {translations.footer_designed_by ||
                            "Designed by Methe Team"}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
