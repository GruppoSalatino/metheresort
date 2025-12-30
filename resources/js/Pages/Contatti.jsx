// import React, { useState, useCallback, useMemo } from 'react';
// import { Head } from "@inertiajs/react";
// import { GoogleMap, Marker, InfoWindow, useLoadScript } from '@react-google-maps/api';
// import Navbar from "../Components/Navbar";
// import ModalBooking from "../Components/ModalBooking";
// import Footer from "../Components/Footer";
// import CtaBookingBtn from "../Components/CtaBookingBtn";
// import { GOOGLE_MAPS_API_KEY, MAP_CENTER, MAP_ZOOM } from '../googleMaps';
// import '../Components/css/Contatti.css';

// const Contatti = () => {
//   const [formData, setFormData] = useState({
//     nome: '',
//     email: '',
//     telefono: '',
//     messaggio: '',
//     privacy: false
//   });
  
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submitSuccess, setSubmitSuccess] = useState(false);
//   const [selectedMarker, setSelectedMarker] = useState(true);

//   const { isLoaded } = useLoadScript({
//     googleMapsApiKey: GOOGLE_MAPS_API_KEY,
//   });

//   const mapContainerStyle = {
//     width: '100%',
//     height: '400px',
//     borderRadius: '12px'
//   };

//   const mapOptions = {
//     disableDefaultUI: true,
//     zoomControl: true,
//     streetViewControl: true,
//     mapTypeControl: false,
//     fullscreenControl: true,
//     styles: [
//       {
//         featureType: "all",
//         elementType: "geometry",
//         stylers: [{ color: "#f5f5f5" }]
//       },
//       {
//         featureType: "water",
//         elementType: "geometry",
//         stylers: [{ color: "#e9e9e9" }]
//       },
//       {
//         featureType: "poi",
//         elementType: "labels",
//         stylers: [{ visibility: "off" }]
//       },
//       {
//         featureType: "road",
//         elementType: "labels.icon",
//         stylers: [{ visibility: "off" }]
//       },
//       {
//         featureType: "road",
//         elementType: "geometry",
//         stylers: [{ color: "#ffffff" }]
//       },
//       {
//         featureType: "road.highway",
//         elementType: "geometry",
//         stylers: [{ color: "#dadada" }]
//       },
//       {
//         featureType: "road.arterial",
//         elementType: "geometry",
//         stylers: [{ color: "#e6e6e6" }]
//       }
//     ]
//   };

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);
    
//     // Simulazione invio form
//     setTimeout(() => {
//       setIsSubmitting(false);
//       setSubmitSuccess(true);
//       setFormData({
//         nome: '',
//         email: '',
//         telefono: '',
//         messaggio: '',
//         privacy: false
//       });
      
//       // Reset success message after 5 seconds
//       setTimeout(() => {
//         setSubmitSuccess(false);
//       }, 5000);
//     }, 1500);
//   };

//   const handleGetDirections = () => {
//     const url = `https://www.google.com/maps/dir/?api=1&destination=${MAP_CENTER.lat},${MAP_CENTER.lng}&destination_place_id=ChIJXXXXXXXXXXXXXXXXXXXX`;
//     window.open(url, '_blank');
//   };

  

//   return (
//     <div className="contatti-page">
//       <Head title="Methe Resort - Contatti" />
//       <Navbar />
//       <ModalBooking />
//       <CtaBookingBtn />

//       {/* Hero Section */}
//       <section className="contatti-hero">
//         <div className="hero-overlay"></div>
//         <div className="container">
//           <div className="hero-content">
//             <h1 className="hero-title">Siamo Qui per Te</h1>
//             <p className="hero-subtitle">
//               Ogni dettaglio della tua esperienza al Methe Resort è curato con passione. 
//               Il nostro team è a tua disposizione per rendere il tuo soggiorno indimenticabile.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Info Cards in Griglia Moderna */}
//       <section className="contact-info-grid py-5">
//         <div className="container">
//           <div className="section-header text-center mb-5">
//             <h2 className="section-title">Come Possiamo Aiutarti</h2>
//             <p className="section-subtitle">Scegli il modo più comodo per contattarci</p>
//           </div>
          
//           <div className="grid-3-cards">
//             <div className="info-grid-card location-card">
//               <div className="card-icon">
//                 <i className="fas fa-map-marker-alt"></i>
//               </div>
//               <div className="card-content">
//                 <h3>La Nostra Location</h3>
//                 <p>Via Enrico Galvaligi, 74020 Lizzano TA</p>
//                 <div className="card-details">
//                   <div className="detail-item">
//                     <i className="fas fa-car"></i>
//                     <span>A1 uscita Taranto Nord</span>
//                   </div>
//                   <div className="detail-item">
//                     <i className="fas fa-plane"></i>
//                     <span>Aeroporto di Bari (80km)</span>
//                   </div>
//                 </div>
//               </div>
//               <button className="card-action-btn" onClick={handleGetDirections}>
//                 <i className="fas fa-directions"></i>
//                 Indicazioni
//               </button>
//             </div>

//             <div className="info-grid-card contact-card">
//               <div className="card-icon">
//                 <i className="fas fa-headset"></i>
//               </div>
//               <div className="card-content">
//                 <h3>Contatti Diretti</h3>
//                 <p>Disponibili 24/7 per le tue esigenze</p>
//                 <div className="contact-numbers">
//                   <a href="tel:+390577123456" className="contact-link">
//                     <i className="fas fa-phone"></i>
//                     +39 0577 123456
//                   </a>
//                   <a href="tel:+390577123457" className="contact-link">
//                     <i className="fas fa-mobile-alt"></i>
//                     +39 0577 123457
//                   </a>
//                 </div>
//               </div>
//               <a href="tel:+390577123456" className="card-action-btn call-btn">
//                 <i className="fas fa-phone-volume"></i>
//                 Chiama Ora
//               </a>
//             </div>

//             <div className="info-grid-card hours-card">
//               <div className="card-icon">
//                 <i className="fas fa-clock"></i>
//               </div>
//               <div className="card-content">
//                 <h3>Orari di Apertura</h3>
//                 <p>Servizi sempre a tua disposizione</p>
//                 <div className="hours-list">
//                   <div className="hour-item">
//                     <span className="hour-label">Reception</span>
//                     <span className="hour-time">24h</span>
//                   </div>
//                   <div className="hour-item">
//                     <span className="hour-label">Ristorante</span>
//                     <span className="hour-time">19:30 - 23:00</span>
//                   </div>
//                   <div className="hour-item">
//                     <span className="hour-label">Spa & Wellness</span>
//                     <span className="hour-time">09:00 - 20:00</span>
//                   </div>
//                 </div>
//               </div>
//               <button className="card-action-btn">
//                 <i className="fas fa-calendar-alt"></i>
//                 Prenota
//               </button>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Mappa Interattiva e Form */}
//       <section className="map-form-section py-5">
//         <div className="container">
//           <div className="map-form-grid">
//             <div className="map-section">
//               <div className="map-header">
//                 <h3>
//                   <i className="fas fa-map-marked-alt"></i>
//                   La Nostra Posizione
//                 </h3>
//                 <p>Vieni a trovarci nel cuore della Puglia</p>
//               </div>
              
//               {isLoaded ? (
//                 <GoogleMap
//                   mapContainerStyle={mapContainerStyle}
//                   center={MAP_CENTER}
//                   zoom={MAP_ZOOM}
//                   options={mapOptions}
//                 >
//                   <Marker
//                     position={MAP_CENTER}
//                     icon={{
//                       url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
//                         <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
//                           <circle cx="20" cy="20" r="18" fill="#c5a572" stroke="#1a3c4f" stroke-width="2"/>
//                           <circle cx="20" cy="20" r="8" fill="#ffffff"/>
//                           <path d="M20 8L24 16H28L24 20L26 28L20 24L14 28L16 20L12 16H16L20 8Z" fill="#1a3c4f"/>
//                         </svg>
//                       `),
//                       scaledSize: new window.google.maps.Size(40, 40)
//                     }}
//                     onClick={() => setSelectedMarker(true)}
//                   />
                  
//                   {selectedMarker && (
//                     <InfoWindow
//                       position={MAP_CENTER}
//                       onCloseClick={() => setSelectedMarker(false)}
//                     >
//                       <div className="map-info-window">
//                         <h4>Methe Resort</h4>
//                         <p>Via Enrico Galvaligi, 74020 Lizzano TA</p>
//                         <button 
//                           className="directions-btn"
//                           onClick={handleGetDirections}
//                         >
//                           <i className="fas fa-directions"></i>
//                           Indicazioni stradali
//                         </button>
//                       </div>
//                     </InfoWindow>
//                   )}
//                 </GoogleMap>
//               ) : (
//                 <div className="map-loading">
//                   <i className="fas fa-spinner fa-spin"></i>
//                   <p>Caricamento mappa...</p>
//                 </div>
//               )}
              
//               <div className="map-footer">
//                 <div className="transport-info">
//                   <div className="transport-item">
//                     <i className="fas fa-car"></i>
//                     <div>
//                       <strong>Parcheggio</strong>
//                       <span>Privato e gratuito per gli ospiti</span>
//                     </div>
//                   </div>
//                   <div className="transport-item">
//                     <i className="fas fa-shuttle-van"></i>
//                     <div>
//                       <strong>Transfer</strong>
//                       <span>Servizio disponibile su richiesta</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="form-section">
//               <div className="form-header">
//                 <h3>
//                   <i className="fas fa-paper-plane"></i>
//                   Scrivici
//                 </h3>
//                 <p>Ti risponderemo entro 24 ore</p>
//               </div>
              
//               {submitSuccess && (
//                 <div className="success-message">
//                   <i className="fas fa-check-circle"></i>
//                   <div>
//                     <strong>Messaggio inviato!</strong>
//                     <p>Ti contatteremo al più presto.</p>
//                   </div>
//                 </div>
//               )}

//               <form onSubmit={handleSubmit} className="modern-contact-form">
//                 <div className="form-group dual-input">
//                   <div className="input-wrapper">
//                     <i className="fas fa-user"></i>
//                     <input
//                       type="text"
//                       name="nome"
//                       placeholder="Nome e Cognome"
//                       value={formData.nome}
//                       onChange={handleChange}
//                       required
//                     />
//                   </div>
//                   <div className="input-wrapper">
//                     <i className="fas fa-envelope"></i>
//                     <input
//                       type="email"
//                       name="email"
//                       placeholder="Email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="form-group">
//                   <div className="input-wrapper">
//                     <i className="fas fa-phone"></i>
//                     <input
//                       type="tel"
//                       name="telefono"
//                       placeholder="Telefono (opzionale)"
//                       value={formData.telefono}
//                       onChange={handleChange}
//                     />
//                   </div>
//                 </div>

//                 <div className="form-group">
//                   <div className="textarea-wrapper">
//                     <i className="fas fa-comment-dots"></i>
//                     <textarea
//                       name="messaggio"
//                       placeholder="Il tuo messaggio..."
//                       value={formData.messaggio}
//                       onChange={handleChange}
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="form-group checkbox-group">
//                   <label className="custom-checkbox">
//                     <input
//                       type="checkbox"
//                       name="privacy"
//                       checked={formData.privacy}
//                       onChange={handleChange}
//                       required
//                     />
//                     <span className="checkmark"></span>
//                     <span className="checkbox-text">
//                       Accetto l'informativa sulla privacy e autorizzo il trattamento dei miei dati personali
//                     </span>
//                   </label>
//                 </div>

//                 <button 
//                   type="submit" 
//                   className="submit-btn"
//                   disabled={isSubmitting}
//                 >
//                   {isSubmitting ? (
//                     <>
//                       <i className="fas fa-spinner fa-spin"></i>
//                       Invio in corso...
//                     </>
//                   ) : (
//                     <>
//                       <i className="fas fa-paper-plane"></i>
//                       Invia Messaggio
//                     </>
//                   )}
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Team Section Moderna */}
//       <section className="team-section py-5">
//         <div className="container">
//           <div className="section-header text-center mb-5">
//             <h2 className="section-title">Il Nostro Team</h2>
//             <p className="section-subtitle">Professionisti dedicati alla tua esperienza perfetta</p>
//           </div>
          
//           <div className="team-grid">
//             <div className="team-member">
//               <div className="member-avatar">
//                 <i className="fas fa-user-tie"></i>
//               </div>
//               <div className="member-info">
//                 <h4>Giulia Bianchi</h4>
//                 <span className="member-role">Guest Relations Manager</span>
//                 <div className="member-contact">
//                   <a href="tel:+390577123458">
//                     <i className="fas fa-phone"></i>
//                     +39 0577 123458
//                   </a>
//                   <a href="mailto:g.bianchi@metheresort.com">
//                     <i className="fas fa-envelope"></i>
//                     g.bianchi@metheresort.com
//                   </a>
//                 </div>
//                 <p className="member-bio">
//                   Con 10+ anni di esperienza nell'ospitalità, Giulia è la tua referente per ogni esigenza.
//                 </p>
//               </div>
//             </div>

//             <div className="team-member">
//               <div className="member-avatar">
//                 <i className="fas fa-concierge-bell"></i>
//               </div>
//               <div className="member-info">
//                 <h4>Marco Rossi</h4>
//                 <span className="member-role">Concierge</span>
//                 <div className="member-contact">
//                   <a href="tel:+390577123459">
//                     <i className="fas fa-phone"></i>
//                     +39 0577 123459
//                   </a>
//                   <a href="mailto:m.rossi@metheresort.com">
//                     <i className="fas fa-envelope"></i>
//                     m.rossi@metheresort.com
//                   </a>
//                 </div>
//                 <p className="member-bio">
//                   Esperto conoscitore del territorio, ti aiuterà a scoprire le meraviglie della Puglia.
//                 </p>
//               </div>
//             </div>

//             <div className="team-member">
//               <div className="member-avatar">
//                 <i className="fas fa-calendar-check"></i>
//               </div>
//               <div className="member-info">
//                 <h4>Laura Verdi</h4>
//                 <span className="member-role">Responsabile Prenotazioni</span>
//                 <div className="member-contact">
//                   <a href="tel:+390577123460">
//                     <i className="fas fa-phone"></i>
//                     +39 0577 123460
//                   </a>
//                   <a href="mailto:prenotazioni@metheresort.com">
//                     <i className="fas fa-envelope"></i>
//                     prenotazioni@metheresort.com
//                   </a>
//                 </div>
//                 <p className="member-bio">
//                   Laura si occupa di tutte le prenotazioni e ti aiuterà a pianificare la vacanza perfetta.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* FAQ Moderna */}
//       <section className="faq-section py-5">
//         <div className="container">
//           <div className="section-header text-center mb-5">
//             <h2 className="section-title">Domande Frequenti</h2>
//             <p className="section-subtitle">Tutto quello che devi sapere per il tuo soggiorno</p>
//           </div>
          
//           <div className="faq-grid">
//             <div className="faq-item">
//               <button className="faq-question">
//                 <i className="fas fa-credit-card"></i>
//                 <span>Quali sono i metodi di pagamento accettati?</span>
//                 <i className="fas fa-chevron-down"></i>
//               </button>
//               <div className="faq-answer">
//                 <p>Accettiamo tutte le principali carte di credito (Visa, Mastercard, American Express), bonifico bancario e contanti (entro i limiti di legge). Per le prenotazioni online è richiesto un acconto del 30% tramite carta di credito.</p>
//               </div>
//             </div>

//             <div className="faq-item">
//               <button className="faq-question">
//                 <i className="fas fa-paw"></i>
//                 <span>Gli animali domestici sono ammessi?</span>
//                 <i className="fas fa-chevron-down"></i>
//               </button>
//               <div className="faq-answer">
//                 <p>Sì, accogliamo i vostri amici a quattro zampe in camere dedicate. È richiesto un supplemento giornaliero e la prenotazione anticipata. I cani devono essere al guinzaglio nelle aree comuni.</p>
//               </div>
//             </div>

//             <div className="faq-item">
//               <button className="faq-question">
//                 <i className="fas fa-car"></i>
//                 <span>È disponibile un servizio di transfer dall'aeroporto?</span>
//                 <i className="fas fa-chevron-down"></i>
//               </button>
//               <div className="faq-answer">
//                 <p>Offriamo un servizio di transfer privato dagli aeroporti di Bari (80km), Brindisi (100km) e Napoli (300km). Il servizio deve essere prenotato con almeno 48 ore di anticipo. Contattateci per preventivi personalizzati.</p>
//               </div>
//             </div>

//             <div className="faq-item">
//               <button className="faq-question">
//                 <i className="fas fa-utensils"></i>
//                 <span>Il ristorante è accessibile ai non ospiti?</span>
//                 <i className="fas fa-chevron-down"></i>
//               </button>
//               <div className="faq-answer">
//                 <p>Il nostro ristorante gourmet è aperto anche agli ospiti esterni, previa prenotazione. Consigliamo di prenotare con anticipo, specialmente nei weekend e nei periodi di alta stagione.</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Call to Action Finale */}
//       <section className="contact-cta py-5">
//         <div className="container">
//           <div className="cta-content">
//             <h2>Pronto a vivere il Methe Resort?</h2>
//             <p>Contattaci ora per prenotare la tua vacanza indimenticabile</p>
//             <div className="cta-buttons">
//               <a href="tel:+390577123456" className="cta-btn primary">
//                 <i className="fas fa-phone"></i>
//                 Chiama Ora
//               </a>
//               <a href="mailto:info@metheresort.com" className="cta-btn secondary">
//                 <i className="fas fa-envelope"></i>
//                 Scrivici
//               </a>
//             </div>
//           </div>
//         </div>
//       </section>

//       <Footer />
//     </div>
//   );
// };

// export default Contatti;


import React, { useState, useEffect } from 'react';
import { Head } from "@inertiajs/react";
import Navbar from "../Components/Navbar";
import ModalBooking from "../Components/ModalBooking";
import Footer from "../Components/Footer";
import CtaBookingBtn from "../Components/CtaBookingBtn";
import '../Components/css/Contatti.css';

const Contatti = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefono: '',
    messaggio: '',
    privacy: false
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const MAP_CENTER = { lat: 40.3971082, lng: 17.442302 };
  const MAP_EMBED_URL = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d17.4401131!3d40.3971082!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1346e59b686ecb9b%3A0xb21dad938396c047!2sVia%20Enrico%20Galvaligi%2C%2074020%20Lizzano%20TA!5e0!3m2!1sit!2sit!4v1702400000000!5m2!1sit!2sit`;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulazione invio form
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        nome: '',
        email: '',
        telefono: '',
        messaggio: '',
        privacy: false
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    }, 1500);
  };

  const handleGetDirections = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${MAP_CENTER.lat},${MAP_CENTER.lng}`;
    window.open(url, '_blank');
  };

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="contatti-page">
      <Head title="Methe Resort - Contatti" />
      <Navbar />
      <ModalBooking />
      <CtaBookingBtn />

      {/* Hero Section */}
      <section className="contatti-hero">
        <div className="contatti-hero-overlay"></div>
        <div className="contatti-container">
          <div className="contatti-hero-content">
            <h1 className="contatti-hero-title">Siamo Qui per Te</h1>
            <p className="contatti-hero-subtitle">
              Ogni dettaglio della tua esperienza al Methe Resort è curato con passione. 
              Il nostro team è a tua disposizione per rendere il tuo soggiorno indimenticabile.
            </p>
          </div>
        </div>
      </section>

      {/* Info Cards in Griglia Moderna */}
      <section className="contatti-info-grid py-5">
        <div className="contatti-container">
          <div className="contatti-section-header text-center mb-5">
            <h2 className="contatti-section-title">Come Possiamo Aiutarti</h2>
            <p className="contatti-section-subtitle">Scegli il modo più comodo per contattarci</p>
          </div>
          
          <div className="contatti-grid-3-cards">
            <div className="contatti-info-grid-card contatti-location-card">
              <div className="contatti-card-icon">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <div className="contatti-card-content">
                <h3>La Nostra Location</h3>
                <p>Via Enrico Galvaligi, 74020 Lizzano TA</p>
                <div className="contatti-card-details">
                  <div className="contatti-detail-item">
                    <i className="fas fa-car"></i>
                    <span>A1 uscita Taranto Nord</span>
                  </div>
                  <div className="contatti-detail-item">
                    <i className="fas fa-plane"></i>
                    <span>Aeroporto di Bari (80km)</span>
                  </div>
                </div>
              </div>
              <button className="contatti-card-action-btn" onClick={handleGetDirections}>
                <i className="fas fa-directions"></i>
                Indicazioni
              </button>
            </div>

            <div className="contatti-info-grid-card contatti-contact-card">
              <div className="contatti-card-icon">
                <i className="fas fa-headset"></i>
              </div>
              <div className="contatti-card-content">
                <h3>Contatti Diretti</h3>
                <p>Disponibili 24/7 per le tue esigenze</p>
                <div className="contatti-contact-numbers">
                  <a href="tel:+390577123456" className="contatti-contact-link">
                    <i className="fas fa-phone"></i>
                    +39 0577 123456
                  </a>
                  <a href="tel:+390577123457" className="contatti-contact-link">
                    <i className="fas fa-mobile-alt"></i>
                    +39 0577 123457
                  </a>
                </div>
              </div>
              <a href="tel:+390577123456" className="contatti-card-action-btn contatti-call-btn">
                <i className="fas fa-phone-volume"></i>
                Chiama Ora
              </a>
            </div>

            <div className="contatti-info-grid-card contatti-hours-card">
              <div className="contatti-card-icon">
                <i className="fas fa-clock"></i>
              </div>
              <div className="contatti-card-content">
                <h3>Orari di Apertura</h3>
                <p>Servizi sempre a tua disposizione</p>
                <div className="contatti-hours-list">
                  <div className="contatti-hour-item">
                    <span className="contatti-hour-label">Reception</span>
                    <span className="contatti-hour-time">24h</span>
                  </div>
                  <div className="contatti-hour-item">
                    <span className="contatti-hour-label">Ristorante</span>
                    <span className="contatti-hour-time">19:30 - 23:00</span>
                  </div>
                  <div className="contatti-hour-item">
                    <span className="contatti-hour-label">Spa & Wellness</span>
                    <span className="contatti-hour-time">09:00 - 20:00</span>
                  </div>
                </div>
              </div>
              <button className="contatti-card-action-btn" onClick={() => window.location.href = '/prenota'}>
                <i className="fas fa-calendar-alt"></i>
                Prenota
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Mappa Interattiva e Form */}
      <section className="contatti-map-form-section py-5">
        <div className="contatti-container">
          <div className="contatti-map-form-grid">
            <div className="contatti-map-section">
              <div className="contatti-map-header">
                <h3>
                  <i className="fas fa-map-marked-alt"></i>
                  La Nostra Posizione
                </h3>
                <p>Vieni a trovarci nel cuore della Puglia</p>
              </div>
              
              <div className="contatti-map-embed-container">
                <iframe
                  src={MAP_EMBED_URL}
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Methe Resort Location"
                />
              </div>
              
              <div className="contatti-map-footer">
                <div className="contatti-transport-info">
                  <div className="contatti-transport-item">
                    <i className="fas fa-car"></i>
                    <div>
                      <strong>Parcheggio</strong>
                      <span>Privato e gratuito per gli ospiti</span>
                    </div>
                  </div>
                  <div className="contatti-transport-item">
                    <i className="fas fa-shuttle-van"></i>
                    <div>
                      <strong>Transfer</strong>
                      <span>Servizio disponibile su richiesta</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="contatti-form-section">
              <div className="contatti-form-header">
                <h3>
                  <i className="fas fa-paper-plane"></i>
                  Scrivici
                </h3>
                <p>Ti risponderemo entro 24 ore</p>
              </div>
              
              {submitSuccess && (
                <div className="contatti-success-message">
                  <i className="fas fa-check-circle"></i>
                  <div>
                    <strong>Messaggio inviato!</strong>
                    <p>Ti contatteremo al più presto.</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="contatti-modern-contact-form">
                <div className="contatti-form-group contatti-dual-input">
                  <div className="contatti-input-wrapper">
                    <i className="fas fa-user"></i>
                    <input
                      type="text"
                      name="nome"
                      placeholder="Nome e Cognome"
                      value={formData.nome}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="contatti-input-wrapper">
                    <i className="fas fa-envelope"></i>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="contatti-form-group">
                  <div className="contatti-input-wrapper">
                    <i className="fas fa-phone"></i>
                    <input
                      type="tel"
                      name="telefono"
                      placeholder="Telefono (opzionale)"
                      value={formData.telefono}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="contatti-form-group">
                  <div className="contatti-textarea-wrapper">
                    <i className="fas fa-comment-dots"></i>
                    <textarea
                      name="messaggio"
                      placeholder="Il tuo messaggio..."
                      value={formData.messaggio}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="contatti-form-group contatti-checkbox-group">
                  <label className="contatti-custom-checkbox">
                    <input
                      type="checkbox"
                      name="privacy"
                      checked={formData.privacy}
                      onChange={handleChange}
                      required
                    />
                    <span className="contatti-checkmark"></span>
                    <span className="contatti-checkbox-text">
                      Accetto l'informativa sulla privacy e autorizzo il trattamento dei miei dati personali
                    </span>
                  </label>
                </div>

                <button 
                  type="submit" 
                  className="contatti-submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      Invio in corso...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane"></i>
                      Invia Messaggio
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section Moderna */}
      <section className="contatti-team-section py-5">
        <div className="contatti-container">
          <div className="contatti-section-header text-center mb-5">
            <h2 className="contatti-section-title">Il Nostro Team</h2>
            <p className="contatti-section-subtitle">Professionisti dedicati alla tua esperienza perfetta</p>
          </div>
          
          <div className="contatti-team-grid">
            <div className="contatti-team-member">
              <div className="contatti-member-avatar">
                <i className="fas fa-user-tie"></i>
              </div>
              <div className="contatti-member-info">
                <h4>Giulia Bianchi</h4>
                <span className="contatti-member-role">Guest Relations Manager</span>
                <div className="contatti-member-contact">
                  <a href="tel:+390577123458">
                    <i className="fas fa-phone"></i>
                    +39 0577 123458
                  </a>
                  <a href="mailto:g.bianchi@metheresort.com">
                    <i className="fas fa-envelope"></i>
                    g.bianchi@metheresort.com
                  </a>
                </div>
                <p className="contatti-member-bio">
                  Con 10+ anni di esperienza nell'ospitalità, Giulia è la tua referente per ogni esigenza.
                </p>
              </div>
            </div>

            <div className="contatti-team-member">
              <div className="contatti-member-avatar">
                <i className="fas fa-concierge-bell"></i>
              </div>
              <div className="contatti-member-info">
                <h4>Marco Rossi</h4>
                <span className="contatti-member-role">Concierge</span>
                <div className="contatti-member-contact">
                  <a href="tel:+390577123459">
                    <i className="fas fa-phone"></i>
                    +39 0577 123459
                  </a>
                  <a href="mailto:m.rossi@metheresort.com">
                    <i className="fas fa-envelope"></i>
                    m.rossi@metheresort.com
                  </a>
                </div>
                <p className="contatti-member-bio">
                  Esperto conoscitore del territorio, ti aiuterà a scoprire le meraviglie della Puglia.
                </p>
              </div>
            </div>

            <div className="contatti-team-member">
              <div className="contatti-member-avatar">
                <i className="fas fa-calendar-check"></i>
              </div>
              <div className="contatti-member-info">
                <h4>Laura Verdi</h4>
                <span className="contatti-member-role">Responsabile Prenotazioni</span>
                <div className="contatti-member-contact">
                  <a href="tel:+390577123460">
                    <i className="fas fa-phone"></i>
                    +39 0577 123460
                  </a>
                  <a href="mailto:prenotazioni@metheresort.com">
                    <i className="fas fa-envelope"></i>
                    prenotazioni@metheresort.com
                  </a>
                </div>
                <p className="contatti-member-bio">
                  Laura si occupa di tutte le prenotazioni e ti aiuterà a pianificare la vacanza perfetta.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Moderna */}
      <section className="contatti-faq-section py-5">
        <div className="contatti-container">
          <div className="contatti-section-header text-center mb-5">
            <h2 className="contatti-section-title">Domande Frequenti</h2>
            <p className="contatti-section-subtitle">Tutto quello che devi sapere per il tuo soggiorno</p>
          </div>
          
          <div className="contatti-faq-grid">
            <div className={`contatti-faq-item ${activeFaq === 0 ? 'contatti-active' : ''}`}>
              <button className="contatti-faq-question" onClick={() => toggleFaq(0)}>
                <i className="fas fa-credit-card"></i>
                <span>Quali sono i metodi di pagamento accettati?</span>
                <i className={`fas fa-chevron-${activeFaq === 0 ? 'up' : 'down'}`}></i>
              </button>
              <div className="contatti-faq-answer">
                <p>Accettiamo tutte le principali carte di credito (Visa, Mastercard, American Express), bonifico bancario e contanti (entro i limiti di legge). Per le prenotazioni online è richiesto un acconto del 30% tramite carta di credito.</p>
              </div>
            </div>

            <div className={`contatti-faq-item ${activeFaq === 1 ? 'contatti-active' : ''}`}>
              <button className="contatti-faq-question" onClick={() => toggleFaq(1)}>
                <i className="fas fa-paw"></i>
                <span>Gli animali domestici sono ammessi?</span>
                <i className={`fas fa-chevron-${activeFaq === 1 ? 'up' : 'down'}`}></i>
              </button>
              <div className="contatti-faq-answer">
                <p>Sì, accogliamo i vostri amici a quattro zampe in camere dedicate. È richiesto un supplemento giornaliero e la prenotazione anticipata. I cani devono essere al guinzaglio nelle aree comuni.</p>
              </div>
            </div>

            <div className={`contatti-faq-item ${activeFaq === 2 ? 'contatti-active' : ''}`}>
              <button className="contatti-faq-question" onClick={() => toggleFaq(2)}>
                <i className="fas fa-car"></i>
                <span>È disponibile un servizio di transfer dall'aeroporto?</span>
                <i className={`fas fa-chevron-${activeFaq === 2 ? 'up' : 'down'}`}></i>
              </button>
              <div className="contatti-faq-answer">
                <p>Offriamo un servizio di transfer privato dagli aeroporti di Bari (80km), Brindisi (100km) e Napoli (300km). Il servizio deve essere prenotato con almeno 48 ore di anticipo. Contattateci per preventivi personalizzati.</p>
              </div>
            </div>

            <div className={`contatti-faq-item ${activeFaq === 3 ? 'contatti-active' : ''}`}>
              <button className="contatti-faq-question" onClick={() => toggleFaq(3)}>
                <i className="fas fa-utensils"></i>
                <span>Il ristorante è accessibile ai non ospiti?</span>
                <i className={`fas fa-chevron-${activeFaq === 3 ? 'up' : 'down'}`}></i>
              </button>
              <div className="contatti-faq-answer">
                <p>Il nostro ristorante gourmet è aperto anche agli ospiti esterni, previa prenotazione. Consigliamo di prenotare con anticipo, specialmente nei weekend e nei periodi di alta stagione.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Finale */}
      <section className="contatti-cta py-5">
        <div className="contatti-container">
          <div className="contatti-cta-content">
            <h2>Pronto a vivere il Methe Resort?</h2>
            <p>Contattaci ora per prenotare la tua vacanza indimenticabile</p>
            <div className="contatti-cta-buttons">
              <a href="tel:+390577123456" className="contatti-cta-btn contatti-primary">
                <i className="fas fa-phone"></i>
                Chiama Ora
              </a>
              <a href="mailto:info@metheresort.com" className="contatti-cta-btn contatti-secondary">
                <i className="fas fa-envelope"></i>
                Scrivici
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contatti;
