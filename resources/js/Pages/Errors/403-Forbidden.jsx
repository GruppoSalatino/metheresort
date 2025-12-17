import React from "react";
import { Inertia } from "@inertia/inertiajs";
import '../css/Forbidden.css';

const Forbidden = () => {
  const goHome = () => {
    Inertia.visit('/', { replace: true }); // sostituisce la pagina corrente
  };

  return (
    <div className="forbidden-container">
      <h1>403</h1>
      <h2>Accesso non autorizzato</h2>
      <p>Non hai i permessi per visualizzare questa pagina.</p>
      <button onClick={goHome}>Torna alla Home</button>
    </div>
  );
};

export default Forbidden;
