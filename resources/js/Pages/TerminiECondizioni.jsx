import React, { useState } from 'react';
import '../Components/css/TerminiECondizioni.css';

const TermsConditions = () => {
  const [activeSection, setActiveSection] = useState('intro');
  const [accepted, setAccepted] = useState(false);

  const sections = [
    { id: 'intro', title: 'Introduzione', icon: '—' },
    { id: 'bookings', title: 'Prenotazioni', icon: '—' },
    { id: 'payments', title: 'Pagamenti', icon: '—' },
    { id: 'cancellation', title: 'Cancellazioni', icon: '—' },
    { id: 'stay', title: 'Soggiorno', icon: '—' },
    { id: 'liability', title: 'Responsabilità', icon: '—' },
    { id: 'privacy', title: 'Privacy', icon: '—' },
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
        {/* Header */}
        <div className="text-center mb-6">
          <div className="resort-header">
            <h1 className="terms-title">Termini e Condizioni</h1>
            <p className="resort-subtitle">Methe Resort</p>
          </div>
          <div className="divider"></div>
          <p className="terms-update">Effettivo dal: {new Date().toLocaleDateString('it-IT')}</p>
        </div>

        <div className="row">
          {/* Quick Navigation */}
          <div className="col-lg-3">
            <div className="terms-sidebar">
              <div className="sidebar-header">
                <h5>Indice</h5>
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

              <div className="quick-stats">
                <div className="stat-item">
                  <div className="stat-value">24h</div>
                  <div className="stat-label">Modifiche</div>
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
                  </div>
                  
                  <div className="welcome-note">
                    <p>Benvenuto al Methe Resort. Questi termini regolano la tua prenotazione e il tuo soggiorno.</p>
                  </div>

                  <div className="terms-summary">
                    <h5>In sintesi:</h5>
                    <div className="row mt-4">
                      <div className="col-md-4">
                        <div className="summary-card">
                          <h6>Tariffe e Pagamenti</h6>
                          <p>Politiche di prezzo, depositi e metodi di pagamento</p>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="summary-card">
                          <h6>Modifiche</h6>
                          <p>Come modificare o cancellare la tua prenotazione</p>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="summary-card">
                          <h6>Regole</h6>
                          <p>Linee guida per il tuo soggiorno</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="important-notice">
                    <p>
                      Procedendo con la prenotazione, dichiari di avere almeno 18 anni e di accettare 
                      integralmente questi termini e condizioni.
                    </p>
                  </div>
                </div>
              )}

              {/* Bookings */}
              {activeSection === 'bookings' && (
                <div className="section-content">
                  <div className="section-header">
                    <h2 className="section-title">2. Prenotazioni e Conferme</h2>
                  </div>

                  <div className="booking-process">
                    <div className="process-step">
                      <div className="step-number">1</div>
                      <div className="step-content">
                        <h5>Richiesta</h5>
                        <p>Completa il modulo online. Riceverai una email di conferma immediata.</p>
                      </div>
                    </div>
                    <div className="process-step">
                      <div className="step-number">2</div>
                      <div className="step-content">
                        <h5>Verifica</h5>
                        <p>Il sistema verifica la disponibilità in tempo reale.</p>
                      </div>
                    </div>
                    <div className="process-step">
                      <div className="step-number">3</div>
                      <div className="step-content">
                        <h5>Conferma</h5>
                        <p>La prenotazione è confermata dopo il pagamento del deposito.</p>
                      </div>
                    </div>
                  </div>

                  <div className="requirements-card">
                    <h5>Requisiti</h5>
                    <div className="row">
                      <div className="col-md-6">
                        <ul>
                          <li>Età minima: 18 anni</li>
                          <li>Documento d'identità</li>
                          <li>Carta di credito per garanzia</li>
                        </ul>
                      </div>
                      <div className="col-md-6">
                        <ul>
                          <li>Check-in: 14:00 - 20:00</li>
                          <li>Check-out: entro 11:00</li>
                          <li>Ospiti extra: da segnalare</li>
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
                  </div>

                  <div className="payment-grid">
                    <div className="row">
                      <div className="col-md-6">
                        <div className="payment-card">
                          <h5>Deposito</h5>
                          <ul>
                            <li>30% del totale alla prenotazione</li>
                            <li>Pagamento online</li>
                            <li>Ricevuta immediata</li>
                          </ul>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="payment-card">
                          <h5>Saldo</h5>
                          <ul>
                            <li>70% all'arrivo</li>
                            <li>Carte di credito/debito</li>
                            <li>Contanti accettati</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="accepted-methods">
                    <h5>Metodi di Pagamento</h5>
                    <div className="methods-list">
                      <span className="method-badge">Visa</span>
                      <span className="method-badge">Mastercard</span>
                      <span className="method-badge">Amex</span>
                      <span className="method-badge">PayPal</span>
                      <span className="method-badge">Bonifico</span>
                      <span className="method-badge">Contanti</span>
                    </div>
                  </div>

                  <div className="taxes-info">
                    <h5>Tasse e Commissioni</h5>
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
                  </div>

                  <div className="cancellation-timeline">
                    <h5>Politica di Cancellazione</h5>
                    <div className="timeline">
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
                    </div>
                  </div>

                  <div className="modification-policy">
                    <h5>Modifiche</h5>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="policy-card">
                          <h6>Gratuite</h6>
                          <ul>
                            <li>Fino a 24h prima</li>
                            <li>Cambio date</li>
                            <li>Aggiunta notti</li>
                          </ul>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="policy-card">
                          <h6>A Pagamento</h6>
                          <ul>
                            <li>Ultimo minuto: € 50</li>
                            <li>Riduzione notti</li>
                            <li>Cambio camera</li>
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
                    <h2 className="section-title">5. Durante il Soggiorno</h2>
                  </div>

                  <div className="stay-rules">
                    <h5>Regole della struttura</h5>
                    <ul>
                      <li>Rispettare gli orari di silenzio (22:00 - 08:00)</li>
                      <li>Non è permesso fumare nelle camere</li>
                      <li>Animali domestici non ammessi</li>
                      <li>Vietato introdurre cibi dall'esterno</li>
                      <li>Utilizzo della piscina dalle 09:00 alle 20:00</li>
                      <li>Accesso alla spa su prenotazione</li>
                    </ul>

                    <h5 className="mt-4">Servizi inclusi</h5>
                    <ul>
                      <li>Colazione a buffet</li>
                      <li>Wi-Fi in tutta la struttura</li>
                      <li>Parcheggio privato</li>
                      <li>Set di cortesia</li>
                    </ul>
                  </div>
                </div>
              )}

              {/* Liability */}
              {activeSection === 'liability' && (
                <div className="section-content">
                  <div className="section-header">
                    <h2 className="section-title">6. Responsabilità</h2>
                  </div>

                  <div className="liability-content">
                    <p>Methe Resort non è responsabile per:</p>
                    <ul>
                      <li>Oggetti di valore lasciati incustoditi in camera</li>
                      <li>Furti o smarrimenti in area parcheggio</li>
                      <li>Eventuali infortuni dovuti a mancato rispetto delle norme di sicurezza</li>
                      <li>Interruzioni dei servizi per cause di forza maggiore</li>
                    </ul>
                    <p className="mt-3">Si consiglia di utilizzare la cassaforte in camera per documenti e oggetti di valore.</p>
                  </div>
                </div>
              )}

              {/* Privacy */}
              {activeSection === 'privacy' && (
                <div className="section-content">
                  <div className="section-header">
                    <h2 className="section-title">7. Privacy e Dati</h2>
                  </div>

                  <div className="privacy-content">
                    <p>I dati personali forniti verranno trattati nel rispetto del GDPR 2016/679.</p>
                    <ul>
                      <li>Finalità: gestione prenotazione e soggiorno</li>
                      <li>Conservazione: 10 anni per obblighi fiscali</li>
                      <li>Diritti: accesso, rettifica, cancellazione</li>
                      <li>Titolare: Methe Resort S.r.l.</li>
                    </ul>
                    <p className="mt-3">Per l'informativa completa, consultare la sezione Privacy Policy.</p>
                  </div>
                </div>
              )}

              {/* Additional sections with minimal style */}
              {(activeSection === 'changes' || activeSection === 'governing') && (
                <div className="section-content">
                  <div className="section-header">
                    <h2 className="section-title">
                      {activeSection === 'changes' ? '8. Modifiche ai Termini' : '9. Legge Applicabile'}
                    </h2>
                  </div>
                  <div className="generic-content">
                    {activeSection === 'changes' ? (
                      <>
                        <p>Ci riserviamo il diritto di modificare i presenti termini in qualsiasi momento.</p>
                        <p>Le modifiche saranno effettive dalla data di pubblicazione sul sito.</p>
                        <p>Per le prenotazioni già confermate valgono i termini accettati al momento della prenotazione.</p>
                      </>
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
                    Dichiaro di aver letto e accettato i Termini e Condizioni.
                  </label>
                </div>
                
                <div className="acceptance-actions mt-4">
                  <button 
                    className="btn btn-primary" 
                    disabled={!accepted}
                    onClick={() => alert('Termini accettati.')}
                  >
                    Procedi con la Prenotazione
                  </button>
                  <button className="btn btn-outline" onClick={() => window.print()}>
                    Stampa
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
                <h6>Assistenza</h6>
                <p>+39 123 456 7890</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="contact-card">
                <h6>Email</h6>
                <p>info@metheresort.it</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="contact-card">
                <h6>Orari</h6>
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