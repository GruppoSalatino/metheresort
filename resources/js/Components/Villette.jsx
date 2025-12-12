import React, { useEffect, useState } from "react";
import { Link } from "@inertiajs/react"; // Importa Link di Inertia
import "./css/Villette.css";

// Dati delle villette (chiave per traduzioni e immagini)
const villetteData = [
    { key: "malvasia", img: "malvasia.jpg", url: "/malvasia" },
    { key: "minutolo", img: "minutolo.jpg", url: "/minutolo" },
    { key: "verdeca", img: "verdeca.jpg", url: "/verdeca" },
    { key: "negroamaro", img: "negroamaro.jpg", url: "/negroamaro" },
    { key: "primitivo", img: "primitivo.jpg", url: "/primitivo" },
];

function Villette({ translations: initialTranslations, baseUrl = "" }) {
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
        <section id="villette" className="villette-section">
            <div className="container">
                <div className="row justify-content-center mb-5">
                    <div className="col-md-7 text-center">
                        <h2 className="villette-title">
                            {translations.villette_title || "Le Villette"}
                        </h2>
                        <div className="villette-lines">
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                </div>

                <div className="row">
                    {villetteData.map((v) => (
                        <div className="col-sm-6 col-lg-4 mb-4" key={v.key}>
                            <div className="villette-card">
                                {/* MODIFICA QUI: usa Link di Inertia */}
                                <Link
                                    href={v.url} // "/malvasia", "/minutolo", ecc.
                                    className="villette-img"
                                    style={{
                                        backgroundImage: `url('images/${v.img}')`,
                                    }}
                                >
                                    <div className="villette-overlay">
                                        <span className="icon-search2"></span>
                                    </div>
                                </Link>
                                <div className="villette-text">
                                    <h3>
                                        {/* MODIFICA QUI: usa Link di Inertia */}
                                        <Link href={v.url}>
                                            {translations[
                                                `villette_${v.key}_name`
                                            ] ||
                                                v.key.charAt(0).toUpperCase() +
                                                    v.key.slice(1)}
                                        </Link>
                                    </h3>
                                    <p>
                                        {translations[
                                            `villette_${v.key}_desc`
                                        ] || ""}
                                    </p>
                                    <hr className="villette-hr" />
                                    <div className="villette-link-wrapper">
                                        {/* MODIFICA QUI: usa Link di Inertia */}
                                        <Link
                                            href={v.url}
                                            className="villette-link"
                                        >
                                            {translations.villette_view_details ||
                                                "Visualizza i dettagli della camera"}{" "}
                                            <span className="arrow">→</span>
                                        </Link>
                                    </div>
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
