import React, { useEffect, useState, useRef } from "react";
import { Link } from "@inertiajs/react";
import "./css/LeVillette.css";

// Dati delle villette (chiave per traduzioni e immagini)
const villetteData = [
    { key: "malvasia", img: "malvasia.jpg", url: "/malvasia" },
    { key: "minutolo", img: "minutolo.jpg", url: "/minutolo" },
    { key: "verdeca", img: "verdeca.jpg", url: "/verdeca" },
    { key: "negroamaro", img: "negroamaro.jpg", url: "/negroamaro" },
    { key: "primitivo", img: "primitivo.jpg", url: "/primitivo" },
];

function Villette() {
    const [translations, setTranslations] = useState({});
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const linesRef = useRef(null);
    const cardRefs = useRef([]);

    useEffect(() => {
        const handleLangChange = (e) => {
            if (e.detail?.welcomeTranslations) {
                setTranslations(e.detail.welcomeTranslations);
            }
        };

        window.addEventListener("languageChanged", handleLangChange);
        
        // Intersection Observer per le animazioni
        const observerOptions = {
            root: null,
            rootMargin: '50px 0px',
            threshold: 0.1
        };

        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !isVisible) {
                    setIsVisible(true);
                    
                    // Attiva gli elementi in sequenza
                    setTimeout(() => {
                        if (titleRef.current) {
                            titleRef.current.classList.add('visible');
                        }
                        if (subtitleRef.current) {
                            subtitleRef.current.classList.add('visible');
                        }
                    }, 300);
                    
                    setTimeout(() => {
                        if (linesRef.current) {
                            linesRef.current.classList.add('visible');
                        }
                    }, 600);
                    
                    // Attiva le card con delay progressivo
                    cardRefs.current.forEach((cardRef, index) => {
                        if (cardRef) {
                            setTimeout(() => {
                                cardRef.classList.add('visible');
                            }, 900 + (index * 150));
                        }
                    });
                }
            });
        }, observerOptions);

        if (sectionRef.current) {
            sectionObserver.observe(sectionRef.current);
        }

        return () => {
            window.removeEventListener("languageChanged", handleLangChange);
            if (sectionRef.current) {
                sectionObserver.unobserve(sectionRef.current);
            }
        };
    }, [isVisible]);

    // Testi per titolo e sottotitolo
    const titleText = translations.villette_title;

    return (
        <section 
            id="villette" 
            className={`villette-section ${isVisible ? 'visible' : ''}`}
            ref={sectionRef}
        >
            <div className="container">
                <div className="villette-title-container">
                    <h2 
                        className="villette-title"
                        ref={titleRef}
                    >
                        {titleText}
                    </h2>
                    
                    <div 
                        className={`villette-lines ${isVisible ? 'visible' : ''}`}
                        ref={linesRef}
                    >
                        <span></span>
                        <span></span>
                    </div>
                </div>

                <div className="villette-grid">
                    {villetteData.map((v, index) => (
                        <div 
                            className="villette-card"
                            key={v.key}
                            ref={el => cardRefs.current[index] = el}
                        >
                            <Link
                                href={v.url}
                                className="villette-img"
                                style={{
                                    backgroundImage: `url('/images/${v.img}')`,
                                }}
                            >
                                <div className="villette-overlay">
                                    <span className="bi bi-zoom-in"></span>
                                </div>
                            </Link>
                            <div className="villette-text">
                                <h3>
                                    <Link href={v.url}>
                                        {translations[`villette_${v.key}_name`] ||
                                            v.key.charAt(0).toUpperCase() + v.key.slice(1)}
                                    </Link>
                                </h3>
                                <p>
                                    {translations[`villette_${v.key}_desc`] || 
                                        "Una villa esclusiva immersa nella campagna, perfetta per una vacanza rilassante."}
                                </p>
                                <div className="villette-link-wrapper">
                                    <Link
                                        href={v.url}
                                        className="villette-link"
                                    >
                                        {translations.villette_view_details ||
                                            "Scopri di più"}
                                        <i className="bi bi-arrow-right"></i>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Villette;