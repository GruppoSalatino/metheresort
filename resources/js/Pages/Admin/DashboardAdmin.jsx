import React, { useState } from "react";
import '../css/DashboardAdmin.css';

const DashboardAdmin = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("prenotazioni"); // tab iniziale

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    setSidebarOpen(false); // chiude sidebar su mobile
  };

  return (
    <div className="dashboard-container d-flex">
      {/* Sidebar */}
      <div className={`sidebar bg-dark text-white p-3 ${sidebarOpen ? "open" : ""}`}>
        <h3 className="mb-4">Resort Admin</h3>
        <ul className="nav flex-column">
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
              className={`nav-link text-white btn-tab ${activeTab === "clienti" ? "active" : ""}`}
              onClick={() => handleTabClick("clienti")}
            >
              <i className="bi bi-people-fill me-2"></i>Clienti
            </button>
          </li>
          <li className="nav-item mb-2">
            <button
              className={`nav-link text-white btn-tab ${activeTab === "camere" ? "active" : ""}`}
              onClick={() => handleTabClick("camere")}
            >
              <i className="bi bi-house-fill me-2"></i>Camere & Servizi
            </button>
          </li>
          <li className="nav-item mb-2">
            <button
              className={`nav-link text-white btn-tab ${activeTab === "statistiche" ? "active" : ""}`}
              onClick={() => handleTabClick("statistiche")}
            >
              <i className="bi bi-bar-chart-fill me-2"></i>Statistiche
            </button>
          </li>
          <li className="nav-item mb-2">
            <button
              className={`nav-link text-white btn-tab ${activeTab === "eventi" ? "active" : ""}`}
              onClick={() => handleTabClick("eventi")}
            >
              <i className="bi bi-gift-fill me-2"></i>Eventi & Offerte
            </button>
          </li>
        </ul>
        <button className="btn btn-outline-light mt-3 d-md-none" onClick={() => setSidebarOpen(false)}>
          Chiudi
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
        {activeTab === "prenotazioni" && (
          <section id="prenotazioni" className="mb-5">
            <h2>Prenotazioni</h2>
            <div className="row g-4">
              <div className="col-md-6 col-lg-4">
                <div className="card hover-card p-3 text-center">
                  <i className="bi bi-calendar-check-fill text-primary mb-3" style={{ fontSize: "2.5rem" }}></i>
                  <h5 className="card-title">Visualizza Prenotazioni</h5>
                  <p className="card-text">Controlla tutte le prenotazioni attive.</p>
                  <button className="btn btn-primary">Vai</button>
                </div>
              </div>
              <div className="col-md-6 col-lg-4">
                <div className="card hover-card p-3 text-center">
                  <i className="bi bi-calendar-minus-fill text-danger mb-3" style={{ fontSize: "2.5rem" }}></i>
                  <h5 className="card-title">Cancella Prenotazioni</h5>
                  <p className="card-text">Rimuovi prenotazioni non confermate.</p>
                  <button className="btn btn-danger">Vai</button>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "clienti" && (
          <section id="clienti" className="mb-5">
            <h2>Clienti</h2>
            <div className="row g-4">
              <div className="col-md-6 col-lg-4">
                <div className="card hover-card p-3 text-center">
                  <i className="bi bi-people-fill text-success mb-3" style={{ fontSize: "2.5rem" }}></i>
                  <h5 className="card-title">Gestisci Clienti</h5>
                  <p className="card-text">Aggiungi, modifica o elimina profili clienti.</p>
                  <button className="btn btn-success">Vai</button>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "camere" && (
          <section id="camere" className="mb-5">
            <h2>Camere & Servizi</h2>
            <div className="row g-4">
              <div className="col-md-6 col-lg-4">
                <div className="card hover-card p-3 text-center">
                  <i className="bi bi-house-fill text-warning mb-3" style={{ fontSize: "2.5rem" }}></i>
                  <h5 className="card-title">Gestisci Camere</h5>
                  <p className="card-text">Modifica camere, prezzi e disponibilità.</p>
                  <button className="btn btn-warning">Vai</button>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "statistiche" && (
          <section id="statistiche" className="mb-5">
            <h2>Statistiche</h2>
            <div className="card hover-card p-3 text-center">
              <i className="bi bi-bar-chart-fill text-info mb-3" style={{ fontSize: "2.5rem" }}></i>
              <h5 className="card-title">Grafici & Report</h5>
              <p className="card-text">Visualizza occupazione, guadagni e recensioni.</p>
              <button className="btn btn-info text-white">Vai</button>
            </div>
          </section>
        )}

        {activeTab === "eventi" && (
          <section id="eventi" className="mb-5">
            <h2>Eventi & Offerte</h2>
            <div className="row g-4">
              <div className="col-md-6 col-lg-4">
                <div className="card hover-card p-3 text-center">
                  <i className="bi bi-gift-fill text-danger mb-3" style={{ fontSize: "2.5rem" }}></i>
                  <h5 className="card-title">Gestisci Eventi</h5>
                  <p className="card-text">Crea e modifica promozioni e pacchetti speciali.</p>
                  <button className="btn btn-danger">Vai</button>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default DashboardAdmin;
