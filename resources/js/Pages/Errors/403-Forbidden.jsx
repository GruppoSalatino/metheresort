import React from "react";
import { Inertia } from "@inertiajs/react";
import '../css/Forbidden.css';

const Forbidden = () => {
  return (
    <div className="forbidden-container d-flex flex-column justify-content-center align-items-center">
      <h1 className="display-1 text-danger">403</h1>
      <h2 className="mb-3">Accesso non autorizzato</h2>
      <p className="mb-4 text-center">
        Non hai i permessi necessari per accedere a questa pagina.
      </p>
      <button
        className="btn btn-primary"
        onClick={() => Inertia.visit('/')}
      >
        Torna alla Home
      </button>
    </div>
  );
};

export default Forbidden;
