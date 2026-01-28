// src/Components/GalleriaFoto.jsx
import React, { useState, useEffect, useRef } from "react";
import './css/GalleriaFoto.css';

const GalleriaFoto = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const galleryRef = useRef(null);
  const [translations, setTranslations] = useState({});
  
  const images = [
    "images/home/home-1-thb.jpg",
    "images/home/home-2-thb.jpg",
    "images/home/home-3-thb.jpg",
    "images/home/home-4-thb.jpg",
    "images/home/home-5-thb.jpg",
    "images/home/home-6-thb.jpg",
    "images/home/home-7-thb.jpg",
    "images/home/home-8-thb.jpg",
    "images/home/home-9-thb.jpg",
  ];

  const closeLightbox = () => {
    setSelectedIndex(null);
    document.body.style.overflow = "auto";
  };

  const openLightbox = (index) => {
    setSelectedIndex(index);
    document.body.style.overflow = "hidden";
  };

  // Chiudi lightbox con ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') closeLightbox();
    };
    
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, []);

  // Listener globale per il cambio lingua
  useEffect(() => {
    const handleLangChange = (e) => {
      if (e.detail?.welcomeTranslations) {
        setTranslations(e.detail.welcomeTranslations);
      }
    };

    window.addEventListener("languageChanged", handleLangChange);
    return () => window.removeEventListener("languageChanged", handleLangChange);
  }, []);

  // Pre-carica immagini per animazioni fluide
  useEffect(() => {
    images.forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Navigazione lightbox
  const navigateLightbox = (direction) => {
    setSelectedIndex((prevIndex) => {
      const newIndex = prevIndex + direction;
      if (newIndex < 0) return images.length - 1;
      if (newIndex >= images.length) return 0;
      return newIndex;
    });
  };

  return (
    <section className="py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="galleria-foto-title">
            {translations.foto_title || "Galleria Fotografica"}
          </h2>
          <div className="galleria-foto-lines mx-auto">
            <span></span>
            <span></span>
          </div>
          <p className="galleria-foto-subtitle">
            {translations.foto_subtitle || "Scopri la bellezza della nostra struttura attraverso le immagini"}
          </p>
        </div>

        {/* Galleria Foto */}
        <div className="galleria-foto-container">
          {images.map((src, index) => (
            <div 
              className="galleria-foto-item"
              style={{
                '--delay': `${index * 0.1}s`
              }}
              key={index}
              onClick={() => openLightbox(index)}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="galleria-foto-inner">
                <img
                  src={src}
                  alt={`Casa vacanze - Foto ${index + 1}`}
                  loading="lazy"
                  className="galleria-foto-image"
                />
                <div className="galleria-foto-caption">
                  <div className="galleria-foto-date">{translations.foto_title} {index + 1}</div>
                  <div className="galleria-foto-icon">
                    <i className="bi bi-camera2"></i>
                  </div>
                </div>
                <div className="galleria-foto-shadow"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div 
          className="galleria-foto-lightbox" 
          onClick={(e) => {
            if (e.target.classList.contains('galleria-foto-lightbox')) closeLightbox();
          }}
        >
          <button className="galleria-foto-lightbox-close" onClick={closeLightbox}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          
          <div className="galleria-foto-lightbox-content">
            <img 
              src={images[selectedIndex]} 
              alt={`Casa vacanze - Foto ${selectedIndex + 1}`}
              className="galleria-foto-lightbox-image"
            />
          </div>
          
          {/* Navigazione lightbox */}
          <div className="galleria-foto-lightbox-navigation">
            <button 
              className="galleria-foto-lightbox-btn galleria-foto-lightbox-prev"
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox(-1);
              }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            
            <div className="galleria-foto-lightbox-counter">
              {selectedIndex + 1} / {images.length}
            </div>
            
            <button 
              className="galleria-foto-lightbox-btn galleria-foto-lightbox-next"
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox(1);
              }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default GalleriaFoto;