// pages/Ristorante/MenuCompleto.jsx
import React, { useState, useEffect } from 'react';
import { Head } from "@inertiajs/react";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";
import ModalBooking from "../../Components/ModalBooking";
import CtaBookingBtn from "../../Components/CtaBookingBtn";
import CookieConsent from '../../Components/CookieConsent';
import './css/Menu.css';

// Import dei file di traduzione
import itMenu from "../../../i18n/it/menu.json";
import enMenu from "../../../i18n/en/menu.json";
import frMenu from "../../../i18n/fr/menu.json";
import deMenu from "../../../i18n/de/menu.json";

const translationsMap = { it: itMenu, en: enMenu, fr: frMenu, de: deMenu };

const MenuCompleto = () => {
  const [translations, setTranslations] = useState(translationsMap.it);
  const [currentLocale, setCurrentLocale] = useState("it");

  useEffect(() => {
    const handleLangChange = (e) => {
      const locale = e.detail?.locale;
      if (locale) {
        setTranslations(translationsMap[locale] || translationsMap.it);
        setCurrentLocale(locale);
      }
    };
    window.addEventListener("languageChanged", handleLangChange);
    return () => window.removeEventListener("languageChanged", handleLangChange);
  }, []);

  const menuSections = [
    {
      id: 'stuzzicherie',
      title: translations.stuzzicherie || "Stuzzicherie",
      items: [
        { 
          name: "Il cartoccio della tradizione", 
          englishName: "Traditional fried meal",
          price: "€6", 
          italianDescription: "Pettoline, Polpettine della nonna, verdurine in pastella", 
          englishDescription: "Pettoline, grandma's breadball, battered vegetables" 
        },
        { 
          name: "Friselline con mousse dell'Orto", 
          englishName: "Friselline crispy bread with mousse from vegetables garden",
          price: "€6", 
          italianDescription: "Croccanti bocconcini con gli aromi dell'orto", 
          englishDescription: "Crunchy meal with garden aromas" 
        },
        { 
          name: "Pane burro all'arancia e alici del cantabrico", 
          englishName: "bread, orange butter and Cantabrico anchovies",
          price: "€8", 
          italianDescription: "Tradizionale bruschetta di pane con burro all'arancia, alici del cantabrico, pomodorino semi dry", 
          englishDescription: "Traditional bruschetta with orange butter, Cantabrico anchovies, semi dry tomato" 
        },
        { 
          name: "Il tagliere pugliese", 
          englishName: "Apulian cutting board",
          price: "€12", 
          italianDescription: "Capocollo di Martina, Salame Murgese, fiordilatte, burrata, caciocavallo, taralli", 
          englishDescription: "Typical Apulian cured meats and cheeses with taralli bread" 
        },
      ]
    },
    {
      id: 'antipasti',
      title: translations.antipasti || "Antipasti",
      items: [
        { 
          name: "Sua Maestà La Parmigiana", 
          englishName: "Her Majesty La Parmigiana",
          price: "€8", 
          italianDescription: "Tipica parmigiana pugliese", 
          englishDescription: "Typical Apulian eggplant lasagna" 
        },
        { 
          name: "Il caciocavallo bacia la guancia", 
          englishName: "The caciocavallo kisses the cheek",
          price: "€12", 
          italianDescription: "Guancia di vitello brasata, fonduta di caciocavallo e funghi", 
          englishDescription: "Braised beef cheek, caciocavallo cheese fondue and mushrooms" 
        },
        { 
          name: "Coda di polpo", 
          englishName: "Octopus tail",
          price: "€15", 
          italianDescription: "Polpo alla griglia, patate allo zafferano, cipolla di Acquaviva e gocce di primitivo", 
          englishDescription: "Grilled octopus, saffron potatoes, Acquaviva onion and drops of red wine Primitivo" 
        },
      ]
    },
    {
      id: 'primi',
      title: translations.primi_piatti || "Primi Piatti",
      items: [
        { 
          name: "Intramontabile orecchietta", 
          englishName: "Timeless orecchietta",
          price: "€10", 
          italianDescription: "Orecchiette, cime di rape e mollica di pane fritta", 
          englishDescription: "Orecchiette, turnip tops and fried breadcrumbs" 
        },
        { 
          name: "Cozze e fagioli", 
          englishName: "Mussels and beans",
          price: "€12", 
          italianDescription: "Tubetto Benedetto Cavalieri, cozze in guazzetto e crema di fagioli", 
          englishDescription: "Tubetto pasta Benedetto Cavalieri with mussels stewed and beans soup" 
        },
        { 
          name: "Il panciotto in doppio petto", 
          englishName: "The double-breasted waistcoat",
          price: "€15", 
          italianDescription: "Tortello melanzane e provola, burro salvia e cardoncelli", 
          englishDescription: "Tortello pasta filled with eggplant and provola cheese, sage butter and cardoncelli" 
        },
      ]
    },
    {
      id: 'secondi',
      title: translations.secondi_piatti || "Secondi Piatti",
      items: [
        { 
          name: "La pignata", 
          englishName: "The terracotta pot",
          price: "€12", 
          italianDescription: "Stracotto di cavallino le sue verdure e il suo ristretto", 
          englishDescription: "Over cooked foal, its vegetables and its gravy" 
        },
        { 
          name: "Rosetta e la Zampina", 
          englishName: "Rosette and the story of the zampina sausage",
          price: "€10", 
          italianDescription: "Salsiccia zampina, canestrato pugliese, pomodorino semi dry, melanzane e...", 
          englishDescription: "Zampina sausage, apulian cheese, semi dry tomato, eggplant and..." 
        },
        { 
          name: "Costoletta mon amour", 
          englishName: "Rib lamb mon amour",
          price: "€15", 
          italianDescription: "Costoletta di agnello arrosto, caponatina di verdure al vapore, patate al rosmarino", 
          englishDescription: "Roast lamb chop, steamed vegetables, rosemary potatoes" 
        },
      ]
    },
    {
      id: 'dolci',
      title: translations.dolci || "Dolci",
      items: [
        { 
          name: "Millefoglie di ncartiddati", 
          englishName: "Sheets of Puglia ncartiddati",
          price: "€6", 
          italianDescription: "Croccanti sfoglie al miele e farcite con crema di ricotta e mascarpone", 
          englishDescription: "Crispy sheets with honey filled with a delicious mascarpone and ricotta cheese" 
        },
        { 
          name: "Mandorle e limone", 
          englishName: "Almond and lemon",
          price: "€6", 
          italianDescription: "Cialda croccante di mandorle farcita con sorbetto al limone", 
          englishDescription: "Almond crunchy waffle filled with lemon ice cream" 
        },
        { 
          name: "Borsci tentazioni", 
          englishName: "Borsci temptations",
          price: "€6", 
          italianDescription: "Bignè caramellato, fondente al San Marzano e gelato fiordilatte", 
          englishDescription: "Caramelized cream puffs, San Marzano fondant, and fiordilatte ice cream" 
        },
      ]
    }
  ];

  return (
    <div className="menu-completo-page">
      <Head title={`${translations.menu_completo || "Menu Completo"} - Methe Resort`} />
      <Navbar />
      <ModalBooking />
      <CtaBookingBtn />
      <CookieConsent />
      
      {/* Hero Section */}
      <section className="menu-hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">{translations.menu_completo || "Menu Completo"}</h1>
            <p className="hero-subtitle">
              {translations.menu_hero_subtitle || "Scopri la nostra proposta culinaria, un viaggio tra tradizione e innovazione"}
            </p>
            <div className="hero-buttons mt-4">
              <a 
                href="/menu-pdf/menu_MIRR_Gennaio2026.pdf" 
                className="btn btn-primary me-3"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="bi bi-download me-2"></i>
                {translations.scarica_pdf || "Scarica PDF"}
              </a>
              <a 
                href="/ristorante-bar" 
                className="btn btn-outline-light"
              >
                <i className="bi bi-arrow-left me-2"></i>
                {translations.torna_al_ristorante || "Torna al Ristorante"}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Content */}
      <section className="menu-content py-5">
        <div className="container">
          <div className="menu-header text-center mb-5">
            <div className="restaurant-logo mb-4">
              <h2 className="restaurant-name">Menu Mirr Methe Resort</h2>
              <p className="restaurant-tagline">Methe/Agrirestaurant</p>
            </div>
            <div className="menu-info">
              <p className="menu-season">
                {translations.menu_stagione || "Gennaio 2026"}
              </p>
              <p className="menu-notice">
                {translations.menu_note || "* Per lista allergeni, rivolgersi al personale in sala"}
              </p>
            </div>
          </div>

          {/* Menu Sections */}
          <div className="menu-sections">
            {menuSections.map((section) => (
              <div key={section.id} className="menu-section mb-5" id={section.id}>
                <h2 className="section-title text-center mb-4">
                  <span className="title-decoration"></span>
                  {section.title}
                  <span className="title-decoration"></span>
                </h2>
                
                <div className="row">
                  {section.items.map((item, index) => (
                    <div key={index} className="col-xxl-6 col-xl-6 col-lg-6 col-md-12 col-sm-12 mb-4">
                      <div className="menu-item-card h-100">
                        <div className="menu-item-header">
                          <div className="flex-grow-1">
                            <h3 className="item-name">{item.name}</h3>
                            <p className="item-english-name">{item.englishName}</p>
                          </div>
                          <span className="item-price">{item.price}</span>
                        </div>
                        <div className="menu-item-descriptions">
                          <p className="item-italian-description">{item.italianDescription}</p>
                          <p className="item-english-description">{item.englishDescription}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Menu Footer */}
          <div className="menu-footer text-center mt-5 pt-5 border-top">
            <div className="allergen-info mb-4">
              <p className="text-muted">
                <i className="bi bi-exclamation-triangle me-2"></i>
                {translations.allergen_info || "Per lista completa degli allergeni, contattare il personale di sala."}
              </p>
            </div>
            
            <div className="contact-info">
              <h4 className="footer-title mb-3">{translations.contatti || "Contatti"}</h4>
              <p className="contact-details">
                <i className="bi bi-geo-alt me-2"></i>
                Methe Resort - Via Enrico Galvaligi, 74020 Lizzano (TA)
              </p>
              <p className="contact-details">
                <i className="bi bi-telephone me-2"></i>
                +39 327 375 2236
              </p>
              <p className="contact-details">
                <i className="bi bi-envelope me-2"></i>
                info@metheresort.com
              </p>
              <p className="contact-details">
                <i className="bi bi-clock me-2"></i>
                {translations.orari || "Aperto tutti i giorni: 12:00 - 15:00 | 19:00 - 23:00"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MenuCompleto;