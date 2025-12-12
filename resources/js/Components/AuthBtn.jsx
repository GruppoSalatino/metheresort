import React, { useState, useEffect, useRef } from "react";
import "./css/AuthBtn.css";

const AuthBtn = () => {
  const [showOptions, setShowOptions] = useState(false);
  const [forcedOpen, setForcedOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // nuovo stato
  const wrapperRef = useRef();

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

  // Rileva dispositivo mobile/tablet
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Chiudi i bottoni se clicchi fuori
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
    if (isMobile) {
      setShowOptions(!showOptions);
    } else {
      setForcedOpen(!forcedOpen);
    }
  };

  // Simula login/registrazione (puoi collegare alla tua logica reale)
  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => setIsLoggedIn(false);

  return (
    <div
      className="auth-wrapper"
      ref={wrapperRef}
      onMouseEnter={() => !forcedOpen && !isMobile && setShowOptions(true)}
      onMouseLeave={() => !forcedOpen && !isMobile && setShowOptions(false)}
    >
      <button className="auth-floating" onClick={toggleOptions}>
        <i className="bi bi-person-fill" style={{ fontSize: "24px" }}></i>
      </button>

      {!isLoggedIn ? (
        <>
          {/* Accedi - sopra */}
          <button
            className={`auth-option access ${
              showOptions || forcedOpen ? "visible" : ""
            } top`}
            onClick={handleLogin} // esempio click login
          >
            <i className="bi bi-box-arrow-in-right"></i>
            <span className="auth-text">{translations.LOGIN}</span>
          </button>

          {/* Registrati - a destra */}
          <button
            className={`auth-option register ${
              showOptions || forcedOpen ? "visible" : ""
            } right`}
            onClick={handleLogin} // esempio click registrati
          >
            <i className="bi bi-person-plus"></i>
            <span className="auth-text">{translations.REGISTER}</span>
          </button>
        </>
      ) : (
        /* Area Privata */
        <button
          className={`auth-option area-privata ${
            showOptions || forcedOpen ? "visible" : ""
          } right`} // puoi decidere top o right
        >
          <i className="bi bi-lock-fill"></i>
          <span className="auth-text">{translations.AREA_PRIVATA}</span>
        </button>
      )}
    </div>
  );
};

export default AuthBtn;
