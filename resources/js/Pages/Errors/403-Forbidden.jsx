import React from "react";
import { router } from "@inertiajs/react";
import '../css/Forbidden.css';

const Forbidden = () => {
  return (
    <div className="forbidden-container">
      <h1>403</h1>
      <h2>Accesso non autorizzato</h2>
      <p>Non hai i permessi per visualizzare questa pagina.</p>
      <button onClick={() => router.get('/')}>Torna alla Home</button>
    </div>
  );
};

export default Forbidden;
