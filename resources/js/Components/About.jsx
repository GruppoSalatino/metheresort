import React, { useEffect, useState } from "react";
import "./css/About.css";

export default function About() {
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
        <section className="about-section py-5">
            <div className="container">
                <div className="about-row d-flex flex-wrap align-items-center">
                    {/* Immagine */}
                    <div className="about-image position-relative col-12 col-lg-6 mb-3 mb-lg-0">
                        <img
                            src="/images/gallery-8-thb.jpg"
                            alt="about_image"
                            className="img-fluid w-100"
                        />
                        <div className="image-overlay"></div>
                    </div>

                    {/* Testo */}
                    <div className="about-text col-12 col-lg-6 ps-lg-4">
                        <span className="subheading">
                            {translations.welcome || "Welcome to Methe Resort"}
                        </span>

                        <h2 className="about-title">
                            {translations.luxury_housing || "Luxury housing"}
                        </h2>

                        <p>
                            {translations.description_about ||
                                "Methe Resort offers luxury housing with top-class amenities and stunning views."}
                        </p>

                        <a href="#" className="btn-primary">
                            {translations.discover_more || "Discover More"}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
