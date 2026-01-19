import React, { useEffect, useState, useRef } from "react";
import "./css/About.css";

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
                // Reset animazioni quando cambia lingua
                setSubtitleTyped("");
                setTitleTyped("");
                animationStarted.current = false;
            }
        };

        window.addEventListener("languageChanged", handleLangChange);
        return () =>
            window.removeEventListener("languageChanged", handleLangChange);
    }, []);

    // Intersection Observer per rilevare quando la sezione è visibile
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
                threshold: 0.3, // Trigger quando il 30% della sezione è visibile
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
        const subtitleText = translations.welcome || "Methe Resort";
        const titleText = translations.luxury_housing || "Luxury housing";
        
        // Animazione per subtitle
        let subtitleIndex = 0;
        const subtitleInterval = setInterval(() => {
            if (subtitleIndex <= subtitleText.length) {
                setSubtitleTyped(subtitleText.substring(0, subtitleIndex));
                subtitleIndex++;
            } else {
                clearInterval(subtitleInterval);
                // Inizia animazione title dopo subtitle
                startTitleAnimation(titleText);
            }
        }, 50); // Velocità scrittura subtitle

        const startTitleAnimation = (titleText) => {
            let titleIndex = 0;
            const titleInterval = setInterval(() => {
                if (titleIndex <= titleText.length) {
                    setTitleTyped(titleText.substring(0, titleIndex));
                    titleIndex++;
                } else {
                    clearInterval(titleInterval);
                }
            }, 50); // Velocità scrittura title (più veloce)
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

                        <a href="#villette" className="about-button">
                            {translations.discover_more || "Discover More"}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}