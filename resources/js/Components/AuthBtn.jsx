// resources/js/Components/AuthBtn.jsx
import React, { useState, useEffect, useRef } from "react";
import { Link } from "@inertiajs/inertia-react";
import "./css/AuthBtn.css";

const AuthBtn = () => {
  const [showOptions, setShowOptions] = useState(false);
  const [forcedOpen, setForcedOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // stato login simulato
  const wrapperRef = useRef();

  const [translations, setTranslations] = useState({});

  // Traduzioni dinamiche
  useEffect(() => {
    const handleLangChange = (e) => {
      if (e.detail?.welcomeTranslations) {
        setTranslations(e.detail.welcomeTranslations);
      }
    };
    window.addEventListener("languageChanged", handleLangChange);
    return () => window.removeEventListener("languageChanged", handleLangChange);
  }, []);

  // Rileva dispositivi mobile/tablet
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Chiudi bottoni se clicchi fuori
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowOptions(false);
        setForcedOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const toggleOptions = () => {
    if (isMobile) setShowOptions(!showOptions);
    else setForcedOpen(!forcedOpen);
  };

  return (
    <div
      className="auth-wrapper"
      ref={wrapperRef}
      onMouseEnter={() => !forcedOpen && !isMobile && setShowOptions(true)}
      onMouseLeave={() => !forcedOpen && !isMobile && setShowOptions(false)}
    >
      {/* Bottone principale */}
      <button className="auth-floating" onClick={toggleOptions}>
        <i className="bi bi-person-fill" style={{ fontSize: "24px" }}></i>
      </button>

      {!isLoggedIn ? (
        <>
          {/* Accedi - sopra */}
          <Link
            href="/login"
            className={`auth-option access ${showOptions || forcedOpen ? "visible" : ""} top`}
            onClick={() => setIsLoggedIn(true)} // simula login
          >
            <i className="bi bi-box-arrow-in-right"></i>
            <span className="auth-text">{translations.LOGIN || "Accedi"}</span>
          </Link>

          {/* Registrati - a destra */}
          <Link
            href="/register"
            className={`auth-option register ${showOptions || forcedOpen ? "visible" : ""} right`}
            onClick={() => setIsLoggedIn(true)} // simula registrazione
          >
            <i className="bi bi-person-plus"></i>
            <span className="auth-text">{translations.REGISTER || "Registrati"}</span>
          </Link>
        </>
      ) : (
        // Area privata
        <Link
          href="/area-privata"
          className={`auth-option area-privata ${showOptions || forcedOpen ? "visible" : ""} right`}
        >
          <i className="bi bi-lock-fill"></i>
          <span className="auth-text">{translations.AREA_PRIVATA || "Area Privata"}</span>
        </Link>
      )}
    </div>
  );
};

export default AuthBtn;
