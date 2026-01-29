import React, { useEffect, useState } from "react";
import "./css/Services.css";

function Services({ translations: initialTranslations }) {
    const [translations, setTranslations] = useState({});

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
        <section className="services-section">
            <div className="container">
                <div className="services-grid">
                    {/* Servizio 1 */}
                    <div className="service-item">
                        <div className="service-icon">
                            <i className="bi bi-award" style={{fontSize: '40px', color: '#B2AC88'}}></i>
                        </div>
                        <h3 className="service-title">
                            {translations.service1_title}
                        </h3>
                        <p className="service-description">
                            {translations.service1_desc}
                        </p>
                    </div>

                    {/* Servizio 2 */}
                    <div className="service-item">
                        <div className="service-icon">
                            <i className="bi bi-fork-knife" style={{fontSize: '40px', color: '#B2AC88'}}></i>
                        </div>
                        <h3 className="service-title">
                            {translations.service2_title}
                        </h3>
                        <p className="service-description">
                            {translations.service2_desc}
                        </p>
                    </div>

                    {/* Servizio 3 */}
                    <div className="service-item">
                        <div className="service-icon">
                            <i className="bi bi-images" style={{fontSize: '40px', color: '#B2AC88'}}></i>
                        </div>
                        <h3 className="service-title">
                            {translations.service3_title}
                        </h3>
                        <p className="service-description">
                            {translations.service3_desc}
                        </p>
                    </div>

                    {/* Servizio 4 */}
                    <div className="service-item">
                        <div className="service-icon">
                            <i className="bi bi-water" style={{fontSize: '40px', color: '#B2AC88'}}></i>
                        </div>
                        <h3 className="service-title">
                            {translations.service4_title}
                        </h3>
                        <p className="service-description">
                            {translations.service4_desc}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Services;
