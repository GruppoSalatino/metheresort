// src/Components/FotoSlider.jsx
import React, { useEffect, useRef } from "react";
import './css/FotoSlider.css';

const FotoSlider = () => {
  const sliderContainerRef = useRef(null);
  const mainSliderRef = useRef(null);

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

  // Duplica per effetto infinito
  const imagesDuplicated = [...images, ...images, ...images];

  useEffect(() => {
    const sliderContainer = sliderContainerRef.current;
    const mainSlider = mainSliderRef.current;

    let currentPosition = 0;
    let animationId = null;
    let isPaused = false;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartPosition = 0;
    let velocity = 0;
    let lastTime = 0;
    let lastPosition = 0;

    // Variabili touch
    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartTime = 0;
    let isClick = true;

    const slideWidth = 260 + 20;
    const totalSlides = images.length;
    const totalWidth = slideWidth * totalSlides;

    const getSpeed = () => {
      const width = window.innerWidth;
      if (width >= 2560) return 0.3;
      if (width >= 1920) return 0.4;
      if (width >= 1440) return 0.5;
      if (width >= 1024) return 0.6;
      return 0.8;
    };

    let speed = getSpeed();
    window.addEventListener("resize", () => {
      speed = getSpeed();
    });

    const updateSliderPosition = () => {
      mainSlider.style.transform = `translateX(${currentPosition}px)`;
      const cloneSlider = sliderContainer.querySelector(".clone");
      if (cloneSlider) {
        cloneSlider.style.transform = `translateX(${currentPosition + totalWidth}px)`;
      }
    };

    const animateSlider = (timestamp) => {
      if (!lastTime) lastTime = timestamp;
      const deltaTime = timestamp - lastTime;
      lastTime = timestamp;

      if (!isPaused && !isDragging) {
        currentPosition -= speed;

        if (Math.abs(currentPosition) >= totalWidth) {
          currentPosition = 0;
        }

        updateSliderPosition();
      } else if (isDragging) {
        if (Math.abs(velocity) > 0.01) {
          currentPosition += velocity;
          velocity *= 0.95;
          updateSliderPosition();
        }
      }

      animationId = requestAnimationFrame(animateSlider);
    };

    // Clona slider per effetto infinito
    const clone = mainSlider.cloneNode(true);
    clone.classList.add("clone");
    sliderContainer.appendChild(clone);

    requestAnimationFrame(animateSlider);

    sliderContainer.addEventListener("mouseenter", () => {
      isPaused = true;
    });
    sliderContainer.addEventListener("mouseleave", () => {
      isPaused = false;
    });

    // Funzioni Lightbox
    const openLightbox = (src) => {
      const lightbox = document.getElementById("lightbox");
      const lightboxImage = document.getElementById("lightboxImage");
      if (lightbox && lightboxImage) {
        lightboxImage.src = src;
        lightbox.style.display = "flex";
        document.body.style.overflow = "hidden";
      }
    };

    const closeLightbox = (event) => {
      if (event) {
        event.stopPropagation();
        if (
          event.target.classList.contains("lightbox") ||
          event.target.classList.contains("lightbox-close")
        ) {
          const lightbox = document.getElementById("lightbox");
          if (lightbox) {
            lightbox.style.display = "none";
            document.body.style.overflow = "auto";
          }
        }
      } else {
        const lightbox = document.getElementById("lightbox");
        if (lightbox) {
          lightbox.style.display = "none";
          document.body.style.overflow = "auto";
        }
      }
    };

    window.openLightbox = openLightbox;
    window.closeLightbox = closeLightbox;

    // Click diretto sulle slide
    const fotoSlides = mainSlider.querySelectorAll(".foto-slide");
    fotoSlides.forEach((slide) => {
      slide.addEventListener("click", () => {
        if (!isDragging) {
          const imageSrc = slide.getAttribute("data-image-src");
          if (imageSrc) openLightbox(imageSrc);
        }
      });
    });

    // ESC chiude lightbox
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section className="foto-slider">
      <div className="slider-header text-center">
        <h2 data-i18n="foto_title">{/* Trattamento i18n se serve */}Foto</h2>
        <div className="foto-lines">
          <span></span>
          <span></span>
        </div>
      </div>

      <div className="slider-container" id="sliderContainer" ref={sliderContainerRef}>
        <div className="slider-wrapper-infinite" id="mainSlider" ref={mainSliderRef}>
          {imagesDuplicated.map((src, index) => (
            <div
              className="foto-slide"
              key={index}
              data-image-src={src}
            >
              <img
                src={src}
                alt={`Foto ${index % images.length + 1}`}
                loading="lazy"
              />
              <div className="overlay">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="40"
                  height="40"
                  fill="#fff"
                  className="bi bi-card-image"
                  viewBox="0 0 16 16"
                >
                  <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0" />
                  <path d="M1.5 2A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2zm13 1a.5.5 0 0 1 .5.5v6l-3.775-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12v.54L1 12.5v-9a.5.5 0 0 1 .5-.5z" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="lightbox" id="lightbox" onClick={(e) => window.closeLightbox(e)} style={{ display: "none" }}>
        <button className="lightbox-close" onClick={(e) => window.closeLightbox(e)}>×</button>
        <img id="lightboxImage" src="" alt="Lightbox" onClick={(e) => e.stopPropagation()} />
      </div>
    </section>
  );
};

export default FotoSlider;
