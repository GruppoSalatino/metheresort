// src/Components/FotoPolaroid.jsx
import React, { useState, useEffect, useRef } from "react";
import './css/FotoPolaroid.css';

const FotoPolaroid = () => {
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

  // Calcola rotazioni casuali ma bilanciate
  const getRotation = (index) => {
    const rotations = [-4, -2, 1, -3, 2, -1, 3, 0, -2];
    return rotations[index % rotations.length];
  };

  // Gestione click fuori dalla lightbox
  const handleLightboxClick = (e) => {
    if (e.target.classList.contains('lightbox') || 
        e.target.classList.contains('lightbox-close')) {
      closeLightbox();
    }
  };

  return (
    <section className="foto-polaroid">
      <div className="polaroid-header text-center">
        <h2 data-i18n="foto_title">{translations.foto_title}</h2>
        <div className="polaroid-lines">
          <span></span>
          <span></span>
        </div>
        <p className="polaroid-subtitle" data-i18n="foto_subtitle">{translations.foto_subtitle}</p>
      </div>

      <div className="polaroid-gallery" ref={galleryRef}>
        {images.map((src, index) => (
          <div 
            className={`polaroid ${hoveredIndex === index ? 'hovered' : ''} ${selectedIndex === index ? 'selected' : ''}`}
            style={{
              '--rotation': `${getRotation(index)}deg`,
              '--delay': `${index * 0.1}s`,
              '--x-pos': `${(index % 3) * 33}%`,
              '--y-pos': `${Math.floor(index / 3) * 40}%`
            }}
            key={index}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            onClick={() => openLightbox(index)}
          >
            <div className="polaroid-inner">
              <img
                src={src}
                alt={`Foto ${index + 1}`}
                loading="lazy"
                className="polaroid-image"
              />
              <div className="polaroid-caption">
                <div className="polaroid-date">2024</div>
                <div className="polaroid-stain">
                  <i className="bi bi-camera2"></i>
                </div>
              </div>
              <div className="polaroid-shadow"></div>
            </div>
            <div className="polaroid-glow"></div>
          </div>
        ))}
        
        {/* Elementi decorativi */}
        <div className="decorative-element decor-1"></div>
        <div className="decorative-element decor-2"></div>
        <div className="decorative-element decor-3"></div>
      </div>

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div 
          className="polaroid-lightbox lightbox" 
          onClick={handleLightboxClick}
        >
          <button className="lightbox-close" onClick={closeLightbox}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          
          <div className="lightbox-content">
            <img 
              src={images[selectedIndex]} 
              alt={`Foto ${selectedIndex + 1}`}
              className="lightbox-image"
            />
          </div>
          
          <div className="lightbox-navigation">
            <button 
              className="nav-btn prev-btn"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((selectedIndex - 1 + images.length) % images.length);
              }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            
            <div className="image-counter">
              {selectedIndex + 1} / {images.length}
            </div>
            
            <button 
              className="nav-btn next-btn"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((selectedIndex + 1) % images.length);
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

export default FotoPolaroid;