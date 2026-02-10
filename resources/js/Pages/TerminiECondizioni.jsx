import React, { useState } from 'react';
import '../Components/css/TerminiECondizioni.css';

const TermsConditions = () => {
  const [activeSection, setActiveSection] = useState('intro');
  const [accepted, setAccepted] = useState(false);

  const sections = [
    { id: 'intro', title: 'Introduzione', icon: '📋' },
    { id: 'bookings', title: 'Prenotazioni', icon: '📅' },
    { id: 'payments', title: 'Pagamenti', icon: '💳' },
    { id: 'cancellation', title: 'Cancellazioni', icon: '❌' },
    { id: 'stay', title: 'Soggiorno', icon: '🏨' },
    { id: 'liability', title: 'Responsabilità', icon: '⚖️' },
    { id: 'privacy', title: 'Privacy', icon: '🔒' },
  ];

  const tableOfContents = [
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
      <div className="container py-5">
        {/* Header with Resort Logo */}
        <div className="text-center mb-6">
          <div className="resort-header">
            <div className="resort-icon">🏝️</div>
            <h1 className="terms-title">Termini e Condizioni</h1>
            <p className="resort-subtitle">Methe Resort Experience</p>
          </div>
          <div className="divider"></div>
          <p className="terms-update">Effettivo dal: {new Date().toLocaleDateString('it-IT')}</p>
        </div>

        <div className="row">
          {/* Quick Navigation */}
          <div className="col-lg-3">
            <div className="terms-sidebar">
              <div className="sidebar-header">
                <h5>Indice Rapido</h5>
                <span className="badge bg-primary">{tableOfContents.length} sezioni</span>
              </div>
              
              <div className="toc-list">
                {tableOfContents.map((item) => (
                  <button
                    key={item.id}
                    className={`toc-item ${activeSection === item.id ? 'active' : ''}`}
                    onClick={() => setActiveSection(item.id)}
                  >
                    <span className="toc-number">{item.title.split('.')[0]}.</span>
                    <span className="toc-title">{item.title.split('. ')[1]}</span>
                  </button>
                ))}
              </div>

              {/* Quick Stats */}
              <div className="quick-stats">
                <div className="stat-item">
                  <div className="stat-value">24h</div>
                  <div className="stat-label">Modifiche gratuite</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">72h</div>
                  <div className="stat-label">Cancellazione</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">18+</div>
                  <div className="stat-label">Check-in</div>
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
                    <h2 className="section-title">1. Introduzione</h2>
                    <span className="section-badge">Leggi attentamente</span>
                  </div>
                  
                  <div className="welcome-note">
                    <div className="welcome-icon">👋</div>
                    <div>
                      <h5>Benvenuto al Methe Resort</h5>
                      <p>Grazie per aver scelto la nostra struttura. Questi termini regolano la tua prenotazione e il tuo soggiorno.</p>
                    </div>
                  </div>

                  <div className="terms-summary">
                    <h5>Cosa troverai in questi termini:</h5>
                    <div className="row mt-3">
                      <div className="col-md-4">
                        <div className="summary-card">
                          <div className="summary-icon">💰</div>
                          <h6>Tariffe e Pagamenti</h6>
                          <p>Politiche di prezzo, depositi e metodi di pagamento</p>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="summary-card">
                          <div className="summary-icon">📅</div>
                          <h6>Modifiche Prenotazione</h6>
                          <p>Come modificare o cancellare la tua prenotazione</p>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="summary-card">
                          <div className="summary-icon">🏨</div>
                          <h6>Regole Resort</h6>
                          <p>Linee guida per il tuo soggiorno</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="important-notice">
                    <h5>⚠️ Avviso Importante</h5>
                    <p>
                      Procedendo con la prenotazione, dichiari di avere almeno 18 anni e di accettare 
                      integralmente questi termini e condizioni. Si consiglia di conservare copia 
                      di questi termini per riferimento futuro.
                    </p>
                  </div>
                </div>
              )}

              {/* Bookings */}
              {activeSection === 'bookings' && (
                <div className="section-content">
                  <div className="section-header">
                    <h2 className="section-title">2. Prenotazioni e Conferme</h2>
                    <span className="section-badge bg-success">Processo</span>
                  </div>

                  <div className="booking-process">
                    <div className="process-step">
                      <div className="step-number">1</div>
                      <div className="step-content">
                        <h5>Richiesta di Prenotazione</h5>
                        <p>Completa il modulo online con tutti i dati richiesti. Riceverai una email di conferma immediata.</p>
                      </div>
                    </div>
                    <div className="process-step">
                      <div className="step-number">2</div>
                      <div className="step-content">
                        <h5>Verifica Disponibilità</h5>
                        <p>Il nostro sistema verifica la disponibilità in tempo reale. In caso di sovrapposizioni, ti contatteremo.</p>
                      </div>
                    </div>
                    <div className="process-step">
                      <div className="step-number">3</div>
                      <div className="step-content">
                        <h5>Conferma Definitiva</h5>
                        <p>La prenotazione è confermata solo dopo il pagamento del deposito e l'email di conferma ufficiale.</p>
                      </div>
                    </div>
                  </div>

                  <div className="requirements-card">
                    <h5>Requisiti di Prenotazione</h5>
                    <div className="row">
                      <div className="col-md-6">
                        <ul>
                          <li><strong>Età minima check-in:</strong> 18 anni</li>
                          <li><strong>Documento richiesto:</strong> Carta d'identità o passaporto</li>
                          <li><strong>Carta di credito:</strong> Obbligatoria per garanzia</li>
                        </ul>
                      </div>
                      <div className="col-md-6">
                        <ul>
                          <li><strong>Check-in:</strong> Dalle 14:00 alle 20:00</li>
                          <li><strong>Check-out:</strong> Entro le 11:00</li>
                          <li><strong>Ospiti extra:</strong> Da segnalare in anticipo</li>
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
                    <h2 className="section-title">3. Pagamenti e Depositi</h2>
                    <span className="section-badge bg-warning">Importante</span>
                  </div>

                  <div className="payment-grid">
                    <div className="row">
                      <div className="col-md-6">
                        <div className="payment-card">
                          <div className="payment-icon">💰</div>
                          <h5>Deposito di Conferma</h5>
                          <ul>
                            <li>30% del totale alla prenotazione</li>
                            <li>Pagamento online sicuro</li>
                            <li>Ricevuta immediata</li>
                          </ul>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="payment-card">
                          <div className="payment-icon">💵</div>
                          <h5>Saldo Finale</h5>
                          <ul>
                            <li>70% all'arrivo o prima</li>
                            <li>Accettiamo tutte le carte principali</li>
                            <li>Possibilità di pagamento in contanti</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="accepted-methods">
                    <h5>Metodi di Pagamento Accettati</h5>
                    <div className="methods-list">
                      <span className="method-badge">Visa</span>
                      <span className="method-badge">Mastercard</span>
                      <span className="method-badge">American Express</span>
                      <span className="method-badge">PayPal</span>
                      <span className="method-badge">Bonifico Bancario</span>
                      <span className="method-badge">Contanti (€)</span>
                    </div>
                  </div>

                  <div className="taxes-info">
                    <h5>📊 Tasse e Commissioni</h5>
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Descrizione</th>
                          <th>Importo</th>
                          <th>Note</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>Tassa di soggiorno</td>
                          <td>€ 3,50/notte/persona</td>
                          <td>Obbligatoria, esenta under 14</td>
                        </tr>
                        <tr>
                          <td>Commissione carta</td>
                          <td>2%</td>
                          <td>Solo per pagamenti con carta</td>
                        </tr>
                        <tr>
                          <td>Deposito cauzionale</td>
                          <td>€ 200</td>
                          <td>Rimborsabile al check-out</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Cancellation */}
              {activeSection === 'cancellation' && (
                <div className="section-content">
                  <div className="section-header">
                    <h2 className="section-title">4. Cancellazioni e Modifiche</h2>
                    <span className="section-badge bg-danger">Politiche</span>
                  </div>

                  <div className="cancellation-timeline">
                    <h5>Politica di Cancellazione</h5>
                    <div className="timeline">
                      <div className="timeline-item">
                        <div className="timeline-date">Più di 30 giorni prima</div>
                        <div className="timeline-content">
                          <strong>Rimborso completo</strong>
                          <p>Deposito rimborsato al 100%</p>
                        </div>
                      </div>
                      <div className="timeline-item">
                        <div className="timeline-date">15-30 giorni prima</div>
                        <div className="timeline-content">
                          <strong>Rimborso 50%</strong>
                          <p>Metà del deposito rimborsato</p>
                        </div>
                      </div>
                      <div className="timeline-item">
                        <div className="timeline-date">7-14 giorni prima</div>
                        <div className="timeline-content">
                          <strong>Rimborso 25%</strong>
                          <p>Solo il 25% del deposito rimborsato</p>
                        </div>
                      </div>
                      <div className="timeline-item">
                        <div className="timeline-date">Meno di 7 giorni prima</div>
                        <div className="timeline-content">
                          <strong>Nessun rimborso</strong>
                          <p>Deposito non rimborsabile</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="modification-policy">
                    <h5>🔄 Politica di Modifica</h5>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="policy-card">
                          <h6>Modifiche Gratuite</h6>
                          <ul>
                            <li>Fino a 24 ore prima del check-in</li>
                            <li>Cambio date (soggetto a disponibilità)</li>
                            <li>Aggiunta notti</li>
                          </ul>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="policy-card">
                          <h6>Modifiche a Pagamento</h6>
                          <ul>
                            <li>Modifiche dell'ultimo minuto: € 50</li>
                            <li>Riduzione notti: penalità applicata</li>
                            <li>Cambio tipo camera: differenza prezzo</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Additional Sections Placeholder - Similar Structure */}
              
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
                    Dichiaro di aver letto, compreso e accettato i Termini e Condizioni di Methe Resort.
                    Riconosco che questa accettazione ha valore legale.
                  </label>
                </div>
                
                <div className="acceptance-actions mt-3">
                  <button 
                    className="btn btn-primary" 
                    disabled={!accepted}
                    onClick={() => alert('Termini accettati! Procedi con la prenotazione.')}
                  >
                    🏨 Procedi con la Prenotazione
                  </button>
                  <button className="btn btn-outline-secondary ms-3" onClick={() => window.print()}>
                    📄 Stampa Termini
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Contact */}
        <div className="quick-contact mt-5">
          <div className="row">
            <div className="col-md-4">
              <div className="contact-card">
                <div className="contact-icon">📞</div>
                <h6>Assistenza Prenotazioni</h6>
                <p>+39 123 456 7890</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="contact-card">
                <div className="contact-icon">✉️</div>
                <h6>Email Ufficiale</h6>
                <p>info@test.metheresort.it</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="contact-card">
                <div className="contact-icon">🕒</div>
                <h6>Orari Ufficio</h6>
                <p>Lun-Sab: 9:00-18:00</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsConditions;