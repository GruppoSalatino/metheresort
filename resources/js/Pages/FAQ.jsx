import React, { useState, useRef } from 'react';
import Navbar from "../Components/Navbar";
import ModalBooking from "../Components/ModalBooking";
import { Head } from "@inertiajs/react";
import Footer from "../Components/Footer";
import CtaBookingBtn from "../Components/CtaBookingBtn";
import '../Components/css/FAQ.css';

const FAQPage = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [callBtnHover, setCallBtnHover] = useState(false);
  const [showPhoneTooltip, setShowPhoneTooltip] = useState(false);
  const [phoneCopied, setPhoneCopied] = useState(false);
  const phoneNumber = "+393273752236";
  const tooltipRef = useRef(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const handleCallButtonClick = (e) => {
    e.preventDefault();
    setShowPhoneTooltip(!showPhoneTooltip);
    setPhoneCopied(false);
  };

  const copyPhoneNumber = () => {
    navigator.clipboard.writeText(phoneNumber)
      .then(() => {
        setPhoneCopied(true);
        setTimeout(() => {
          setPhoneCopied(false);
          setShowPhoneTooltip(false);
        }, 2000);
      })
      .catch(err => {
        console.error('Errore nella copia: ', err);
      });
  };

  const handleClickOutside = (event) => {
    if (tooltipRef.current && !tooltipRef.current.contains(event.target)) {
      setShowPhoneTooltip(false);
      setPhoneCopied(false);
    }
  };

  // Aggiungi listener per click esterno
  React.useEffect(() => {
    if (showPhoneTooltip) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showPhoneTooltip]);

  const faqData = [
    {
      id: 1,
      question: "ORARIO RECEPTION",
      answer: "Dalle 08:00 alle 20:00 (Periodo Estivo) e dalle 08:00 alle 18:00 (Periodo Invernale). Per qualsiasi comunicazione o richiesta oltre gli orari di apertura dell'ufficio, rivolgersi al personale del bar che interverrà prontamente alle vostre esigenze.",
      category: "informazioni-generali"
    },
    {
      id: 2,
      question: "ORARIO CHECK IN",
      answer: "Dalle 15:00 alle 18:00. (Per i check in oltre le ore 20 informare preventivamente la reception che vi fornirà le indicazioni per effettuare autonomamente l'ingresso in struttura. L'accoglienza e la procedura del check in avverrà il mattino seguente in reception).",
      category: "check-in-out"
    },
    {
      id: 3,
      question: "ORARIO CHECK OUT",
      answer: "Entro le ore 11:00. (Vi chiediamo cortesemente di liberare la stanza entro e non oltre le 11 per consentire allo staff il tempo adeguato di ripristino e pulizie per gli ospiti successivi. Tuttavia, ci si potrà trattenere in struttura ed usufruire dei servizi quale bar e piscina fino alle ore 14 gratuitamente).",
      category: "check-in-out"
    },
    {
      id: 4,
      question: "STRUTTURA",
      answer: "L'eleganza incontra la natura nel cuore del Salento. Immerso tra i profumi della macchia mediterranea e circondato da 50 ettari di vigneti di proprietà, Methe Resort sorge a Lizzano, lungo una delle coste più affascinanti della Litoranea Salentina. Un luogo dove il tempo rallenta, la mente si rigenera e i sensi si risvegliano.",
      category: "struttura"
    },
    {
      id: 5,
      question: "COME ARRIVARE ALLA STRUTTURA",
      answer: "In realtà è molto semplice, ci troviamo a Lizzano (TA) in via Enrico Galvaligi snc. Basta arrivare in paese e seguire le indicazioni di ",
      category: "posizione",
      hasLink: true,
      linkText: "Google Maps",
      linkUrl: "https://www.google.com/maps/dir//METHE+Resort+Via+Enrico+Galvaligi+74020+Lizzano+TA/@40.3971082,17.442302,16z/data=!4m5!4m4!1m0!1m2!1m1!1s0x1346e59b686ecb9b:0xb21dad938396c047"
    },
    {
      id: 6,
      question: "COME SONO STRUTTURATI GLI ALLOGGI",
      answer: "Le nostre villette Deluxe e Superior dispongono di due camere da letto (capienza 4 persone), angolo cottura, soggiorno e veranda esterna dotata di jacuzzi riscaldata privata. Abbiamo poi la nostra Suite, dotata di vasca idromassaggio interna, sauna e bagnoturco e la nostra Matrimoniale Standard (entrambe capienza 2 persone e non dispongono di angolo cottura).",
      category: "alloggi"
    },
    {
      id: 7,
      question: "SONO AMMESSI GLI ANIMALI?",
      answer: "Si, nel nostro Resort sono ammessi animali di piccola taglia, se controllati e tenuti al guinzaglio.",
      category: "servizi"
    },
    {
      id: 8,
      question: "SERVIZIO BAR E RISTORANTE",
      answer: "Il nostro bar è aperto tutto il giorno dalle ore 8.30 alle ore 24. Su richiesta, vi è la possibilità anche di effettuare servizio di MEZZA PENSIONE (pranzo o cena) concordandolo preventivamente con la reception e con lo staff della cucina. Le nostre colazioni si effettuano durante il periodo estivo in area bar dalle 8.30 alle 10.30. Troverete un abbondante buffet ricco di una variegata scelta di prodotti locali e non, salati e dolci. Durante il periodo invernale, le colazioni sono comodamente servite in camera, negli stessi orari.",
      category: "servizi"
    },
    {
      id: 9,
      question: "ALLERGIE O INTOLLERANZE",
      answer: "Comunicare in fase di prenotazione se si hanno allergie o intolleranze, cercheremo di soddisfare in ogni modo le vostre esigenze.",
      category: "servizi"
    },
    {
      id: 10,
      question: "PISCINA",
      answer: "La piscina a sfioro, con vista sul vigneto, è in comune agli altri ospiti che pernottano. Non riscaldata, quindi non usufruibile d'inverno. Orario di apertura: 10.30-17.30. Le vasche idromassaggio presenti nelle villette invece sono ad uso esclusivo e private. Utilizzabili anche d'inverno poiché riscaldate.",
      category: "servizi"
    },
    {
      id: 11,
      question: "SERVIZIO SPIAGGIA (PERIODO ESTIVO)",
      answer: "Per il periodo estivo (metà Giugno metà Settembre), prenotando una delle nostre Villette Superior, Deluxe, o Suite, si ha incluso nel prezzo il servizio spiaggia; avrete a disposizione gratuitamente un ombrellone e due lettini presso il lido convenzionato.",
      category: "servizi"
    },
    {
      id: 12,
      question: "EMERGENZE O GUASTI TECNICI",
      answer: "Per emergenze o guasti potete rivolgervi via Whatsapp (3273752236) alla nostra Reception che farà intervenire prontamente i nostri tecnici. La Reception è aperta dalle 8 alle 20 nel periodo estivo. Dopo questo orario, potete rivolgervi al personale del bar che è presente in struttura fino alle 24.",
      category: "informazioni-generali"
    }
  ];

  const categories = [
    { id: "all", name: "Tutte le domande", count: faqData.length },
    { id: "informazioni-generali", name: "Informazioni Generali", count: faqData.filter(f => f.category === "informazioni-generali").length },
    { id: "check-in-out", name: "Check-in/Check-out", count: faqData.filter(f => f.category === "check-in-out").length },
    { id: "alloggi", name: "Alloggi", count: faqData.filter(f => f.category === "alloggi").length },
    { id: "servizi", name: "Servizi", count: faqData.filter(f => f.category === "servizi").length },
    { id: "struttura", name: "Struttura", count: faqData.filter(f => f.category === "struttura").length },
    { id: "posizione", name: "Posizione", count: faqData.filter(f => f.category === "posizione").length }
  ];

  const filteredFAQs = selectedCategory === "all" 
    ? faqData 
    : faqData.filter(faq => faq.category === selectedCategory);

  return (
    <div className="faq-page">
      <Head title="Methe Resort - FAQ" />
      <Navbar />
      <ModalBooking />
      <CtaBookingBtn />

      {/* Hero Section */}
      <section className="faq-hero text-white py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <h1 className="display-4 fw-bold mb-3">Frequently Asked Questions</h1>
              <p className="lead mb-4">DI SEGUITO ALCUNE INFORMAZIONI IMPORTANTI RELATIVE AL VOSTRO SOGGIORNO</p>
              <div className="d-flex justify-content-center">
                <div className="divider"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="faq-content py-5">
        <div className="container">
          {/* Category Filters */}
          <div className="row mb-5">
            <div className="col-12">
              <div className="category-filters">
                <div className="d-flex flex-wrap justify-content-center gap-3">
                  {categories.map(category => (
                    <button
                      key={category.id}
                      className={`btn ${selectedCategory === category.id ? 'btn-primary' : 'btn-outline-primary'} px-4 py-2`}
                      onClick={() => {
                        setSelectedCategory(category.id);
                        setActiveIndex(null);
                      }}
                    >
                      {category.name}
                      <span className="badge text-dark ms-2">{category.count}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Items */}
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="accordion" id="faqAccordion">
                {filteredFAQs.map((faq) => (
                  <div 
                    key={faq.id} 
                    className={`accordion-item mb-3 border rounded ${activeIndex === faq.id ? 'active' : ''}`}
                  >
                    <h2 className="accordion-header">
                      <button
                        className={`accordion-button ${activeIndex === faq.id ? '' : 'collapsed'}`}
                        type="button"
                        onClick={() => toggleFAQ(faq.id)}
                        aria-expanded={activeIndex === faq.id}
                      >
                        <i className="bi bi-question-circle-fill question-icon me-3"></i>
                        <div className="d-flex align-items-center w-100">
                          <div className="flex-grow-1">
                            <span className="fw-bold">{faq.question}</span>
                          </div>
                        </div>
                      </button>
                    </h2>
                    <div 
                      className={`accordion-collapse collapse ${activeIndex === faq.id ? 'show' : ''}`}
                    >
                      <div className="accordion-body">
                        <div className="d-flex align-items-start">
                          <div className="flex-shrink-0 me-3">
                            <div className="icon-circle text-white">
                              <i className="fas fa-info-circle"></i>
                            </div>
                          </div>
                          <div className="flex-grow-1">
                            <p className="mb-0">
                              {faq.answer}
                              {faq.hasLink && (
                                <a 
                                  href={faq.linkUrl} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="google-maps-link"
                                >
                                  {faq.linkText}
                                </a>
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Contact CTA con Tooltip */}
              <div className="contact-cta mt-5 p-5 rounded text-white">
                <div className="row align-items-center">
                  <div className="col-md-8">
                    <h4 className="fw-bold mb-2">Non hai trovato la risposta che cercavi?</h4>
                    <p className="mb-0">Contatta la nostra reception per ulteriori informazioni</p>
                  </div>
                  <div className="col-md-4 text-md-end">
                    <div className="position-relative d-inline-block">
                      <button
                        className="btn btn-light btn-lg call-btn"
                        onMouseEnter={() => setCallBtnHover(true)}
                        onMouseLeave={() => setCallBtnHover(false)}
                        onClick={handleCallButtonClick}
                        style={{
                          transform: callBtnHover ? 'translateY(-15px)' : 'translateY(0)',
                          transition: 'transform 0.3s ease'
                        }}
                      >
                        <i className="fas fa-phone-alt me-2"></i> Chiama ora
                      </button>
                      
                      {/* Tooltip minimal per il numero di telefono */}
                      {showPhoneTooltip && (
                        <div 
                          ref={tooltipRef}
                          className="phone-tooltip"
                        >
                          <div className="tooltip-content">
                            <div className="phone-number-display mb-2">
                              <i className="fas fa-phone me-2"></i>
                              <span className="fw-bold">{phoneNumber}</span>
                            </div>
                            <div className="d-flex gap-2 justify-content-center">
                              <button 
                                className="btn btn-sm btn-light text-dark"
                                onClick={() => window.location.href = `tel:${phoneNumber}`}
                              >
                                <i className="fas fa-phone me-1"></i> Chiama
                              </button>
                              <button 
                                className={`btn btn-sm ${phoneCopied ? 'btn-success' : 'btn-outline-light'}`}
                                onClick={copyPhoneNumber}
                              >
                                {phoneCopied ? (
                                  <>
                                    <i className="fas fa-check me-1"></i> Copiato
                                  </>
                                ) : (
                                  <>
                                    <i className="fas fa-copy me-1"></i> Copia
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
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

export default FAQPage;