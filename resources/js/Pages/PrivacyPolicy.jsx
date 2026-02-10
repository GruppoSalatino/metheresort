import React, { useState } from 'react';
import '../Components/css/PrivacyPolicy.css';

const PrivacyPolicy = () => {
  const [activeSection, setActiveSection] = useState('overview');

  const sections = [
    { id: 'overview', title: 'Panoramica' },
    { id: 'data-collection', title: 'Raccolta Dati' },
    { id: 'data-usage', title: 'Utilizzo Dati' },
    { id: 'cookies', title: 'Cookie' },
    { id: 'rights', title: 'I Tuoi Diritti' },
  ];

  return (
    <div className="privacy-policy-container">
      <div className="container py-5">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="privacy-title">Privacy Policy</h1>
          <p className="privacy-subtitle">Ultimo aggiornamento: {new Date().toLocaleDateString('it-IT')}</p>
          <div className="divider"></div>
        </div>

        <div className="row">
          {/* Sidebar Navigation - Desktop */}
          <div className="col-lg-3 d-none d-lg-block">
            <div className="privacy-sidebar">
              <h5 className="sidebar-title">In questa pagina</h5>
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
                  <h2 className="section-title">Panoramica della Privacy</h2>
                  <p className="section-text">
                    Test Methe Resort si impegna a proteggere la tua privacy. Questa policy descrive come raccogliamo,
                    utilizziamo e proteggiamo le tue informazioni personali quando visiti il nostro sito web.
                  </p>
                  <div className="info-card">
                    <h5>📋 Informativa Chiave</h5>
                    <ul>
                      <li>Raccogliamo solo i dati necessari per migliorare la tua esperienza</li>
                      <li>Non condividiamo i tuoi dati con terze parti senza il tuo consenso</li>
                      <li>Implementiamo misure di sicurezza avanzate</li>
                      <li>Rispettiamo tutti i diritti GDPR</li>
                    </ul>
                  </div>
                </div>
              )}

              {/* Data Collection Section */}
              {activeSection === 'data-collection' && (
                <div className="section-content">
                  <h2 className="section-title">Raccolta Dati</h2>
                  <p className="section-text">
                    Raccogliamo diverse tipologie di informazioni per fornirti i nostri servizi:
                  </p>
                  
                  <div className="data-types mt-4">
                    <div className="row">
                      <div className="col-md-6 mb-4">
                        <div className="data-card">
                          <div className="data-icon">👤</div>
                          <h5>Dati Personali</h5>
                          <ul>
                            <li>Nome e cognome</li>
                            <li>Indirizzo email</li>
                            <li>Numero di telefono</li>
                            <li>Indirizzo</li>
                          </ul>
                        </div>
                      </div>
                      <div className="col-md-6 mb-4">
                        <div className="data-card">
                          <div className="data-icon">💻</div>
                          <h5>Dati Tecnici</h5>
                          <ul>
                            <li>Indirizzo IP</li>
                            <li>Tipo di browser</li>
                            <li>Dispositivo utilizzato</li>
                            <li>Dati di navigazione</li>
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
                  <h2 className="section-title">Utilizzo dei Dati</h2>
                  <p className="section-text">
                    Utilizziamo i tuoi dati per le seguenti finalità:
                  </p>
                  
                  <div className="usage-list">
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
                  </div>
                </div>
              )}

              {/* Cookies Section */}
              {activeSection === 'cookies' && (
                <div className="section-content">
                  <h2 className="section-title">Gestione Cookie</h2>
                  <p className="section-text">
                    Utilizziamo cookie per migliorare la tua esperienza di navigazione.
                  </p>
                  
                  <div className="cookies-table mt-4">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Tipo</th>
                          <th>Scopo</th>
                          <th>Durata</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><strong>Essenziali</strong></td>
                          <td>Funzionalità base del sito</td>
                          <td>Sessione</td>
                        </tr>
                        <tr>
                          <td><strong>Preferenze</strong></td>
                          <td>Memorizzare impostazioni</td>
                          <td>30 giorni</td>
                        </tr>
                        <tr>
                          <td><strong>Statistiche</strong></td>
                          <td>Analisi traffico</td>
                          <td>2 anni</td>
                        </tr>
                        <tr>
                          <td><strong>Marketing</strong></td>
                          <td>Pubblicità personalizzata</td>
                          <td>1 anno</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  
                  <div className="cookie-controls mt-4">
                    <h5>Gestisci le tue preferenze</h5>
                    <div className="btn-group" role="group">
                      <button type="button" className="btn btn-outline-primary">
                        Accetta tutti
                      </button>
                      <button type="button" className="btn btn-outline-secondary">
                        Personalizza
                      </button>
                      <button type="button" className="btn btn-outline-danger">
                        Rifiuta tutti
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Rights Section */}
              {activeSection === 'rights' && (
                <div className="section-content">
                  <h2 className="section-title">I Tuoi Diritti GDPR</h2>
                  <p className="section-text">
                    In conformità con il GDPR, hai i seguenti diritti:
                  </p>
                  
                  <div className="rights-grid mt-4">
                    <div className="row">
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
                    </div>
                  </div>
                  
                  <div className="contact-info mt-5">
                    <h5>Contatti per la Privacy</h5>
                    <p>
                      Per esercitare i tuoi diritti o per domande sulla privacy:<br />
                      <strong>Email:</strong> privacy@test.metheresort.it<br />
                      <strong>Telefono:</strong> +39 123 456 7890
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
            Questa policy può essere aggiornata periodicamente. Ti invitiamo a consultarla regolarmente.
          </p>
          <button className="btn btn-primary mt-3" onClick={() => window.print()}>
            📄 Stampa Policy
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;