import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./css/Testimonies.css";

const Testimonials = () => {
  const [translations, setTranslations] = useState({});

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

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    pauseOnHover: true,
    fade: true,
  };

  const testimonials = Array.from({ length: 9 }, (_, i) => i + 1);

  return (
    <section className="testimony-section">
      <div className="container">
        <div className="section-header text-center">
          <h2>{translations.testimonies_title || "Testimonianze"}</h2>
          <div className="testimonials-lines">
            <span></span>
            <span></span>
          </div>
        </div>

        <Slider {...settings} className="testimonials-slider">
          {testimonials.map((num) => (
            <div key={num} className="testimonial-wrapper">
              <div className="testimonial-card">
                <div className="testimonial-header">
                  <h3>{translations[`testimonial${num}_name`] || ""}</h3>
                  <span className="country">
                    {translations[`testimonial${num}_country`] || ""}
                  </span>
                  <span className="quote-circle">
                    <span className="quote-icon">“</span>
                  </span>
                </div>
              </div>
              <p className="testimonial-text">
                {translations[`testimonial${num}_text`] || ""}
              </p>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Testimonials;
