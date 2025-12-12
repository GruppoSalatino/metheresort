import React from "react";
import { Link } from "@inertiajs/react";

const DashboardAdmin = () => {
  return (
    <div className="container mt-5">
      <div className="card shadow border-0">
        <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
          <h2 className="mb-0">Pannello Amministratore</h2>
          
          {/* Pulsante Logout */}
          <Link 
            href="/logout" 
            method="post" 
            as="button" 
            className="btn btn-outline-light btn-sm"
          >
            Esci (Logout)
          </Link>
        </div>
        
        <div className="card-body">
          <p className="lead">Benvenuto nella Dashboard Admin riservata.</p>
          
          <div className="d-flex gap-2">
            <button className="btn btn-primary">Gestisci Utenti</button>
            <button className="btn btn-secondary">Modifica Profilo</button>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardAdmin;
