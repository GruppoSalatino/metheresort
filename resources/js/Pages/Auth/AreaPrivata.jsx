import React, { useState } from "react";
import { Link } from "@inertiajs/react";
import '../css/UserArea.css';

const AreaPrivata = () => {
  const [activeTab, setActiveTab] = useState("profilo");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="d-flex" id="user-dashboard">

      {/* Sidebar */}
      <div className={`sidebar bg-dark text-white ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-header d-flex justify-content-between align-items-center p-3">
          <h4>Il Mio Account</h4>
          <button className="btn btn-sm btn-outline-light d-md-none" onClick={() => setSidebarOpen(false)}>×</button>
        </div>
        <ul className="nav flex-column p-2">
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "profilo" ? "active" : ""}`}
              onClick={() => setActiveTab("profilo")}
            >
              Profilo
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "prenotazioni" ? "active" : ""}`}
              onClick={() => setActiveTab("prenotazioni")}
            >
              Prenotazioni
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "preferiti" ? "active" : ""}`}
              onClick={() => setActiveTab("preferiti")}
            >
              Preferiti
            </button>
          </li>
          <li className="nav-item mt-3">
            <Link href="/logout" method="post" as="button" className="btn btn-outline-light w-100">
              Logout
            </Link>
          </li>
        </ul>
      </div>

      {/* Contenuto principale */}
      <div className="flex-grow-1 p-4">
        {/* Bottone sidebar per mobile */}
        <button className="btn btn-dark mb-3 d-md-none" onClick={() => setSidebarOpen(true)}>
          ☰ Menu
        </button>

        {activeTab === "profilo" && (
          <div>
            <h2>Profilo</h2>
            <p>Qui puoi modificare le tue informazioni personali.</p>
            <button className="btn btn-secondary">Modifica Profilo</button>
          </div>
        )}

        {activeTab === "prenotazioni" && (
          <div>
            <h2>Prenotazioni</h2>
            <p>Visualizza tutte le tue prenotazioni e lo stato attuale.</p>
            <ul className="list-group">
              <li className="list-group-item">Prenotazione Villetta Malvasia - 15/08/2026</li>
              <li className="list-group-item">Prenotazione Ristorante - 20/08/2026</li>
            </ul>
          </div>
        )}

        {activeTab === "preferiti" && (
          <div>
            <h2>Preferiti</h2>
            <p>I tuoi alloggi e servizi preferiti.</p>
            <ul className="list-group">
              <li className="list-group-item">Spa Resort</li>
              <li className="list-group-item">Villette con piscina</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default AreaPrivata;
