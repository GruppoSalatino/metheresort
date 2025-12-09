import React, { useEffect } from "react";

export default function ModalBooking() {
  useEffect(() => {
    const modal = document.getElementById("prenotaModal");

    const onModalShown = () => {
      const container = document.getElementById("octorate-form-container");

      if (container && !container.hasChildNodes()) {
        const script = document.createElement("script");
        script.src =
          "https://resx.octorate.com/octobook/resources/widget/js/form.js";
        script.type = "text/javascript";
        script.setAttribute("data-sitekey", "eb5e0deecc06fa3dcb9b5ea487af2ebd");
        container.appendChild(script);
      }
    };

    modal.addEventListener("shown.bs.modal", onModalShown);

    return () => modal.removeEventListener("shown.bs.modal", onModalShown);
  }, []);

  return (
    <div
      className="modal fade"
      id="prenotaModal"
      tabIndex="-1"
      aria-labelledby="prenotaModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="prenotaModalLabel">
              Prenota il tuo soggiorno
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Chiudi"
            ></button>
          </div>
          <div className="modal-body">
            <section id="cta" className="octorate-form">
              <div className="container">
                <div className="row justify-content-center">
                  <div
                    className="col-12 col-lg-8"
                    id="octorate-form-container"
                  ></div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
