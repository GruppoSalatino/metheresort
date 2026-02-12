import React, { useState, useEffect } from 'react';
import { Head } from "@inertiajs/react";
import Navbar from "../Components/Navbar";
import '../Components/css/PrivacyPolicy.css';

// Import dei file di traduzione
import itLegal from "../../i18n/it/legal.json";
import enLegal from "../../i18n/en/legal.json";
import frLegal from "../../i18n/fr/legal.json";
import deLegal from "../../i18n/de/legal.json";

const translationsMap = {
  it: itLegal,
  en: enLegal,
  fr: frLegal,
  de: deLegal
};

const PrivacyPolicy = () => {
  const [translations, setTranslations] = useState(translationsMap.it);
  const [currentLocale, setCurrentLocale] = useState("it");
  const [activeSection, setActiveSection] = useState('overview');

  /* =========================
    SEO CONFIG – PRIVACY POLICY
  ========================= */
  const baseUrl = "http://test.metheresort.it";
  const pageUrl = `${baseUrl}/privacy-policy`;
  const ogImage = `${baseUrl}/images/home/home-1-thb.jpg`;

  const seoByLocale = {
    it: {
      title: "Privacy Policy | Methe Resort",
      description: "Informativa sulla privacy del Methe Resort. Scopri come trattiamo i tuoi dati personali nel rispetto del GDPR."
    },
    en: {
      title: "Privacy Policy | Methe Resort",
      description: "Methe Resort Privacy Policy. Learn how we process your personal data in compliance with GDPR."
    },
    fr: {
      title: "Politique de Confidentialité | Methe Resort",
      description: "Politique de confidentialité du Methe Resort. Découvrez comment nous traitons vos données personnelles conformément au RGPD."
    },
    de: {
      title: "Datenschutzerklärung | Methe Resort",
      description: "Datenschutzerklärung des Methe Resort. Erfahren Sie, wie wir Ihre personenbezogenen Daten gemäß der DSGVO verarbeiten."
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

  const sections = translations.privacy?.sections || [
    { id: 'overview', title: 'Panoramica' },
    { id: 'data-collection', title: 'Raccolta Dati' },
    { id: 'data-usage', title: 'Utilizzo Dati' },
    { id: 'cookies', title: 'Cookie' },
    { id: 'rights', title: 'I Tuoi Diritti' },
  ];

  return (
    <div className="privacy-policy-container">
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
            "@type": "WebPage",
            "name": seo.title,
            "url": pageUrl,
            "description": seo.description,
            "isPartOf": {
              "@type": "Hotel",
              "name": "Methe Resort",
              "url": baseUrl
            },
            "inLanguage": currentLocale,
            "about": {
              "@type": "Thing",
              "name": "Privacy Policy",
              "description": "Informativa sul trattamento dei dati personali"
            }
          })}
        </script>
      </Head>
      <Navbar />

      <div className="container py-5 mt-5">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="privacy-title">{translations.privacy?.title || "Privacy Policy"}</h1>
          <p className="privacy-subtitle">
            {translations.privacy?.lastUpdate || "Ultimo aggiornamento"}: {new Date().toLocaleDateString('it-IT')}
          </p>
          <div className="divider"></div>
        </div>

        <div className="row">
          {/* Sidebar Navigation - Desktop */}
          <div className="col-lg-3 d-none d-lg-block">
            <div className="privacy-sidebar">
              <h5 className="sidebar-title">{translations.privacy?.navigation || "In questa pagina"}</h5>
              <ul className="nav flex-column">
                {sections.map((section) => (
                  <li key={section.id} className="nav-item">
                    <button
                      className={`nav-link ${activeSection === section.id ? 'active' : ''}`}
                      onClick={() => setActiveSection(section.id)}
                    >
                      {section.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Content */}
          <div className="col-lg-9">
            <div className="privacy-content">
              {/* Overview Section */}
              {activeSection === 'overview' && (
                <div className="section-content">
                  <h2 className="section-title">{translations.privacy?.overview?.title || "Panoramica della Privacy"}</h2>
                  <p className="section-text">
                    {translations.privacy?.overview?.description || 
                      "Methe Resort si impegna a proteggere la tua privacy. Questa policy descrive come raccogliamo, utilizziamo e proteggiamo le tue informazioni personali quando visiti il nostro sito web."}
                  </p>
                  <div className="info-card">
                    <h5>{translations.privacy?.overview?.keyInfo || "Informativa Chiave"}</h5>
                    <ul>
                      {translations.privacy?.overview?.items ? (
                        translations.privacy.overview.items.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))
                      ) : (
                        <>
                          <li>Raccogliamo solo i dati necessari per migliorare la tua esperienza</li>
                          <li>Non condividiamo i tuoi dati con terze parti senza il tuo consenso</li>
                          <li>Implementiamo misure di sicurezza avanzate</li>
                          <li>Rispettiamo tutti i diritti GDPR</li>
                        </>
                      )}
                    </ul>
                  </div>
                </div>
              )}

              {/* Data Collection Section */}
              {activeSection === 'data-collection' && (
                <div className="section-content">
                  <h2 className="section-title">{translations.privacy?.dataCollection?.title || "Raccolta Dati"}</h2>
                  <p className="section-text">
                    {translations.privacy?.dataCollection?.description || 
                      "Raccogliamo diverse tipologie di informazioni per fornirti i nostri servizi:"}
                  </p>
                  
                  <div className="data-types mt-4">
                    <div className="row">
                      <div className="col-md-6 mb-4">
                        <div className="data-card">
                          <h5>{translations.privacy?.dataCollection?.personalData?.title || "Dati Personali"}</h5>
                          <ul>
                            {translations.privacy?.dataCollection?.personalData?.items ? (
                              translations.privacy.dataCollection.personalData.items.map((item, index) => (
                                <li key={index}>{item}</li>
                              ))
                            ) : (
                              <>
                                <li>Nome e cognome</li>
                                <li>Indirizzo email</li>
                                <li>Numero di telefono</li>
                                <li>Indirizzo</li>
                              </>
                            )}
                          </ul>
                        </div>
                      </div>
                      <div className="col-md-6 mb-4">
                        <div className="data-card">
                          <h5>{translations.privacy?.dataCollection?.technicalData?.title || "Dati Tecnici"}</h5>
                          <ul>
                            {translations.privacy?.dataCollection?.technicalData?.items ? (
                              translations.privacy.dataCollection.technicalData.items.map((item, index) => (
                                <li key={index}>{item}</li>
                              ))
                            ) : (
                              <>
                                <li>Indirizzo IP</li>
                                <li>Tipo di browser</li>
                                <li>Dispositivo utilizzato</li>
                                <li>Dati di navigazione</li>
                              </>
                            )}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Data Usage Section */}
              {activeSection === 'data-usage' && (
                <div className="section-content">
                  <h2 className="section-title">{translations.privacy?.dataUsage?.title || "Utilizzo dei Dati"}</h2>
                  <p className="section-text">
                    {translations.privacy?.dataUsage?.description || 
                      "Utilizziamo i tuoi dati per le seguenti finalità:"}
                  </p>
                  
                  <div className="usage-list">
                    {translations.privacy?.dataUsage?.items ? (
                      translations.privacy.dataUsage.items.map((item, index) => (
                        <div key={index} className="usage-item">
                          <span className="usage-number">{String(index + 1).padStart(2, '0')}</span>
                          <div>
                            <h5>{item.title}</h5>
                            <p>{item.description}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <>
                        <div className="usage-item">
                          <span className="usage-number">01</span>
                          <div>
                            <h5>Fornire i nostri servizi</h5>
                            <p>Gestire prenotazioni e richieste di informazioni</p>
                          </div>
                        </div>
                        <div className="usage-item">
                          <span className="usage-number">02</span>
                          <div>
                            <h5>Migliorare l'esperienza utente</h5>
                            <p>Personalizzare contenuti e suggerimenti</p>
                          </div>
                        </div>
                        <div className="usage-item">
                          <span className="usage-number">03</span>
                          <div>
                            <h5>Comunicazioni</h5>
                            <p>Inviare aggiornamenti e newsletter (solo con consenso)</p>
                          </div>
                        </div>
                        <div className="usage-item">
                          <span className="usage-number">04</span>
                          <div>
                            <h5>Sicurezza</h5>
                            <p>Proteggere il sito e prevenire frodi</p>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* Cookies Section */}
              {activeSection === 'cookies' && (
                <div className="section-content">
                  <h2 className="section-title">{translations.privacy?.cookies?.title || "Gestione Cookie"}</h2>
                  <p className="section-text">
                    {translations.privacy?.cookies?.description || 
                      "Utilizziamo cookie per migliorare la tua esperienza di navigazione."}
                  </p>
                  
                  <div className="cookies-table mt-4">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>{translations.privacy?.cookies?.table?.type || "Tipo"}</th>
                          <th>{translations.privacy?.cookies?.table?.purpose || "Scopo"}</th>
                          <th>{translations.privacy?.cookies?.table?.duration || "Durata"}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {translations.privacy?.cookies?.items ? (
                          translations.privacy.cookies.items.map((cookie, index) => (
                            <tr key={index}>
                              <td>{cookie.type}</td>
                              <td>{cookie.purpose}</td>
                              <td>{cookie.duration}</td>
                            </tr>
                          ))
                        ) : (
                          <>
                            <tr>
                              <td>Essenziali</td>
                              <td>Funzionalità base del sito</td>
                              <td>Sessione</td>
                            </tr>
                            <tr>
                              <td>Preferenze</td>
                              <td>Memorizzare impostazioni</td>
                              <td>30 giorni</td>
                            </tr>
                            <tr>
                              <td>Statistiche</td>
                              <td>Analisi traffico</td>
                              <td>2 anni</td>
                            </tr>
                            <tr>
                              <td>Marketing</td>
                              <td>Pubblicità personalizzata</td>
                              <td>1 anno</td>
                            </tr>
                          </>
                        )}
                      </tbody>
                    </table>
                  </div>
                  
                  <div className="cookie-controls mt-4">
                    <h5>{translations.privacy?.cookies?.preferences || "Gestisci le tue preferenze"}</h5>
                    <div className="controls-group">
                      <button type="button" className="btn btn-outline">
                        {translations.privacy?.cookies?.acceptAll || "Accetta tutti"}
                      </button>
                      <button type="button" className="btn btn-outline">
                        {translations.privacy?.cookies?.customize || "Personalizza"}
                      </button>
                      <button type="button" className="btn btn-outline">
                        {translations.privacy?.cookies?.rejectAll || "Rifiuta tutti"}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Rights Section */}
              {activeSection === 'rights' && (
                <div className="section-content">
                  <h2 className="section-title">{translations.privacy?.rights?.title || "I Tuoi Diritti GDPR"}</h2>
                  <p className="section-text">
                    {translations.privacy?.rights?.description || 
                      "In conformità con il GDPR, hai i seguenti diritti:"}
                  </p>
                  
                  <div className="rights-grid mt-4">
                    <div className="row">
                      {translations.privacy?.rights?.items ? (
                        translations.privacy.rights.items.map((right, index) => (
                          <div key={index} className="col-md-6 mb-3">
                            <div className="right-card">
                              <h5>{right.title}</h5>
                              <p>{right.description}</p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <>
                          <div className="col-md-6 mb-3">
                            <div className="right-card">
                              <h5>Diritto di accesso</h5>
                              <p>Ottenere copia dei tuoi dati personali</p>
                            </div>
                          </div>
                          <div className="col-md-6 mb-3">
                            <div className="right-card">
                              <h5>Diritto di rettifica</h5>
                              <p>Correggere dati inesatti o incompleti</p>
                            </div>
                          </div>
                          <div className="col-md-6 mb-3">
                            <div className="right-card">
                              <h5>Diritto alla cancellazione</h5>
                              <p>Richiedere l'eliminazione dei tuoi dati</p>
                            </div>
                          </div>
                          <div className="col-md-6 mb-3">
                            <div className="right-card">
                              <h5>Diritto di opposizione</h5>
                              <p>Opporti al trattamento per marketing</p>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                  
                  <div className="contact-info mt-5">
                    <h5>{translations.privacy?.rights?.contactTitle || "Contatti per la Privacy"}</h5>
                    <p>
                      {translations.privacy?.rights?.contactDescription || 
                        "Per esercitare i tuoi diritti o per domande sulla privacy:"}<br />
                      <span>Email: {translations.privacy?.rights?.contactEmail || "privacy@metheresort.it"}</span><br />
                      <span>Telefono: {translations.privacy?.rights?.contactPhone || "+39 123 456 7890"}</span>
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="col-12 d-lg-none mt-4">
            <div className="mobile-nav">
              <select 
                className="form-select"
                value={activeSection}
                onChange={(e) => setActiveSection(e.target.value)}
              >
                {sections.map((section) => (
                  <option key={section.id} value={section.id}>
                    {section.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="policy-update">
            {translations.privacy?.footer || 
              "Questa policy può essere aggiornata periodicamente. Ti invitiamo a consultarla regolarmente."}
          </p>
          <button className="btn btn-outline mt-3" onClick={() => window.print()}>
            {translations.privacy?.printButton || "Stampa Policy"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;