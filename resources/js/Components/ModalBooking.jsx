// import React, { useEffect } from "react";

// export default function ModalBooking() {
//   useEffect(() => {
//     // Caricamento widget Octorate
//     const container = document.getElementById("octorate-form-container");
//     if (container && !container.hasChildNodes()) {
//       const script = document.createElement("script");
//       script.src =
//         "https://resx.octorate.com/octobook/resources/widget/js/form.js";
//       script.type = "text/javascript";
//       script.setAttribute("data-sitekey", "eb5e0deecc06fa3dcb9b5ea487af2ebd");
//       container.appendChild(script);
//     }
//   }, []);

//   return (
//     <div
//       className="modal fade"
//       id="prenotaModal"
//       tabIndex="-1"
//       aria-labelledby="prenotaModalLabel"
//       aria-hidden="true"
//     >
//       <div className="modal-dialog modal-dialog-centered modal-lg">
//         <div className="modal-content">
//           <div className="modal-header">
//             <h5 className="modal-title" id="prenotaModalLabel">
//               Prenota il tuo soggiorno
//             </h5>
//             <button
//               type="button"
//               className="btn-close"
//               data-bs-dismiss="modal"
//               aria-label="Chiudi"
//             ></button>
//           </div>
//           <div className="modal-body">
//             <section id="cta" className="octorate-form">
//               <div className="container">
//                 <div className="row justify-content-center">
//                   <div className="col-12 col-lg-8" id="octorate-form-container"></div>
//                 </div>
//               </div>
//             </section>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useState } from "react";
import "./css/ModalBooking.css"

export default function ModalBooking() {
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);

  const codice = "755767";

  const handleSearch = (e) => {
    e.preventDefault();

    if (!checkin || !checkout) {
      window.location.href = `https://book.octorate.com/octobook/site/reservation/index.xhtml?codice=${codice}`;
      return;
    }

    const url = `https://book.octorate.com/octobook/site/reservation/result.xhtml?checkin=${checkin}&checkout=${checkout}&pax=${adults}&children=${children}&childrenAges=&codice=${codice}`;

    window.location.href = url;
  };

  return (
    <div
      className="modal fade"
      id="prenotaModal"
      tabIndex="-1"
      aria-labelledby="prenotaModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content custom-modal">
          <div className="modal-header border-0">
            <h5 className="modal-title" id="prenotaModalLabel">
              Prenota il tuo soggiorno
            </h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              data-bs-dismiss="modal"
              aria-label="Chiudi"
            ></button>
          </div>

          <div className="modal-body">
            <form className="booking-form" onSubmit={handleSearch}>
              <div className="row g-4">
                <div className="col-md-6">
                  <label className="form-label">Arrivo</label>
                  <input
                    type="date"
                    className="form-control booking-input"
                    value={checkin}
                    onChange={(e) => setCheckin(e.target.value)}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Partenza</label>
                  <input
                    type="date"
                    className="form-control booking-input"
                    value={checkout}
                    onChange={(e) => setCheckout(e.target.value)}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Adulti</label>
                  <input
                    type="number"
                    min="1"
                    className="form-control booking-input"
                    value={adults}
                    onChange={(e) => setAdults(e.target.value)}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Bambini</label>
                  <input
                    type="number"
                    min="0"
                    className="form-control booking-input"
                    value={children}
                    onChange={(e) => setChildren(e.target.value)}
                  />
                </div>
              </div>

              <div className="text-center mt-4">
                <button type="submit" className="btn booking-btn">
                  Cerca disponibilità
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
