import React from "react";
import "./css/CtaBookingBtn.css";

const CtaBookingBtn = () => {
    return (
        <button
            className="booking-floating"
            data-bs-toggle="modal"
            data-bs-target="#prenotaModal"
        >
            Prenota Ora
        </button>
    );
};

export default CtaBookingBtn;
