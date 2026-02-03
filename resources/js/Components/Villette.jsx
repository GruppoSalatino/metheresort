import React, { useEffect, useState, useRef } from "react";
import { Link } from "@inertiajs/react";
import "./css/LeVillette.css";

// Dati delle villette con le nuove specifiche
const villetteData = [
    { 
        key: "malvasia", 
        img: "malvasia.jpg", 
        url: "/malvasia",
        type: "SUPERIOR",
        size: "48 mq"
    },
    { 
        key: "minutolo", 
        img: "/minutolo/minutolo3.jpeg", 
        url: "/minutolo",
        type: "DELUXE",
        size: "48 mq"
    },
    { 
        key: "verdeca", 
        img: "/verdeca/verdeca2.jpg", 
        url: "/verdeca",
        type: "SUPERIOR",
        size: "48 mq"
    },
    { 
        key: "negroamaro", 
        img: "negroamaro.jpg", 
        url: "/negroamaro",
        type: "SUITE",
        size: "35 mq"
    },
    { 
        key: "primitivo", 
        img: "primitivo.jpg", 
        url: "/primitivo",
        type: "STANDARD",
        size: "28 mq"
    },
];

function Villette() {
    const [translations, setTranslations] = useState({});
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const linesRef = useRef(null);
    const cardRefs = useRef([]);

    useEffect(() => {
        const handleLangChange = (e) => {
            if (e.detail?.welcomeTranslations) {
                setTranslations(e.detail.welcomeTranslations);
            }
        };

        window.addEventListener("languageChanged", handleLangChange);

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !isVisible) {
                        setIsVisible(true);

                        setTimeout(() => {
                            titleRef.current?.classList.add("visible");
                        }, 300);

                        setTimeout(() => {
                            linesRef.current?.classList.add("visible");
                        }, 600);

                        cardRefs.current.forEach((card, index) => {
                            if (card) {
                                setTimeout(() => {
                                    card.classList.add("visible");
                                }, 900 + index * 150);
                            }
                        });
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) observer.observe(sectionRef.current);

        return () => {
            window.removeEventListener("languageChanged", handleLangChange);
            if (sectionRef.current) observer.unobserve(sectionRef.current);
        };
    }, [isVisible]);

    return (
        <section
            id="villette"
            className={`villette-section ${isVisible ? "visible" : ""}`}
            ref={sectionRef}
        >
            <div className="container">
                {/* TITOLO */}
                <div className="villette-title-container">
                    <h2 className="villette-title" ref={titleRef}>
                        {translations.villette_title || "Le Villette"}
                    </h2>

                    <div className="villette-lines" ref={linesRef}>
                        <span></span>
                        <span></span>
                    </div>
                </div>

                {/* GRID BOOTSTRAP */}
                <div className="row justify-content-center g-4">
                    {villetteData.map((v, index) => {
                        // Formatta il nome della villetta per l'header
                        const villaName = v.key.charAt(0).toUpperCase() + v.key.slice(1);
                        const fullTitle = `VILLETTA ${villaName.toUpperCase()} - ${v.type} ${v.size}`;

                        return (
                            <div
                                key={v.key}
                                className="col-12 col-md-6 col-lg-4 d-flex justify-content-center"
                                ref={(el) => (cardRefs.current[index] = el)}
                            >
                                <div className="villette-card" datatype={v.type}>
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
                                        {/* Nuovo header con tipo e dimensione */}
                                        <div className="villette-specs">
                                            <h4 className="villette-specs-title">
                                                {fullTitle}
                                            </h4>
                                        </div>

                                        <h3>
                                            <Link href={v.url}>
                                                {translations[`villette_${v.key}_name`] ||
                                                    villaName}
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
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default Villette;