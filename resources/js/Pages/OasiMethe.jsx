import React, { useState, useEffect, useRef } from 'react';
import Navbar from "../Components/Navbar";
import ModalBooking from "../Components/ModalBooking";
import { Head } from "@inertiajs/react";
import Footer from "../Components/Footer";
import CtaBookingBtn from "../Components/CtaBookingBtn";
import CookieConsent from '../Components/CookieConsent';
import '../Components/css/OasiMethePage.css'

// Import dei file di traduzione
import itOasi from "../../i18n/it/oasiMethe.json";
import enOasi from "../../i18n/en/oasiMethe.json";
import frOasi from "../../i18n/fr/oasiMethe.json";
import deOasi from "../../i18n/de/oasiMethe.json";

const translationsMap = { 
  it: itOasi, 
  en: enOasi, 
  fr: frOasi, 
  de: deOasi
};

const OasiPage = () => {
  const [translations, setTranslations] = useState(translationsMap.it);
  const [currentLocale, setCurrentLocale] = useState("it");
  const [filter, setFilter] = useState('all');
  const [hoveredImage, setHoveredImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState(null);
  const [imagesLoaded, setImagesLoaded] = useState({});
  
  const galleryImages = [
    {
      id: 1,
      category: 'giardino',
      url: '/images/primitivo.jpg', 
      cols: 1
    },
    {
      id: 2,
      category: 'giardino',
      url: '/images/giardino/DSC_9657.jpg',
      cols: 1
    },
    {
      id: 3,
      category: 'piscina',
      url: '/images/home/home-1-thb.jpg', 
      cols: 1
    },
    {
      id: 4,
      category: 'piscina',
      url: '/images/piscina/DSC_7995.jpg', 
      cols: 1
    },
    {
      id: 5,
      category: 'piscina',
      url: '/images/piscina/DSC_8231.jpeg', 
      cols: 1
    },
    {
      id: 6,
      category: 'piscina',
      url: '/images/piscina/DSC_9621.jpeg', 
      cols: 1
    },
    {
      id: 7,
      category: 'piscina',
      url: '/images/piscina/DSC_9622.jpeg', 
      cols: 1
    },
    {
      id: 8,
      category: 'piscina',
      url: '/images/piscina/DSC_9623.jpeg', 
      cols: 1
    },
    {
      id: 9,
      category: 'piscina',
      url: '/images/piscina/DSC_9624.jpeg', 
      cols: 1
    },
    {
      id: 10,
      category: 'piscina',
      url: '/images/piscina/DSC_9620.jpg', 
      cols: 1
    },
    {
      id: 12,
      category: 'piscina',
      url: '/images/piscina/DSC_9566.jpg', 
      cols: 1
    },
    {
      id: 13,
      category: 'piscina',
      url: '/images/piscina/DSC_8300.jpg', 
      cols: 1
    },
    
    {
      id: 14,
      category: 'piscina',
      url: '/images/piscina/DSC_8230.jpg', 
      cols: 1
    },
    {
      id: 15,
      category: 'piscina',
      url: '/images/piscina/DSC_8175.jpg', 
      cols: 1
    },
    {
      id: 16,
      category: 'piscina',
      url: '/images/piscina/374992184.jpg', 
      cols: 1
    },
    {
      id: 17,
      category: 'vigneto',
      url: '/images/sala_nel_vigneto/sala-vigneto.jpeg',
      cols: 1
    },
    {
      id: 18,
      category: 'vigneto',
      url: '/images/sala_nel_vigneto/DSC_2135.jpeg',
      cols: 1
    },
    {
      id: 19,
      category: 'vigneto',
      url: '/images/sala_nel_vigneto/DSC_2134.jpeg',
      cols: 1
    },
  ];

  const categoryTranslations = {
    'giardino': translations.categories.garden,
    'piscina': translations.categories.pool,
    'vigneto': translations.categories.vineyard
  };

  const categories = [
    { id: 'all', label: translations.categories.all, icon: 'fas fa-th' },
    { id: 'giardino', label: translations.categories.garden, icon: 'fas fa-leaf' },
    { id: 'piscina', label: translations.categories.pool, icon: 'fas fa-swimming-pool' },
    { id: 'vigneto', label: translations.categories.vineyard, icon: 'fas fa-wine-glass-alt' },
  ];

  const features = [
    {
      icon: 'bi bi-tree-fill',
      title: translations.features.garden.title,
      description: translations.features.garden.description,
      color: 'var(--color-azzurro)'
    },
    {
      icon: 'fas fa-hot-tub',
      title: translations.features.jacuzzi.title,
      description: translations.features.jacuzzi.description,
      color: 'var(--color-salvia)'
    },
    {
      icon: 'fas fa-swimming-pool',
      title: translations.features.pool.title,
      description: translations.features.pool.description,
      color: 'var(--color-blue-medium)'
    },
    {
      icon: 'fas fa-wine-glass-alt',
      title: translations.features.vineyard.title,
      description: translations.features.vineyard.description,
      color: 'var(--color-sage)'
    }
  ];

  /* =========================
    SEO CONFIG – OASI METHE
  ========================= */
  const baseUrl = "https://www.metheresort.it";
  const pageUrl = `${baseUrl}/oasi-methe`;
  const ogImage = `${baseUrl}/images/home/home-1-thb.jpg`;

  const seoByLocale = {
    it: {
      title: "L'Oasi Methe | Methe Resort",
      description: "Scopri L'Oasi Methe al Methe Resort: piscina, giardino, vigneto e relax immerso nella natura pugliese."
    },
    en: {
      title: "Oasi Methe | Methe Resort",
      description: "Discover Oasi Methe at Methe Resort: pool, garden, vineyard and total relaxation in the heart of Puglia."
    },
    fr: {
      title: "Oasi Methe | Methe Resort",
      description: "Découvrez Oasi Methe au Methe Resort : piscine, jardin, vignoble et détente au cœur de la nature des Pouilles."
    },
    de: {
      title: "Oasi Methe | Methe Resort",
      description: "Entdecken Sie Oasi Methe im Methe Resort: Pool, Garten, Weinberg und Entspannung im Herzen Apuliens."
    }
  };

  const seo = seoByLocale[currentLocale] || seoByLocale.it;

  // SCROLL AUTOMATICO ALL'INIZIO
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    document.body.style.overflow = 'auto';
    document.body.classList.remove('modal-open');
  }, []);

  // Cambio lingua
  const loadTranslations = (locale) => {
    setTranslations(translationsMap[locale] || translationsMap.it);
    setCurrentLocale(locale);
  };

  // Listener per cambio lingua
  useEffect(() => {
    const handleLangChange = (e) => {
      const locale = e.detail?.locale;
      if (locale) {
        loadTranslations(locale);
      }
    };
    
    window.addEventListener("languageChanged", handleLangChange);
    
    return () => {
      window.removeEventListener("languageChanged", handleLangChange);
    };
  }, []);

  const filteredImages = filter === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter);

  const openImageModal = (image) => {
    console.log('Opening modal for image:', image); // Debug log
    setModalImage(image);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');
  };

  const closeImageModal = () => {
    console.log('Closing modal'); // Debug log
    setIsModalOpen(false);
    setModalImage(null);
    document.body.style.overflow = 'auto';
    document.body.classList.remove('modal-open');
  };

  // Navigazione modal
  const navigateModal = (direction) => {
    if (!modalImage) return;
    
    const currentIndex = filteredImages.findIndex(img => img.id === modalImage.id);
    let nextIndex;
    
    if (direction === 'next') {
      nextIndex = (currentIndex + 1) % filteredImages.length;
    } else {
      nextIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    }
    
    console.log('Navigating modal:', direction, 'from', currentIndex, 'to', nextIndex); // Debug log
    setModalImage(filteredImages[nextIndex]);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isModalOpen) return;
      
      console.log('Key pressed:', e.key); // Debug log
      
      if (e.key === 'Escape') {
        closeImageModal();
      } else if (e.key === 'ArrowRight') {
        navigateModal('next');
      } else if (e.key === 'ArrowLeft') {
        navigateModal('prev');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, modalImage]);


  // Gestione errori immagini
  const handleImageError = (imageId, url) => {
    console.log(`Image ${imageId} failed to load: ${url}`);
    setImagesLoaded(prev => ({
      ...prev,
      [imageId]: false
    }));
  };

  const handleImageLoad = (imageId) => {
    console.log(`Image ${imageId} loaded successfully`);
    setImagesLoaded(prev => ({
      ...prev,
      [imageId]: true
    }));
  };

  const getImageUrl = (image) => {
    if (imagesLoaded[image.id] === false && image.fallbackUrl) {
      return image.fallbackUrl;
    }
    return image.url;
  };

  return (
    <div className="oasi-page">
      <Head>
        <title>{seo.title}</title>

        {/* SEO base */}
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={pageUrl} />

        {/* Open Graph */}
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:site_name" content="Methe Resort" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <meta name="twitter:image" content={ogImage} />

        {/* Hreflang */}
        <link rel="alternate" hrefLang="it" href={`${pageUrl}?lang=it`} />
        <link rel="alternate" hrefLang="en" href={`${pageUrl}?lang=en`} />
        <link rel="alternate" hrefLang="fr" href={`${pageUrl}?lang=fr`} />
        <link rel="alternate" hrefLang="de" href={`${pageUrl}?lang=de`} />
        <link rel="alternate" hrefLang="x-default" href={pageUrl} />

        {/* Schema.org */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TouristAttraction",
            "name": "L'Oasi Methe – Methe Agriresort",
            "url": pageUrl,
            "image": ogImage,
            "description": seo.description,
            "containedInPlace": {
              "@type": "Hotel",
              "name": "Methe Resort",
              "url": baseUrl
            },
            "amenityFeature": [
              { "@type": "LocationFeatureSpecification", "name": "Giardino", "value": true },
              { "@type": "LocationFeatureSpecification", "name": "Piscina", "value": true },
              { "@type": "LocationFeatureSpecification", "name": "Vigneto", "value": true },
              { "@type": "LocationFeatureSpecification", "name": "Wi-Fi", "value": true }
            ],
            "address": {
              "@type": "PostalAddress",
              "addressCountry": "IT"
            }
          })}
        </script>
      </Head>
      <Navbar />
      <ModalBooking />
      <CtaBookingBtn />
      <CookieConsent />

      {/* Hero Section - Immagine singola */}
      <section className="oasi-hero">
        <div className="oasi-hero-background">
          <div className="oasi-hero-image-single"
            style={{ 
              backgroundImage: `url(/images/home/home-1-thb.jpg)`
            }}
          />
          <div className="oasi-hero-overlay"></div>
          <div className="oasi-hero-gradient"></div>
        </div>
        
        <div className="oasi-hero-content">
          <div className="container">
            <div className="row">
              <div className="col-lg-8">
                <div className="oasi-hero-badge">
                  <span>{translations.hero.badge}</span>
                </div>
                <h1 className="oasi-hero-title">
                  {translations.hero.title}
                </h1>
                <p className="oasi-hero-subtitle">
                  {translations.hero.subtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sezione Descrittiva */}
      <section className="oasi-description">
        <div className="container">
          <div className="description-grid">
            <div className="description-image-wrapper">
              <div className="description-image-inner">
                <img 
                  src="/images/piscina/DSC_8230.jpg"
                  alt={translations.description.imageAlt}
                  className="description-image-main"
                />
                <div className="image-overlay"></div>
              </div>
            </div>
            
            <div className="description-content-wrapper">
              <div className="description-content">
                <div className="section-label">
                  <span>Methe Agriresort</span>
                </div>
                <h2 className="section-title">
                  {translations.description.title}
                </h2>
                <div className="text-block">
                  <p className="lead">
                    {translations.description.paragraph1}
                  </p>
                  <p>
                    {translations.description.paragraph2}
                  </p>
                  <p>
                    {translations.description.paragraph3}
                  </p>
                </div>
                <div className="description-stats">
                  <div className="stat-item">
                    <span className="stat-number">100%</span>
                    <span className="stat-label">{translations.description.stat1}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">24/7</span>
                    <span className="stat-label">{translations.description.stat2}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">360°</span>
                    <span className="stat-label">{translations.description.stat3}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filtri Galleria */}
      <section className="oasi-filters">
        <div className="container">
          <div className="filters-header">
            <h3 className="filters-title">
              {translations.gallery.viewDetails}
            </h3>
            <div className="oasi-title-underline mb-3" style={{ margin: '0 auto' }}></div>
            <p className="filters-subtitle">
              Esplora le diverse anime della nostra oasi
            </p>
          </div>
          
          <div className="filters-grid">
            {categories.map(category => (
              <button
                key={category.id}
                className={`filter-card ${filter === category.id ? 'active' : ''}`}
                onClick={() => {
                  setFilter(category.id);
                }}
              >
                <div className="filter-icon">
                  <i className={category.icon}></i>
                </div>
                <span className="filter-label">{category.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Galleria Immagini */}
      <section className="oasi-gallery">
        <div className="container">
          <div className="oasi-gallery-grid">
            {filteredImages.map((image) => (
              <div 
                key={image.id} 
                className={`oasi-gallery-item oasi-gallery-item-${image.cols || 1}`}
                onMouseEnter={() => setHoveredImage(image.id)}
                onMouseLeave={() => setHoveredImage(null)}
                onClick={() => {
                  console.log('Image clicked:', image.id); // Debug log
                  openImageModal(image);
                }}
                style={{ cursor: 'pointer' }}
              >
                <div className="oasi-gallery-image-container">
                  <img 
                    src={getImageUrl(image)}
                    alt={image.alt}
                    className="oasi-gallery-image"
                    loading="lazy"
                    onError={() => handleImageError(image.id, image.url)}
                    onLoad={() => handleImageLoad(image.id)}
                  />
                  <div className={`oasi-gallery-overlay ${hoveredImage === image.id ? 'active' : ''}`}>
                    <div className="oasi-overlay-content">
                      <h4 className="oasi-image-title">{image.alt}</h4>
                      <button 
                        className="oasi-view-button"
                        onClick={(e) => {
                          e.stopPropagation();
                          console.log('View button clicked for image:', image.id); // Debug log
                          openImageModal(image);
                        }}
                      >
                        <i className="fas fa-expand"></i>
                        <span>{translations.gallery.expand}</span>
                      </button>
                    </div>
                  </div>
                  <div className="oasi-image-category">
                    <span>{categoryTranslations[image.category] || image.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sezione Caratteristiche */}
      <section className="oasi-features">
        <div className="container">
          <div className="features-header">
            <div className="section-label">
              <span>Eccellenze</span>
            </div>
            <h2 className="section-title">
              {translations.features.title}
            </h2>
            <div className="oasi-title-underline mb-3" style={{ margin: '0 auto' }}></div>
            <p className="section-subtitle">
              {translations.features.subtitle}
            </p>
          </div>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon-wrapper" style={{ '--feature-color': feature.color }}>
                  <div className="feature-icon-backdrop"></div>
                  <i className={feature.icon}></i>
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
                <div className="feature-line"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal per immagine */}
      {isModalOpen && modalImage && (
        <div className="image-modal" onClick={closeImageModal}>
          <div className="modal-backdrop"></div>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <button 
              className="modal-close" 
              onClick={(e) => {
                e.stopPropagation();
                closeImageModal();
              }}
              aria-label="Chiudi modal"
            >
              <i className="fas fa-times"></i>
            </button>
            <button 
              className="modal-nav modal-nav-prev" 
              onClick={(e) => {
                e.stopPropagation();
                navigateModal('prev');
              }}
              aria-label="Immagine precedente"
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            <button 
              className="modal-nav modal-nav-next" 
              onClick={(e) => {
                e.stopPropagation();
                navigateModal('next');
              }}
              aria-label="Immagine successiva"
            >
              <i className="fas fa-chevron-right"></i>
            </button>
            
            <div className="modal-image-wrapper">
              <img 
                src={getImageUrl(modalImage)}
                alt={modalImage.alt}
                className="modal-image"
              />
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default OasiPage;
