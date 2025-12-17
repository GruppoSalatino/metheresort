import React, { useState, useEffect } from "react";
import '../css/DashboardAdmin.css';

const DashboardAdmin = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [notifications, setNotifications] = useState([
    { id: 1, message: "Nuova prenotazione camera deluxe!", seen: false },
    { id: 2, message: "Offerta weekend SPA pubblicata", seen: false },
  ]);

  // Mostra alert per nuove notifiche
  useEffect(() => {
    const unseen = notifications.filter(n => !n.seen);
    if (unseen.length > 0) {
      alert(
        `Hai ${unseen.length} nuove notifiche:\n` +
          unseen.map(n => n.message).join("\n")
      );
      setNotifications(notifications.map(n => ({ ...n, seen: true })));
    }
  }, []);

  useEffect(() => {
    if (!page.props.auth.user.is_admin) {
      window.location.href = '/'; // rimanda alla home se non admin
    }
  }, []);

  return (
    <div className="dashboard-container d-flex">
      {/* Sidebar */}
      <div className={`sidebar bg-dark text-white p-3 ${sidebarOpen ? "open" : ""}`}>
        <h3 className="mb-4">Resort Admin</h3>
        <ul className="nav flex-column">
          <li className="nav-item mb-2">
            <a href="#notifiche" className="nav-link text-white">
              <i className="bi bi-bell-fill me-2"></i>Notifiche
            </a>
          </li>
          <li className="nav-item mb-2">
            <a href="#prenotazioni" className="nav-link text-white">
              <i className="bi bi-calendar-check-fill me-2"></i>Prenotazioni
            </a>
          </li>
          <li className="nav-item mb-2">
            <a href="#clienti" className="nav-link text-white">
              <i className="bi bi-people-fill me-2"></i>Clienti
            </a>
          </li>
          <li className="nav-item mb-2">
            <a href="#camere" className="nav-link text-white">
              <i className="bi bi-house-fill me-2"></i>Camere & Servizi
            </a>
          </li>
          <li className="nav-item mb-2">
            <a href="#statistiche" className="nav-link text-white">
              <i className="bi bi-bar-chart-fill me-2"></i>Statistiche
            </a>
          </li>
          <li className="nav-item mb-2">
            <a href="#eventi" className="nav-link text-white">
              <i className="bi bi-gift-fill me-2"></i>Eventi & Offerte
            </a>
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

        <div id="notifiche" className="mb-5">
          <h2>Notifiche</h2>
          {notifications.length === 0 ? (
            <p>Nessuna notifica</p>
          ) : (
            <ul className="list-group">
              {notifications.map((n) => (
                <li key={n.id} className="list-group-item d-flex justify-content-between align-items-center">
                  {n.message}
                  {!n.seen && <span className="badge bg-danger">Nuova</span>}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div id="prenotazioni" className="mb-5">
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
        </div>

        <div id="clienti" className="mb-5">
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
        </div>

        <div id="camere" className="mb-5">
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
        </div>

        <div id="statistiche" className="mb-5">
          <h2>Statistiche</h2>
          <div className="card hover-card p-3 text-center">
            <i className="bi bi-bar-chart-fill text-info mb-3" style={{ fontSize: "2.5rem" }}></i>
            <h5 className="card-title">Grafici & Report</h5>
            <p className="card-text">Visualizza occupazione, guadagni e recensioni.</p>
            <button className="btn btn-info text-white">Vai</button>
          </div>
        </div>

        <div id="eventi" className="mb-5">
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
        </div>
      </div>
    </div>
  );
};

export default DashboardAdmin;
