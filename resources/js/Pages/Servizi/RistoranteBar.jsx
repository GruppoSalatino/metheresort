import React, { useState, useEffect } from 'react';
import { Head } from "@inertiajs/react";
import Navbar from "../../Components/Navbar";
import ModalBooking from "../../Components/ModalBooking";
import Footer from "../../Components/Footer";
import CtaBookingBtn from "../../Components/CtaBookingBtn";
import './css/RistoranteBarPage.css';

// Import dei file di traduzione
import itServizi from "../../../i18n/it/servizi.json";
import enServizi from "../../../i18n/en/servizi.json";
import frServizi from "../../../i18n/fr/servizi.json";
import deServizi from "../../../i18n/de/servizi.json";

const translationsMap = { it: itServizi, en: enServizi, fr: frServizi, de: deServizi };

const RistoranteBar = () => {
  const [activeMenu, setActiveMenu] = useState('ristorante');
  const [selectedDish, setSelectedDish] = useState(null);
  const [activeGallery, setActiveGallery] = useState(0);
  const [showFullMenu, setShowFullMenu] = useState(false);
  const [translations, setTranslations] = useState(translationsMap.it);
  const [currentLocale, setCurrentLocale] = useState("it");

  // Cambio lingua
  const loadTranslations = (locale) => {
    setTranslations(translationsMap[locale] || translationsMap.it);
    setCurrentLocale(locale);
  };

  useEffect(() => {
    const handleLangChange = (e) => {
      const locale = e.detail?.locale;
      if (locale) {
        loadTranslations(locale);
        // Quando cambia lingua, resetta gli stati
        setSelectedDish(null);
        setActiveGallery(0);
      }
    };
    window.addEventListener("languageChanged", handleLangChange);
    return () => window.removeEventListener("languageChanged", handleLangChange);
  }, []);

  const restaurantImages = [
    {
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      alt: translations.image_alt?.restaurant || "Ristorante interno elegante"
    },
    {
      src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      alt: translations.image_alt?.table || "Tavolo apparecchiato"
    },
    {
      src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      alt: translations.image_alt?.garden || "Vista sul giardino"
    }
  ];

  const barImages = [
    {
      src: "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      alt: translations.image_alt?.bar_lounge || "Bar lounge"
    },
    {
      src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      alt: translations.image_alt?.cocktail_bar || "Cocktail bar"
    },
    {
      src: "https://images.unsplash.com/photo-1536935338788-846bb9981813?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      alt: translations.image_alt?.bar_terrace || "Terrazza bar"
    }
  ];

  return (
    <div className="ristorante-bar-page">
      <Head title={translations.ristorante_page_title || "Methe Resort - Ristorante & Bar"} />
      <Navbar />
      <ModalBooking />
      <CtaBookingBtn />

      {/* Hero Section */}
      <section className="restaurant-hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title mt-5">{translations.ristorante_hero_title || "Gusto & Eleganza"}</h1>
            <p className="hero-subtitle">
              {translations.ristorante_hero_subtitle || "Un viaggio sensoriale tra tradizione culinaria e innovazione, dove ogni piatto racconta una storia di passione e territorio."}
            </p>
            <div className="hero-buttons">
              <button 
                className={`btn-hero ${activeMenu === 'ristorante' ? 'active' : ''}`}
                onClick={() => setActiveMenu('ristorante')}
              >
                <i className="bi bi-egg-fried me-2"></i>
                {translations.ristorante_tab || "Ristorante"}
              </button>
              <button 
                className={`btn-hero ${activeMenu === 'bar' ? 'active' : ''}`}
                onClick={() => setActiveMenu('bar')}
              >
                <i className="bi bi-cup-straw me-2"></i>
                {translations.bar_tab || "Wine & Cocktail Bar"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Sezione Attiva */}
      {activeMenu === 'ristorante' ? (
        <>
          {/* Ristorante Intro */}
          <section className="restaurant-intro py-5">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-lg-6">
                  <div className="intro-content">
                    <h2 className="section-title mb-4">
                      <span className="title-accent">{translations.ristorante_title_accent || "Il nostro"}</span>
                      {translations.ristorante_intro_title || "Ristorante Gourmet"}
                    </h2>
                    <div className="title-underline"></div>
                    <p className="intro-text">
                      {translations.ristorante_intro_text || "Sotto la guida dello Chef Alessandro Rossi, il nostro ristorante celebra la ricchezza del territorio attraverso una cucina che unisce tradizione e creatività. Ingredienti selezionati direttamente dai produttori locali diventano piatti che raccontano la storia della nostra terra."}
                    </p>
                    <div className="chef-signature">
                      <div className="chef-avatar">
                        <i className="bi bi-person-circle"></i>
                      </div>
                      <div>
                        <h5 className="chef-name">{translations.chef_name || "Chef Alessandro Rossi"}</h5>
                        <p className="chef-quote">{translations.chef_quote || "\"La vera cucina nasce dal rispetto per gli ingredienti e dalla passione per i dettagli.\""}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="intro-image">
                    <img 
                      src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80" 
                      alt={translations.image_alt?.chef || "Chef al lavoro"} 
                      className="img-fluid rounded"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Menu Specialità */}
          <section className="menu-section py-5">
            <div className="container">
              <div className="text-center mb-5">
                <h2 className="section-title">{translations.specialita_title || "Le Nostre Specialità"}</h2>
                <div className="title-underline mx-auto"></div>
                <p className="section-subtitle">{translations.specialita_subtitle || "Piatti iconici che rappresentano la filosofia della nostra cucina"}</p>
              </div>

              <div className="row g-4">
                {translations.piatti?.map((dish) => (
                  <div key={dish.id} className="col-md-4">
                    <div 
                      className={`dish-card ${selectedDish === dish.id ? 'selected' : ''}`}
                      onClick={() => setSelectedDish(selectedDish === dish.id ? null : dish.id)}
                    >
                      <div className="dish-badge">{dish.category}</div>
                      <div className="dish-content">
                        <h3 className="dish-name">{dish.name}</h3>
                        <p className="dish-description">{dish.description}</p>
                        <div className="dish-footer">
                          <span className="dish-price">{dish.price}</span>
                          <button className="btn-dish-info">
                            <i className="bi bi-info-circle"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center mt-5">
                <button 
                  className="btn-view-menu"
                  onClick={() => setShowFullMenu(!showFullMenu)}
                >
                  <i className={`bi ${showFullMenu ? 'bi-chevron-up' : 'bi-chevron-down'} me-2`}></i>
                  {showFullMenu 
                    ? translations.menu_hide || "Nascondi Menu Completo" 
                    : translations.menu_show || "Visualizza Menu Completo"
                  }
                </button>
              </div>
            </div>
          </section>

          {/* Esperienza Cena */}
          <section className="dining-experience py-5">
            <div className="container">
              <div className="experience-card">
                <div className="row">
                  {translations.esperienze?.map((experience, index) => (
                    <div key={index} className="col-lg-4">
                      <div className="experience-icon">
                        <i className={`${
                          index === 0 ? 'fa-solid fa-wine-glass' : 
                          index === 1 ? 'bi bi-people' : 
                          'bi bi-stars'
                        }`}></i>
                      </div>
                      <h3 className="experience-title">{experience.title}</h3>
                      <p className="experience-description">
                        {experience.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          {/* Bar Intro */}
          <section className="bar-intro py-5">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-lg-6">
                  <div className="intro-image">
                    <img 
                      src="https://images.unsplash.com/photo-1572116469696-31de0f17cc34?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
                      alt={translations.image_alt?.bar_interior || "Bar interno"} 
                      className="img-fluid rounded"
                    />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="intro-content">
                    <h2 className="section-title mb-4">
                      <span className="title-accent">Il nostro</span>
                      {translations.bar_intro_title || "Wine & Cocktail Bar"}
                    </h2>
                    <div className="title-underline"></div>
                    <p className="intro-text">
                      {translations.bar_intro_text || "Un santuario per gli amanti dei drink raffinati. Il nostro barman Marco Bianchi crea cocktail che raccontano storie, utilizzando ingredienti stagionali e tecniche innovative. La cantina vanta oltre 400 etichette selezionate dai migliori vigneti italiani e internazionali."}
                    </p>
                    <div className="bartender-signature">
                      <div className="bartender-avatar">
                        <i className="bi bi-cup-hot"></i>
                      </div>
                      <div>
                        <h5 className="bartender-name">{translations.barman_name || "Barman Marco Bianchi"}</h5>
                        <p className="bartender-quote">{translations.barman_quote || "\"Un buon cocktail non si beve, si vive. È un'esperienza sensoriale completa.\""}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Signature Cocktails */}
          <section className="cocktails-section py-5">
            <div className="container">
              <div className="text-center mb-5">
                <h2 className="section-title">{translations.cocktails_title || "Cocktail Signature"}</h2>
                <div className="title-underline mx-auto"></div>
                <p className="section-subtitle">{translations.cocktails_subtitle || "Creazioni uniche che riflettono l'arte del nostro bartending"}</p>
              </div>

              <div className="row g-4">
                {translations.cocktails?.map((cocktail) => (
                  <div key={cocktail.id} className="col-md-4">
                    <div className="cocktail-card">
                      <div className="cocktail-header">
                        <h3 className="cocktail-name">{cocktail.name}</h3>
                        <span className="cocktail-price">{cocktail.price}</span>
                      </div>
                      <div className="cocktail-glass">
                        <i className="bi bi-cup me-2"></i>
                        {cocktail.glass}
                      </div>
                      <ul className="cocktail-ingredients">
                        {cocktail.ingredients.map((ingredient, index) => (
                          <li key={index}>
                            <i className="bi bi-check-circle-fill"></i>
                            {ingredient}
                          </li>
                        ))}
                      </ul>
                      <button className="btn-order-cocktail">
                        <i className="bi bi-plus-circle me-2"></i>
                        {translations.order_button || "Ordina al Tavolo"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Wine Selection */}
          <section className="wine-section py-5">
            <div className="container">
              <div className="wine-selection-card">
                <div className="row">
                  <div className="col-lg-6">
                    <div className="wine-content">
                      <h2 className="section-title mb-4">{translations.wine_title || "Selezione Vini"}</h2>
                      <div className="title-underline"></div>
                      <p className="wine-description">
                        {translations.wine_description || "La nostra cantina è una collezione curata che spazia dai grandi classici italiani ai vini emergenti di nicchia. Ogni bottiglia è stata selezionata per raccontare il territorio e l'artigianalità dei vignaioli."}
                      </p>
                      <div className="wine-stats">
                        <div className="stat-item">
                          <div className="stat-number">400+</div>
                          <div className="stat-label">{translations.wine_stats?.labels || "Etichette"}</div>
                        </div>
                        <div className="stat-item">
                          <div className="stat-number">15</div>
                          <div className="stat-label">{translations.wine_stats?.regions || "Regioni Italiane"}</div>
                        </div>
                        <div className="stat-item">
                          <div className="stat-number">8</div>
                          <div className="stat-label">{translations.wine_stats?.countries || "Paesi Esteri"}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="wine-categories">
                      {translations.wine_categories?.map((category, index) => (
                        <div key={index} className="category-item">
                          <i className={`bi ${category.icon}`}></i>
                          <div>
                            <h5>{category.title}</h5>
                            <p className="mb-0">{category.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Galleria */}
      <section className="restaurant-gallery py-5">
        <div className="container">
          <h2 className="section-title text-center mb-5">
            {activeMenu === 'ristorante' 
              ? translations.gallery_ristorante || 'Il Nostro Ristorante'
              : translations.gallery_bar || 'Il Nostro Bar'
            }
          </h2>
          
          <div className="gallery-grid">
            <div className="row g-3">
              {(activeMenu === 'ristorante' ? restaurantImages : barImages).map((image, index) => (
                <div key={index} className="col-md-4">
                  <div 
                    className={`gallery-item ${activeGallery === index ? 'active' : ''}`}
                    onClick={() => setActiveGallery(index)}
                  >
                    <img src={image.src} alt={image.alt} className="img-fluid" />
                    <div className="gallery-overlay">
                      <i className="bi bi-zoom-in"></i>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Prenotazioni & Info */}
      <section className="reservation-section py-5">
        <div className="container">
          <div className="reservation-card">
            <div className="row align-items-center">
              <div className="col-lg-8">
                <div className="reservation-content">
                  <h2 className="reservation-title">{translations.reservation_title || "Prenota la tua Esperienza"}</h2>
                  <p className="reservation-text">
                    {translations.reservation_text || "Sia che desideri una cena romantica, una degustazione di vini o una serata al bar, il nostro team è a disposizione per creare il momento perfetto per te."}
                  </p>
                  <div className="reservation-info">
                    {translations.reservation_info?.map((info, index) => (
                      <div key={index} className="info-item">
                        <i className={`bi ${info.icon}`}></i>
                        <div>
                          <h5>{info.title}</h5>
                          <p className="mb-0">{info.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="reservation-action">
                  <button className="btn-reservation">
                    <i className="bi bi-calendar-check me-2"></i>
                    {translations.buttons?.book_now || "Prenota Ora"}
                  </button>
                  <button className="btn-menu">
                    <i className="bi bi-card-text me-2"></i>
                    {translations.buttons?.view_menu || "Visualizza Menu"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default RistoranteBar;