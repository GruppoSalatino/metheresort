// import React, { useEffect, useState } from "react";
// import { Link } from "@inertiajs/react";
// import { route } from "ziggy-js";
// import "./css/Navbar.css";

// const localesData = {
//     it: { emoji: "🇮🇹", label: "IT" },
//     en: { emoji: "🇬🇧", label: "EN" },
//     de: { emoji: "🇩🇪", label: "DE" },
//     fr: { emoji: "🇫🇷", label: "FR" },
// };

// // Liste villette e servizi
// const villetteList = ["malvasia", "minutolo", "verdeca", "negroamaro", "primitivo"];
// const serviziList = ["ristorante", "eventi", "resortspa"];

// const Navbar = () => {
//     const [currentLocale, setCurrentLocale] = useState("it");
//     const [translations, setTranslations] = useState({});
//     const [scrolled, setScrolled] = useState(false);

//     // Carica traduzioni welcome.json
//     const loadWelcomeTranslations = async (locale) => {
//         try {
//             const data = await import(`../../i18n/${locale}/welcome.json`);
//             const translations = data.default || data;
//             setTranslations(translations);

//             window.dispatchEvent(
//                 new CustomEvent("languageChanged", {
//                     detail: { locale, welcomeTranslations: translations },
//                 })
//             );
//         } catch (err) {
//             console.error(`Errore caricamento welcome (${locale}):`, err);
//         }
//     };

//     useEffect(() => {
//         loadWelcomeTranslations(currentLocale);
//     }, [currentLocale]);

//     // Scroll navbar
//     useEffect(() => {
//         const handleScroll = () => setScrolled(window.scrollY > 50);
//         window.addEventListener("scroll", handleScroll);
//         return () => window.removeEventListener("scroll", handleScroll);
//     }, []);

//     const handleChangeLocale = (locale) => setCurrentLocale(locale);

//     const chevron = (
//         <span className="dropdown-chevron ms-1">
//             <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" className="bi bi-chevron-down" viewBox="0 0 16 16">
//                 <path fillRule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"/>
//             </svg>
//         </span>
//     );

//     return (
//         <>
//             <nav id="header" className={`navbar navbar-expand-lg navbar-dark header-transparent fixed-top ${scrolled ? "header-scrolled" : ""}`}>
//                 <div className="container-fluid">
//                     {/* Logo */}
//                     <Link className="navbar-brand" href={route('home', { locale: currentLocale })}>
//                         <img src="images/logo-methe-resort.png" alt="Methe Resort" style={{ height: "40px" }} />
//                     </Link>

//                     {/* Dropdown lingua desktop */}
//                     <div className="nav-item dropdown d-none d-lg-block ms-2 language-dropdown">
//                         <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
//                             <span className="me-1">{localesData[currentLocale].emoji}</span>
//                             {currentLocale.toUpperCase()}
//                             {chevron}
//                         </a>
//                         <ul className="dropdown-menu dropdown-menu-end">
//                             {Object.entries(localesData).map(([code, locale]) => (
//                                 <li key={code}>
//                                     <button className={`dropdown-item ${code === currentLocale ? "active" : ""}`} onClick={() => handleChangeLocale(code)}>
//                                         <span className="me-2">{locale.emoji}</span>
//                                         {locale.label}
//                                     </button>
//                                 </li>
//                             ))}
//                         </ul>
//                     </div>

//                     {/* Hamburger mobile */}
//                     <button className="navbar-toggler border-0" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileMenu" aria-controls="mobileMenu" aria-label="Toggle navigation">
//                         <svg xmlns="http://www.w3.org/2000/svg" width="27" height="27" fill="currentColor" className="bi bi-list" viewBox="0 0 16 16">
//                             <path fillRule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"/>
//                         </svg>
//                     </button>

//                     {/* Menu desktop */}
//                     <div className="collapse navbar-collapse justify-content-end">
//                         <ul className="navbar-nav mb-2 mb-lg-0">
//                             <li className="nav-item">
//                                 <Link className="nav-link" href={route('home', { locale: currentLocale })}>
//                                     {translations.HOME || "HOME"}
//                                 </Link>
//                             </li>

//                             {/* Dropdown Villette */}
//                             <li className="nav-item dropdown">
//                                 <a className="nav-link dropdown-toggle d-flex align-items-center" href="#" role="button" data-bs-toggle="dropdown">
//                                     {translations.LE_VILLETTE || "LE VILLETTE"}
//                                     {chevron}
//                                 </a>
//                                 <ul className="dropdown-menu dropdown-menu-end">
//                                     {villetteList.map(v => (
//                                         <li key={v}>
//                                             <Link 
//                                                 href={route('villa.show', { 
//                                                     villa: v, 
//                                                     locale: currentLocale  // Aggiungi questo
//                                                 })} 
//                                                 className="dropdown-item"
//                                             >
//                                                 {(translations[`vill_${v}`] || v).toUpperCase()}
//                                             </Link>
//                                         </li>
//                                     ))}
//                                 </ul>
//                             </li>

//                             {/* Dropdown Servizi */}
//                             <li className="nav-item dropdown">
//                                 <a className="nav-link dropdown-toggle d-flex align-items-center" href="#" role="button" data-bs-toggle="dropdown">
//                                     {translations.SERVIZI || "SERVIZI"}
//                                     {chevron}
//                                 </a>
//                                 <ul className="dropdown-menu dropdown-menu-end">
//                                     {serviziList.map(s => (
//                                         <li key={s}>
//                                             <Link href={route('servizio.show', s)} className="dropdown-item">
//                                                 {translations[s] || s.toUpperCase()}
//                                             </Link>
//                                         </li>
//                                     ))}
//                                 </ul>
//                             </li>

//                             <li className="nav-item">
//                                 <Link className="nav-link" href={route('contatti')}>
//                                     {translations.CONTATTI || "CONTATTI"}
//                                 </Link>
//                             </li>
//                             <li className="nav-item">
//                                 <Link className="nav-link" href={route('faq')}>
//                                     {translations["F.A.Q."] || "F.A.Q."}
//                                 </Link>
//                             </li>
//                         </ul>

//                         <a className="btn btn-accent ms-3 d-none d-xl-inline-block" href="#" data-bs-toggle="modal" data-bs-target="#prenotaModal">
//                             {translations.PRENOTA || "PRENOTA"}
//                         </a>
//                     </div>
//                 </div>
//             </nav>

//             {/* Offcanvas mobile */}
//             <div className="offcanvas offcanvas-end" tabIndex="-1" id="mobileMenu">
//                 <div className="offcanvas-header">
//                     <h5 className="offcanvas-title">
//                         <img src="images/logo-methe-resort.png" alt="Methe Resort" style={{ height: "30px" }} />
//                     </h5>
//                     <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas"></button>
//                 </div>
//                 <div className="offcanvas-body">
//                     {/* Lingua mobile */}
//                     <div className="nav-item dropdown mb-3">
//                         <a className="nav-link dropdown-toggle d-flex align-items-center" href="#" role="button" data-bs-toggle="dropdown">
//                             <span className="me-1">{localesData[currentLocale].emoji}</span>
//                             {currentLocale.toUpperCase()}
//                             {chevron}
//                         </a>
//                         <ul className="dropdown-menu">
//                             {Object.entries(localesData).map(([code, locale]) => (
//                                 <li key={code}>
//                                     <button className={`dropdown-item ${code === currentLocale ? "active" : ""}`} onClick={() => handleChangeLocale(code)}>
//                                         <span className="me-2">{locale.emoji}</span>
//                                         {locale.label}
//                                     </button>
//                                 </li>
//                             ))}
//                         </ul>
//                     </div>

//                     {/* Menu mobile */}
//                     <ul className="navbar-nav">
//                         <li className="nav-item">
//                             <Link className="nav-link" href={route('home', { locale: currentLocale })}>
//                                 {translations.HOME || "HOME"}
//                             </Link>
//                         </li>

//                         <li className="nav-item dropdown">
//                             <a className="nav-link dropdown-toggle d-flex align-items-center" href="#" role="button" data-bs-toggle="dropdown">
//                                 {translations.LE_VILLETTE || "LE VILLETTE"}
//                                 {chevron}
//                             </a>
//                             <ul className="dropdown-menu">
//                                 {villetteList.map(v => (
//                                     <li key={v}>
//                                         <Link href={route('villa.show', v)} className="dropdown-item">
//                                             {(translations[`vill_${v}`] || v).toUpperCase()}
//                                         </Link>
//                                     </li>
//                                 ))}
//                             </ul>
//                         </li>

//                         <li className="nav-item dropdown">
//                             <a className="nav-link dropdown-toggle d-flex align-items-center" href="#" role="button" data-bs-toggle="dropdown">
//                                 {translations.SERVIZI || "SERVIZI"}
//                                 {chevron}
//                             </a>
//                             <ul className="dropdown-menu">
//                                 {serviziList.map(s => (
//                                     <li key={s}>
//                                         <Link href={route('servizio.show', s)} className="dropdown-item">
//                                             {translations[s] || s.toUpperCase()}
//                                         </Link>
//                                     </li>
//                                 ))}
//                             </ul>
//                         </li>

//                         <li className="nav-item">
//                             <Link className="nav-link" href={route('contatti')}>
//                                 {translations.CONTATTI || "CONTATTI"}
//                             </Link>
//                         </li>
//                         <li className="nav-item">
//                             <Link className="nav-link" href={route('faq')}>
//                                 {translations["F.A.Q."] || "F.A.Q."}
//                             </Link>
//                         </li>

//                         <li className="nav-item mt-3">
//                             <a className="btn btn-accent w-100" href="#" data-bs-toggle="modal" data-bs-target="#prenotaModal">
//                                 {translations.PRENOTA || "PRENOTA"}
//                             </a>
//                         </li>
//                     </ul>
//                 </div>
//             </div>
//         </>
//     );
// };

// export default Navbar;


import React, { useEffect, useState } from "react";
import { Link } from "@inertiajs/react";
import "./css/Navbar.css";

const localesData = {
    it: { emoji: "🇮🇹", label: "IT" },
    en: { emoji: "🇬🇧", label: "EN" },
    de: { emoji: "🇩🇪", label: "DE" },
    fr: { emoji: "🇫🇷", label: "FR" },
};

// Liste villette e servizi
const villetteList = ["malvasia", "minutolo", "verdeca", "negroamaro", "primitivo"];
const serviziList = ["ristorante", "eventi", "resortspa"];

const Navbar = ({ currentLocale: propLocale = 'it' }) => {
    const [currentLocale, setCurrentLocale] = useState(propLocale);
    const [translations, setTranslations] = useState({});
    const [scrolled, setScrolled] = useState(false);

    // Carica traduzioni welcome.json
    const loadWelcomeTranslations = async (locale) => {
        try {
            const data = await import(`../../i18n/${locale}/welcome.json`);
            const translations = data.default || data;
            setTranslations(translations);

            window.dispatchEvent(
                new CustomEvent("languageChanged", {
                    detail: { locale, welcomeTranslations: translations },
                })
            );
        } catch (err) {
            console.error(`Errore caricamento welcome (${locale}):`, err);
            // Fallback italiano
            try {
                const fallbackData = await import(`../../i18n/it/welcome.json`);
                setTranslations(fallbackData.default || fallbackData);
            } catch (fallbackErr) {
                console.error("Errore caricamento fallback italiano:", fallbackErr);
            }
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

    const handleChangeLocale = (locale) => {
        if (locale === currentLocale) return;
        
        // Redirect alla stessa pagina con la nuova lingua
        const currentPath = window.location.pathname;
        const pathParts = currentPath.split('/');
        
        // Sostituisce il locale nella URL
        if (localesData[pathParts[1]]) {
            pathParts[1] = locale;
            window.location.href = pathParts.join('/');
        } else {
            // Se non c'è un locale nella URL, redirect alla homepage
            window.location.href = `/${locale}`;
        }
    };

    // Funzione per costruire URL semplici SENZA Ziggy
    const buildUrl = (page, params = {}) => {
        const base = `/${currentLocale}`;
        
        switch(page) {
            case 'home':
                return base;
            case 'villa.show':
                return `${base}/villa/${params.villa}`;
            case 'servizio.show':
                return `${base}/servizio/${params.servizio}`;
            case 'contatti':
                return `${base}/contatti`;
            case 'faq':
                return `${base}/faq`;
            default:
                return base;
        }
    };

    const chevron = (
        <span className="dropdown-chevron ms-1">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" className="bi bi-chevron-down" viewBox="0 0 16 16">
                <path fillRule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"/>
            </svg>
        </span>
    );

    return (
        <>
            <nav id="header" className={`navbar navbar-expand-lg navbar-dark header-transparent fixed-top ${scrolled ? "header-scrolled" : ""}`}>
                <div className="container-fluid">
                    {/* Logo */}
                    <Link className="navbar-brand" href={buildUrl('home')}>
                        <img src="/images/logo-methe-resort.png" alt="Methe Resort" style={{ height: "40px" }} />
                    </Link>

                    {/* Dropdown lingua desktop */}
                    <div className="nav-item dropdown d-none d-lg-block ms-2 language-dropdown">
                        <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                            <span className="me-1">{localesData[currentLocale]?.emoji || "🇮🇹"}</span>
                            {currentLocale.toUpperCase()}
                            {chevron}
                        </a>
                        <ul className="dropdown-menu dropdown-menu-end">
                            {Object.entries(localesData).map(([code, locale]) => (
                                <li key={code}>
                                    <button 
                                        className={`dropdown-item ${code === currentLocale ? "active" : ""}`} 
                                        onClick={() => handleChangeLocale(code)}
                                    >
                                        <span className="me-2">{locale.emoji}</span>
                                        {locale.label}
                                        {code === currentLocale && (
                                            <span className="ms-2">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-check" viewBox="0 0 16 16">
                                                    <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425z"/>
                                                </svg>
                                            </span>
                                        )}
                                    </button>
                                </li>
                            ))}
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
                        <svg xmlns="http://www.w3.org/2000/svg" width="27" height="27" fill="currentColor" className="bi bi-list" viewBox="0 0 16 16">
                            <path fillRule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"/>
                        </svg>
                    </button>

                    {/* Menu desktop */}
                    <div className="collapse navbar-collapse justify-content-end">
                        <ul className="navbar-nav mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className="nav-link" href={buildUrl('home')}>
                                    {translations.HOME || "HOME"}
                                </Link>
                            </li>

                            {/* Dropdown Villette */}
                            <li className="nav-item dropdown">
                                <a className="nav-link dropdown-toggle d-flex align-items-center" href="#" role="button" data-bs-toggle="dropdown">
                                    {translations.LE_VILLETTE || "LE VILLETTE"}
                                    {chevron}
                                </a>
                                <ul className="dropdown-menu dropdown-menu-end">
                                    {villetteList.map(v => (
                                        <li key={v}>
                                            <Link 
                                                href={buildUrl('villa.show', { villa: v })}
                                                className="dropdown-item"
                                            >
                                                {(translations[`vill_${v}`] || v).toUpperCase()}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </li>

                            {/* Dropdown Servizi */}
                            <li className="nav-item dropdown">
                                <a className="nav-link dropdown-toggle d-flex align-items-center" href="#" role="button" data-bs-toggle="dropdown">
                                    {translations.SERVIZI || "SERVIZI"}
                                    {chevron}
                                </a>
                                <ul className="dropdown-menu dropdown-menu-end">
                                    {serviziList.map(s => (
                                        <li key={s}>
                                            <Link 
                                                href={buildUrl('servizio.show', { servizio: s })}
                                                className="dropdown-item"
                                            >
                                                {translations[s] || s.toUpperCase()}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" href={buildUrl('contatti')}>
                                    {translations.CONTATTI || "CONTATTI"}
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" href={buildUrl('faq')}>
                                    {translations["F.A.Q."] || "F.A.Q."}
                                </Link>
                            </li>
                        </ul>

                        <a className="btn btn-accent ms-3 d-none d-xl-inline-block" href="#" data-bs-toggle="modal" data-bs-target="#prenotaModal">
                            {translations.PRENOTA || "PRENOTA"}
                        </a>
                    </div>
                </div>
            </nav>

            {/* Offcanvas mobile */}
            <div className="offcanvas offcanvas-end" tabIndex="-1" id="mobileMenu">
                <div className="offcanvas-header">
                    <h5 className="offcanvas-title">
                        <img src="/images/logo-methe-resort.png" alt="Methe Resort" style={{ height: "30px" }} />
                    </h5>
                    <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas"></button>
                </div>
                <div className="offcanvas-body">
                    {/* Lingua mobile */}
                    <div className="nav-item dropdown mb-3">
                        <a className="nav-link dropdown-toggle d-flex align-items-center" href="#" role="button" data-bs-toggle="dropdown">
                            <span className="me-1">{localesData[currentLocale]?.emoji || "🇮🇹"}</span>
                            {currentLocale.toUpperCase()}
                            {chevron}
                        </a>
                        <ul className="dropdown-menu">
                            {Object.entries(localesData).map(([code, locale]) => (
                                <li key={code}>
                                    <button 
                                        className={`dropdown-item ${code === currentLocale ? "active" : ""}`} 
                                        onClick={() => handleChangeLocale(code)}
                                    >
                                        <span className="me-2">{locale.emoji}</span>
                                        {locale.label}
                                        {code === currentLocale && (
                                            <span className="ms-2">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-check" viewBox="0 0 16 16">
                                                    <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425z"/>
                                                </svg>
                                            </span>
                                        )}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Menu mobile */}
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <Link 
                                className="nav-link" 
                                href={buildUrl('home')}
                                data-bs-dismiss="offcanvas"
                            >
                                {translations.HOME || "HOME"}
                            </Link>
                        </li>

                        <li className="nav-item dropdown">
                            <a className="nav-link dropdown-toggle d-flex align-items-center" href="#" role="button" data-bs-toggle="dropdown">
                                {translations.LE_VILLETTE || "LE VILLETTE"}
                                {chevron}
                            </a>
                            <ul className="dropdown-menu">
                                {villetteList.map(v => (
                                    <li key={v}>
                                        <Link 
                                            href={buildUrl('villa.show', { villa: v })}
                                            className="dropdown-item"
                                            data-bs-dismiss="offcanvas"
                                        >
                                            {(translations[`vill_${v}`] || v).toUpperCase()}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </li>

                        <li className="nav-item dropdown">
                            <a className="nav-link dropdown-toggle d-flex align-items-center" href="#" role="button" data-bs-toggle="dropdown">
                                {translations.SERVIZI || "SERVIZI"}
                                {chevron}
                            </a>
                            <ul className="dropdown-menu">
                                {serviziList.map(s => (
                                    <li key={s}>
                                        <Link 
                                            href={buildUrl('servizio.show', { servizio: s })}
                                            className="dropdown-item"
                                            data-bs-dismiss="offcanvas"
                                        >
                                            {translations[s] || s.toUpperCase()}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </li>

                        <li className="nav-item">
                            <Link 
                                className="nav-link" 
                                href={buildUrl('contatti')}
                                data-bs-dismiss="offcanvas"
                            >
                                {translations.CONTATTI || "CONTATTI"}
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link 
                                className="nav-link" 
                                href={buildUrl('faq')}
                                data-bs-dismiss="offcanvas"
                            >
                                {translations["F.A.Q."] || "F.A.Q."}
                            </Link>
                        </li>

                        <li className="nav-item mt-3">
                            <a 
                                className="btn btn-accent w-100" 
                                href="#" 
                                data-bs-toggle="modal" 
                                data-bs-target="#prenotaModal"
                                data-bs-dismiss="offcanvas"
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
