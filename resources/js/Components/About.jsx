import React, { useEffect, useState, useRef } from "react";
import { Link } from "@inertiajs/react";
import './css/About.css'

export default function About() {
    const [translations, setTranslations] = useState({});
    const [isVisible, setIsVisible] = useState(false);
    const [subtitleTyped, setSubtitleTyped] = useState("");
    const [titleTyped, setTitleTyped] = useState("");
    const sectionRef = useRef(null);
    const animationStarted = useRef(false);

    // Gestione traduzioni
    useEffect(() => {
        const handleLangChange = (e) => {
            if (e.detail?.welcomeTranslations) {
                setTranslations(e.detail.welcomeTranslations);
                setSubtitleTyped("");
                setTitleTyped("");
                animationStarted.current = false;
            }
        };

        window.addEventListener("languageChanged", handleLangChange);
        return () =>
            window.removeEventListener("languageChanged", handleLangChange);
    }, []);

    // Intersection Observer
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !animationStarted.current) {
                        setIsVisible(true);
                        animationStarted.current = true;
                        startTypingAnimations();
                    }
                });
            },
            {
                threshold: 0.3,
                rootMargin: "0px 0px -100px 0px"
            }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, [translations]);

    // Funzione per animazione di scrittura
    const startTypingAnimations = () => {
        const subtitleText = translations.welcome;
        const titleText = translations.luxury_housing;
        
        let subtitleIndex = 0;
        const subtitleInterval = setInterval(() => {
            if (subtitleIndex <= subtitleText.length) {
                setSubtitleTyped(subtitleText.substring(0, subtitleIndex));
                subtitleIndex++;
            } else {
                clearInterval(subtitleInterval);
                startTitleAnimation(titleText);
            }
        }, 50);

        const startTitleAnimation = (titleText) => {
            let titleIndex = 0;
            const titleInterval = setInterval(() => {
                if (titleIndex <= titleText.length) {
                    setTitleTyped(titleText.substring(0, titleIndex));
                    titleIndex++;
                } else {
                    clearInterval(titleInterval);
                }
            }, 50);
        };
    };

     return (
        <section className="about-section" ref={sectionRef}>
            <div className="about-container">
                <div className="about-grid">
                    {/* Immagine a SINISTRA */}
                    <div className="about-image-wrapper">
                        <div className="about-image">
                            <img
                                src="images/gallery-8-thb.jpg"
                                alt="about_image"
                                className="about-img"
                            />
                            <div className="image-overlay"></div>
                        </div>
                    </div>

                    {/* Testo a DESTRA */}
                    <div className="about-content">
                        <span className="about-subtitle typing-animation">
                            {subtitleTyped}
                        </span>

                        <h2 className="about-title typing-animation">
                            {titleTyped}
                        </h2>

                        <p className="about-description">
                            {translations.description_about}
                        </p>

                        {/* Sostituito l'elemento <a> con Link di React Router */}
                        <Link href="/oasi-methe" className="about-button">
                            {translations.discover_more}
                            <i className="bi bi-arrow-right"></i>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}