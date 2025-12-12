import React, { useState, useEffect, useRef } from "react";
import "./css/AuthBtn.css";

const AuthBtn = () => {
  const [showOptions, setShowOptions] = useState(false);
  const [forcedOpen, setForcedOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const wrapperRef = useRef();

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

      {/* Accedi - sopra */}
      <button
        className={`auth-option access ${
          showOptions || forcedOpen ? "visible" : ""
        } top`}
      >
        <i className="bi bi-box-arrow-in-right"></i>
        <span className="auth-text">Accedi</span>
      </button>

      {/* Registrati - a destra */}
      <button
        className={`auth-option register ${
          showOptions || forcedOpen ? "visible" : ""
        } right`}
      >
        <i className="bi bi-person-plus"></i>
        <span className="auth-text">Registrati</span>
      </button>
    </div>
  );
};

export default AuthBtn;
