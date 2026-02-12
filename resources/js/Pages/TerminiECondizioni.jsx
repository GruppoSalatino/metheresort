import React, { useState, useEffect } from 'react';
import { Head } from "@inertiajs/react";
import Navbar from "../Components/Navbar";
import '../Components/css/TerminiECondizioni.css';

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

const TermsConditions = () => {
  const [translations, setTranslations] = useState(translationsMap.it);
  const [currentLocale, setCurrentLocale] = useState("it");
  const [activeSection, setActiveSection] = useState('intro');
  const [accepted, setAccepted] = useState(false);

  /* =========================
    SEO CONFIG – TERMINI E CONDIZIONI
  ========================= */
  const baseUrl = "http://test.metheresort.it";
  const pageUrl = `${baseUrl}/termini-condizioni`;
  const ogImage = `${baseUrl}/images/home/home-1-thb.jpg`;

  const seoByLocale = {
    it: {
      title: "Termini e Condizioni | Methe Resort",
      description: "Termini e condizioni di prenotazione del Methe Resort. Leggi le politiche di cancellazione, pagamenti e regole del soggiorno."
    },
    en: {
      title: "Terms and Conditions | Methe Resort",
      description: "Methe Resort booking terms and conditions. Read our cancellation policies, payments and stay rules."
    },
    fr: {
      title: "Conditions Générales | Methe Resort",
      description: "Conditions générales de réservation du Methe Resort. Lisez nos politiques d'annulation, de paiement et les règles du séjour."
    },
    de: {
      title: "Allgemeine Geschäftsbedingungen | Methe Resort",
      description: "Buchungsbedingungen des Methe Resort. Lesen Sie unsere Stornierungsbedingungen, Zahlungsmodalitäten und Aufenthaltsregeln."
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

  const tableOfContents = translations.terms?.sections || [
    { id: 'intro', title: '1. Introduzione' },
    { id: 'bookings', title: '2. Prenotazioni e Conferme' },
    { id: 'payments', title: '3. Pagamenti e Depositi' },
    { id: 'cancellation', title: '4. Cancellazioni e Modifiche' },
    { id: 'stay', title: '5. Durante il Soggiorno' },
    { id: 'liability', title: '6. Responsabilità' },
    { id: 'privacy', title: '7. Privacy e Dati' },
    { id: 'changes', title: '8. Modifiche ai Termini' },
    { id: 'governing', title: '9. Legge Applicabile' },
  ];

  return (
    <div className="terms-container">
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
              "name": "Terms and Conditions",
              "description": "Condizioni generali di prenotazione e soggiorno"
            }
          })}
        </script>
      </Head>
      <Navbar />

      <div className="container py-5 mt-5">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="resort-header">
            <h1 className="terms-title">{translations.terms?.title || "Termini e Condizioni"}</h1>
            <p className="resort-subtitle">Methe Resort</p>
          </div>
          <div className="divider"></div>
          <p className="terms-update">
            {translations.terms?.lastUpdate || "Effettivo dal"}: {new Date().toLocaleDateString('it-IT')}
          </p>
        </div>

        <div className="row">
          {/* Quick Navigation */}
          <div className="col-lg-3">
            <div className="terms-sidebar">
              <div className="sidebar-header">
                <h5>{translations.terms?.navigation || "Indice"}</h5>
              </div>
              
              <div className="toc-list">
                {tableOfContents.map((item) => (
                  <button
                    key={item.id}
                    className={`toc-item ${activeSection === item.id ? 'active' : ''}`}
                    onClick={() => setActiveSection(item.id)}
                  >
                    <span className="toc-number">{item.title.split('.')[0]}.</span>
                    <span className="toc-title">{item.title.split('. ')[1] || item.title.split(' ').slice(1).join(' ')}</span>
                  </button>
                ))}
              </div>

              <div className="quick-stats">
                <div className="stat-item">
                  <div className="stat-value">24h</div>
                  <div className="stat-label">{translations.terms?.stats?.modifications || "Modifiche"}</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">72h</div>
                  <div className="stat-label">{translations.terms?.stats?.cancellation || "Cancellazione"}</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">18+</div>
                  <div className="stat-label">{translations.terms?.stats?.checkin || "Check-in"}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="col-lg-9">
            <div className="terms-content">
              {/* Introduction */}
              {activeSection === 'intro' && (
                <div className="section-content">
                  <div className="section-header">
                    <h2 className="section-title">{translations.terms?.intro?.title || "1. Introduzione"}</h2>
                  </div>
                  
                  <div className="welcome-note">
                    <p>{translations.terms?.intro?.welcome || "Benvenuto al Methe Resort. Questi termini regolano la tua prenotazione e il tuo soggiorno."}</p>
                  </div>

                  <div className="terms-summary">
                    <h5>{translations.terms?.intro?.summary || "In sintesi:"}</h5>
                    <div className="row mt-4">
                      <div className="col-md-4">
                        <div className="summary-card">
                          <h6>{translations.terms?.intro?.cards?.rates || "Tariffe e Pagamenti"}</h6>
                          <p>{translations.terms?.intro?.cards?.ratesDesc || "Politiche di prezzo, depositi e metodi di pagamento"}</p>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="summary-card">
                          <h6>{translations.terms?.intro?.cards?.modifications || "Modifiche"}</h6>
                          <p>{translations.terms?.intro?.cards?.modificationsDesc || "Come modificare o cancellare la tua prenotazione"}</p>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="summary-card">
                          <h6>{translations.terms?.intro?.cards?.rules || "Regole"}</h6>
                          <p>{translations.terms?.intro?.cards?.rulesDesc || "Linee guida per il tuo soggiorno"}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="important-notice">
                    <p>
                      {translations.terms?.intro?.notice || 
                        "Procedendo con la prenotazione, dichiari di avere almeno 18 anni e di accettare integralmente questi termini e condizioni."}
                    </p>
                  </div>
                </div>
              )}

              {/* Bookings */}
              {activeSection === 'bookings' && (
                <div className="section-content">
                  <div className="section-header">
                    <h2 className="section-title">{translations.terms?.bookings?.title || "2. Prenotazioni e Conferme"}</h2>
                  </div>

                  <div className="booking-process">
                    <div className="process-step">
                      <div className="step-number">1</div>
                      <div className="step-content">
                        <h5>{translations.terms?.bookings?.steps?.request || "Richiesta"}</h5>
                        <p>{translations.terms?.bookings?.steps?.requestDesc || "Completa il modulo online. Riceverai una email di conferma immediata."}</p>
                      </div>
                    </div>
                    <div className="process-step">
                      <div className="step-number">2</div>
                      <div className="step-content">
                        <h5>{translations.terms?.bookings?.steps?.verification || "Verifica"}</h5>
                        <p>{translations.terms?.bookings?.steps?.verificationDesc || "Il sistema verifica la disponibilità in tempo reale."}</p>
                      </div>
                    </div>
                    <div className="process-step">
                      <div className="step-number">3</div>
                      <div className="step-content">
                        <h5>{translations.terms?.bookings?.steps?.confirmation || "Conferma"}</h5>
                        <p>{translations.terms?.bookings?.steps?.confirmationDesc || "La prenotazione è confermata dopo il pagamento del deposito."}</p>
                      </div>
                    </div>
                  </div>

                  <div className="requirements-card">
                    <h5>{translations.terms?.bookings?.requirements?.title || "Requisiti"}</h5>
                    <div className="row">
                      <div className="col-md-6">
                        <ul>
                          {translations.terms?.bookings?.requirements?.left ? (
                            translations.terms.bookings.requirements.left.map((item, index) => (
                              <li key={index}>{item}</li>
                            ))
                          ) : (
                            <>
                              <li>Età minima: 18 anni</li>
                              <li>Documento d'identità</li>
                              <li>Carta di credito per garanzia</li>
                            </>
                          )}
                        </ul>
                      </div>
                      <div className="col-md-6">
                        <ul>
                          {translations.terms?.bookings?.requirements?.right ? (
                            translations.terms.bookings.requirements.right.map((item, index) => (
                              <li key={index}>{item}</li>
                            ))
                          ) : (
                            <>
                              <li>Check-in: 14:00 - 20:00</li>
                              <li>Check-out: entro 11:00</li>
                              <li>Ospiti extra: da segnalare</li>
                            </>
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Payments */}
              {activeSection === 'payments' && (
                <div className="section-content">
                  <div className="section-header">
                    <h2 className="section-title">{translations.terms?.payments?.title || "3. Pagamenti e Depositi"}</h2>
                  </div>

                  <div className="payment-grid">
                    <div className="row">
                      <div className="col-md-6">
                        <div className="payment-card">
                          <h5>{translations.terms?.payments?.deposit?.title || "Deposito"}</h5>
                          <ul>
                            {translations.terms?.payments?.deposit?.items ? (
                              translations.terms.payments.deposit.items.map((item, index) => (
                                <li key={index}>{item}</li>
                              ))
                            ) : (
                              <>
                                <li>30% del totale alla prenotazione</li>
                                <li>Pagamento online</li>
                                <li>Ricevuta immediata</li>
                              </>
                            )}
                          </ul>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="payment-card">
                          <h5>{translations.terms?.payments?.balance?.title || "Saldo"}</h5>
                          <ul>
                            {translations.terms?.payments?.balance?.items ? (
                              translations.terms.payments.balance.items.map((item, index) => (
                                <li key={index}>{item}</li>
                              ))
                            ) : (
                              <>
                                <li>70% all'arrivo</li>
                                <li>Carte di credito/debito</li>
                                <li>Contanti accettati</li>
                              </>
                            )}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="accepted-methods">
                    <h5>{translations.terms?.payments?.methods || "Metodi di Pagamento"}</h5>
                    <div className="methods-list">
                      {translations.terms?.payments?.methodList ? (
                        translations.terms.payments.methodList.map((method, index) => (
                          <span key={index} className="method-badge">{method}</span>
                        ))
                      ) : (
                        <>
                          <span className="method-badge">Visa</span>
                          <span className="method-badge">Mastercard</span>
                          <span className="method-badge">Amex</span>
                          <span className="method-badge">PayPal</span>
                          <span className="method-badge">Bonifico</span>
                          <span className="method-badge">Contanti</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="taxes-info">
                    <h5>{translations.terms?.payments?.taxes?.title || "Tasse e Commissioni"}</h5>
                    <table className="table">
                      <thead>
                        <tr>
                          <th>{translations.terms?.payments?.taxes?.table?.description || "Descrizione"}</th>
                          <th>{translations.terms?.payments?.taxes?.table?.amount || "Importo"}</th>
                          <th>{translations.terms?.payments?.taxes?.table?.notes || "Note"}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {translations.terms?.payments?.taxes?.items ? (
                          translations.terms.payments.taxes.items.map((item, index) => (
                            <tr key={index}>
                              <td>{item.description}</td>
                              <td>{item.amount}</td>
                              <td>{item.notes}</td>
                            </tr>
                          ))
                        ) : (
                          <>
                            <tr>
                              <td>Tassa di soggiorno</td>
                              <td>€ 3,50/notte/persona</td>
                              <td>Under 14 esenti</td>
                            </tr>
                            <tr>
                              <td>Commissione carta</td>
                              <td>2%</td>
                              <td>Pagamenti con carta</td>
                            </tr>
                            <tr>
                              <td>Deposito cauzionale</td>
                              <td>€ 200</td>
                              <td>Rimborsabile</td>
                            </tr>
                          </>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Cancellation */}
              {activeSection === 'cancellation' && (
                <div className="section-content">
                  <div className="section-header">
                    <h2 className="section-title">{translations.terms?.cancellation?.title || "4. Cancellazioni e Modifiche"}</h2>
                  </div>

                  <div className="cancellation-timeline">
                    <h5>{translations.terms?.cancellation?.policy || "Politica di Cancellazione"}</h5>
                    <div className="timeline">
                      {translations.terms?.cancellation?.timeline ? (
                        translations.terms.cancellation.timeline.map((item, index) => (
                          <div key={index} className="timeline-item">
                            <div className="timeline-date">{item.period}</div>
                            <div className="timeline-content">
                              <p>{item.refund}</p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <>
                          <div className="timeline-item">
                            <div className="timeline-date">&gt; 30 giorni</div>
                            <div className="timeline-content">
                              <p>Rimborso 100%</p>
                            </div>
                          </div>
                          <div className="timeline-item">
                            <div className="timeline-date">15-30 giorni</div>
                            <div className="timeline-content">
                              <p>Rimborso 50%</p>
                            </div>
                          </div>
                          <div className="timeline-item">
                            <div className="timeline-date">7-14 giorni</div>
                            <div className="timeline-content">
                              <p>Rimborso 25%</p>
                            </div>
                          </div>
                          <div className="timeline-item">
                            <div className="timeline-date">&lt; 7 giorni</div>
                            <div className="timeline-content">
                              <p>Nessun rimborso</p>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="modification-policy">
                    <h5>{translations.terms?.cancellation?.modifications || "Modifiche"}</h5>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="policy-card">
                          <h6>{translations.terms?.cancellation?.free?.title || "Gratuite"}</h6>
                          <ul>
                            {translations.terms?.cancellation?.free?.items ? (
                              translations.terms.cancellation.free.items.map((item, index) => (
                                <li key={index}>{item}</li>
                              ))
                            ) : (
                              <>
                                <li>Fino a 24h prima</li>
                                <li>Cambio date</li>
                                <li>Aggiunta notti</li>
                              </>
                            )}
                          </ul>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="policy-card">
                          <h6>{translations.terms?.cancellation?.paid?.title || "A Pagamento"}</h6>
                          <ul>
                            {translations.terms?.cancellation?.paid?.items ? (
                              translations.terms.cancellation.paid.items.map((item, index) => (
                                <li key={index}>{item}</li>
                              ))
                            ) : (
                              <>
                                <li>Ultimo minuto: € 50</li>
                                <li>Riduzione notti</li>
                                <li>Cambio camera</li>
                              </>
                            )}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Stay */}
              {activeSection === 'stay' && (
                <div className="section-content">
                  <div className="section-header">
                    <h2 className="section-title">{translations.terms?.stay?.title || "5. Durante il Soggiorno"}</h2>
                  </div>

                  <div className="stay-rules">
                    <h5>{translations.terms?.stay?.rules || "Regole della struttura"}</h5>
                    <ul>
                      {translations.terms?.stay?.ruleItems ? (
                        translations.terms.stay.ruleItems.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))
                      ) : (
                        <>
                          <li>Rispettare gli orari di silenzio (22:00 - 08:00)</li>
                          <li>Non è permesso fumare nelle camere</li>
                          <li>Animali domestici non ammessi</li>
                          <li>Vietato introdurre cibi dall'esterno</li>
                          <li>Utilizzo della piscina dalle 09:00 alle 20:00</li>
                          <li>Accesso alla spa su prenotazione</li>
                        </>
                      )}
                    </ul>

                    <h5 className="mt-4">{translations.terms?.stay?.services || "Servizi inclusi"}</h5>
                    <ul>
                      {translations.terms?.stay?.serviceItems ? (
                        translations.terms.stay.serviceItems.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))
                      ) : (
                        <>
                          <li>Colazione a buffet</li>
                          <li>Wi-Fi in tutta la struttura</li>
                          <li>Parcheggio privato</li>
                          <li>Set di cortesia</li>
                        </>
                      )}
                    </ul>
                  </div>
                </div>
              )}

              {/* Liability */}
              {activeSection === 'liability' && (
                <div className="section-content">
                  <div className="section-header">
                    <h2 className="section-title">{translations.terms?.liability?.title || "6. Responsabilità"}</h2>
                  </div>

                  <div className="liability-content">
                    <p>{translations.terms?.liability?.intro || "Methe Resort non è responsabile per:"}</p>
                    <ul>
                      {translations.terms?.liability?.items ? (
                        translations.terms.liability.items.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))
                      ) : (
                        <>
                          <li>Oggetti di valore lasciati incustoditi in camera</li>
                          <li>Furti o smarrimenti in area parcheggio</li>
                          <li>Eventuali infortuni dovuti a mancato rispetto delle norme di sicurezza</li>
                          <li>Interruzioni dei servizi per cause di forza maggiore</li>
                        </>
                      )}
                    </ul>
                    <p className="mt-3">
                      {translations.terms?.liability?.recommendation || 
                        "Si consiglia di utilizzare la cassaforte in camera per documenti e oggetti di valore."}
                    </p>
                  </div>
                </div>
              )}

              {/* Privacy */}
              {activeSection === 'privacy' && (
                <div className="section-content">
                  <div className="section-header">
                    <h2 className="section-title">{translations.terms?.privacy?.title || "7. Privacy e Dati"}</h2>
                  </div>

                  <div className="privacy-content">
                    <p>{translations.terms?.privacy?.intro || "I dati personali forniti verranno trattati nel rispetto del GDPR 2016/679."}</p>
                    <ul>
                      {translations.terms?.privacy?.items ? (
                        translations.terms.privacy.items.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))
                      ) : (
                        <>
                          <li>Finalità: gestione prenotazione e soggiorno</li>
                          <li>Conservazione: 10 anni per obblighi fiscali</li>
                          <li>Diritti: accesso, rettifica, cancellazione</li>
                          <li>Titolare: Methe Resort S.r.l.</li>
                        </>
                      )}
                    </ul>
                    <p className="mt-3">
                      {translations.terms?.privacy?.reference || 
                        "Per l'informativa completa, consultare la sezione Privacy Policy."}
                    </p>
                  </div>
                </div>
              )}

              {/* Additional sections with minimal style */}
              {activeSection === 'changes' && (
                <div className="section-content">
                  <div className="section-header">
                    <h2 className="section-title">{translations.terms?.changes?.title || "8. Modifiche ai Termini"}</h2>
                  </div>
                  <div className="generic-content">
                    {translations.terms?.changes?.items ? (
                      translations.terms.changes.items.map((item, index) => (
                        <p key={index}>{item}</p>
                      ))
                    ) : (
                      <>
                        <p>Ci riserviamo il diritto di modificare i presenti termini in qualsiasi momento.</p>
                        <p>Le modifiche saranno effettive dalla data di pubblicazione sul sito.</p>
                        <p>Per le prenotazioni già confermate valgono i termini accettati al momento della prenotazione.</p>
                      </>
                    )}
                  </div>
                </div>
              )}

              {activeSection === 'governing' && (
                <div className="section-content">
                  <div className="section-header">
                    <h2 className="section-title">{translations.terms?.governing?.title || "9. Legge Applicabile"}</h2>
                  </div>
                  <div className="generic-content">
                    {translations.terms?.governing?.items ? (
                      translations.terms.governing.items.map((item, index) => (
                        <p key={index}>{item}</p>
                      ))
                    ) : (
                      <>
                        <p>I presenti termini sono regolati dalla legge italiana.</p>
                        <p>Per qualsiasi controversia, il foro competente è quello di Roma.</p>
                        <p>Prima di adire le vie legali, le parti tenteranno una conciliazione.</p>
                      </>
                    )}
                  </div>
                </div>
              )}
              
              {/* Acceptance Section */}
              <div className="acceptance-section">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="termsAcceptance"
                    checked={accepted}
                    onChange={(e) => setAccepted(e.target.checked)}
                  />
                  <label className="form-check-label" htmlFor="termsAcceptance">
                    {translations.terms?.acceptance || "Dichiaro di aver letto e accettato i Termini e Condizioni."}
                  </label>
                </div>
                
                <div className="acceptance-actions mt-4">
                  <button 
                    className="btn btn-primary" 
                    disabled={!accepted}
                    onClick={() => alert(translations.terms?.acceptedMessage || 'Termini accettati.')}
                  >
                    {translations.terms?.acceptButton || "Procedi con la Prenotazione"}
                  </button>
                  <button className="btn btn-outline" onClick={() => window.print()}>
                    {translations.terms?.printButton || "Stampa"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="quick-contact mt-5">
          <div className="row">
            <div className="col-md-4">
              <div className="contact-card">
                <h6>{translations.terms?.contact?.assistance || "Assistenza"}</h6>
                <p>{translations.terms?.contact?.phone || "+39 123 456 7890"}</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="contact-card">
                <h6>{translations.terms?.contact?.email || "Email"}</h6>
                <p>{translations.terms?.contact?.emailAddress || "info@metheresort.it"}</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="contact-card">
                <h6>{translations.terms?.contact?.hours || "Orari"}</h6>
                <p>{translations.terms?.contact?.hoursText || "Lun-Sab: 9:00-18:00"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsConditions;