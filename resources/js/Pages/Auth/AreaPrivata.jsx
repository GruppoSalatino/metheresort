import React, { useState } from "react";
import { Inertia } from "@inertiajs/inertia";
import '../css/UserArea.css';

const AreaPrivata = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("prenotazioni"); // tab iniziale

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    setSidebarOpen(false); // chiude sidebar su mobile
  };

  const handleLogout = () => {
    Inertia.post('/logout'); // chiama il logout su Laravel
  };

  return (
    <div className="dashboard-container d-flex">
      {/* Sidebar */}
      <div className={`sidebar bg-dark text-white p-3 ${sidebarOpen ? "open" : ""}`}>
        {/* Bottone Chiudi in alto a destra */}
        <button
          className="btn btn-outline-light d-md-none position-absolute top-0 end-0 m-2"
          onClick={() => setSidebarOpen(false)}
          style={{ fontSize: "1.2rem", padding: "0.25rem 0.5rem" }}
        >
          ✕
        </button>

        <h3 className="mb-4">Area Utente</h3>
        <ul className="nav flex-column">
          <li className="nav-item mb-2">
            <button
              className={`nav-link text-white btn-tab ${activeTab === "profilo" ? "active" : ""}`}
              onClick={() => handleTabClick("profilo")}
            >
              <i className="bi bi-person-fill me-2"></i>Profilo
            </button>
          </li>
          <li className="nav-item mb-2">
            <button
              className={`nav-link text-white btn-tab ${activeTab === "prenotazioni" ? "active" : ""}`}
              onClick={() => handleTabClick("prenotazioni")}
            >
              <i className="bi bi-calendar-check-fill me-2"></i>Prenotazioni
            </button>
          </li>
          <li className="nav-item mb-2">
            <button
              className={`nav-link text-white btn-tab ${activeTab === "pagamenti" ? "active" : ""}`}
              onClick={() => handleTabClick("pagamenti")}
            >
              <i className="bi bi-credit-card-fill me-2"></i>Pagamenti
            </button>
          </li>
          <li className="nav-item mb-2">
            <button
              className={`nav-link text-white btn-tab ${activeTab === "messaggi" ? "active" : ""}`}
              onClick={() => handleTabClick("messaggi")}
            >
              <i className="bi bi-envelope-fill me-2"></i>Messaggi
            </button>
          </li>
          <li className="nav-item mb-2">
            <button
              className={`nav-link text-white btn-tab ${activeTab === "offerte" ? "active" : ""}`}
              onClick={() => handleTabClick("offerte")}
            >
              <i className="bi bi-gift-fill me-2"></i>Offerte
            </button>
          </li>
        </ul>

        {/* Bottone Logout */}
        <button
          className="btn btn-danger mt-3 w-100"
          onClick={handleLogout}
        >
          <i className="bi bi-box-arrow-right me-2"></i>Logout
        </button>
      </div>

      {/* Contenuto principale */}
      <div className="content flex-grow-1 p-4">
        <button
          className="btn btn-dark mb-3 d-md-none"
          onClick={() => setSidebarOpen(true)}
        >
          <i className="bi bi-list"></i> Menu
        </button>

        {/* Sezioni */}
        {activeTab === "profilo" && (
          <section id="profilo" className="mb-5">
            <h2>Profilo</h2>
            <p>Visualizza e modifica le informazioni del tuo profilo.</p>
          </section>
        )}

        {activeTab === "prenotazioni" && (
          <section id="prenotazioni" className="mb-5">
            <h2>Prenotazioni</h2>
            <p>Controlla tutte le tue prenotazioni attive e passate.</p>
          </section>
        )}

        {activeTab === "pagamenti" && (
          <section id="pagamenti" className="mb-5">
            <h2>Pagamenti</h2>
            <p>Visualizza e gestisci i tuoi pagamenti e fatture.</p>
          </section>
        )}

        {activeTab === "messaggi" && (
          <section id="messaggi" className="mb-5">
            <h2>Messaggi</h2>
            <p>Leggi e invia messaggi al resort per richieste o informazioni.</p>
          </section>
        )}

        {activeTab === "offerte" && (
          <section id="offerte" className="mb-5">
            <h2>Offerte</h2>
            <p>Scopri le ultime promozioni e pacchetti disponibili.</p>
          </section>
        )}
      </div>
    </div>
  );
};

export default AreaPrivata;
