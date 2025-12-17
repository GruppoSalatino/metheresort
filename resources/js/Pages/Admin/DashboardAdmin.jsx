import React, { useState, useEffect } from "react";
import { Link } from "@inertiajs/react";
import { FaUsers, FaBed, FaCalendarCheck, FaChartLine, FaGift, FaBell } from "react-icons/fa";

const DashboardAdmin = () => {
  // Stato per notifiche/eventi
  const [notifications, setNotifications] = useState([
    { id: 1, message: "Nuova prenotazione camera deluxe!", seen: false },
    { id: 2, message: "Offerta weekend SPA pubblicata", seen: false },
  ]);

  // Mostra alert se ci sono notifiche non viste
  useEffect(() => {
    const unseen = notifications.filter(n => !n.seen);
    if (unseen.length > 0) {
      alert(`Hai ${unseen.length} nuove notifiche:\n` + unseen.map(n => n.message).join("\n"));
      // Segna notifiche come viste
      setNotifications(notifications.map(n => ({ ...n, seen: true })));
    }
  }, []);

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="text-dark">Admin Dashboard - Resort</h1>
        <Link 
          href="/logout" 
          method="post" 
          as="button" 
          className="btn btn-outline-danger"
        >
          Logout
        </Link>
      </div>

      <div className="row g-4">
        {/* Notifiche */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 hover-card position-relative">
            <div className="card-body text-center">
              <FaBell size={50} className="mb-3 text-warning"/>
              <h5 className="card-title">Notifiche</h5>
              <p className="card-text">Eventi, nuove prenotazioni, offerte e messaggi importanti.</p>
              {notifications.filter(n => !n.seen).length > 0 && (
                <span className="badge bg-danger position-absolute top-0 end-0 m-2">
                  {notifications.filter(n => !n.seen).length}
                </span>
              )}
              <button className="btn btn-warning mt-2">Visualizza</button>
            </div>
          </div>
        </div>

        {/* Prenotazioni */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 hover-card">
            <div className="card-body text-center">
              <FaCalendarCheck size={50} className="mb-3 text-primary"/>
              <h5 className="card-title">Prenotazioni</h5>
              <p className="card-text">Visualizza, approva o cancella prenotazioni.</p>
              <button className="btn btn-primary">Vai</button>
            </div>
          </div>
        </div>

        {/* Clienti */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 hover-card">
            <div className="card-body text-center">
              <FaUsers size={50} className="mb-3 text-success"/>
              <h5 className="card-title">Clienti</h5>
              <p className="card-text">Aggiungi, modifica o elimina clienti.</p>
              <button className="btn btn-success">Vai</button>
            </div>
          </div>
        </div>

        {/* Camere */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 hover-card">
            <div className="card-body text-center">
              <FaBed size={50} className="mb-3 text-warning"/>
              <h5 className="card-title">Camere & Servizi</h5>
              <p className="card-text">Gestisci camere, prezzi e servizi.</p>
              <button className="btn btn-warning">Vai</button>
            </div>
          </div>
        </div>

        {/* Statistiche */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 hover-card">
            <div className="card-body text-center">
              <FaChartLine size={50} className="mb-3 text-info"/>
              <h5 className="card-title">Statistiche</h5>
              <p className="card-text">Visualizza occupazione, guadagni e recensioni.</p>
              <button className="btn btn-info text-white">Vai</button>
            </div>
          </div>
        </div>

        {/* Eventi e Offerte */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 hover-card">
            <div className="card-body text-center">
              <FaGift size={50} className="mb-3 text-danger"/>
              <h5 className="card-title">Eventi & Offerte</h5>
              <p className="card-text">Gestisci promozioni, pacchetti e offerte speciali.</p>
              <button className="btn btn-danger">Vai</button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hover-card {
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .hover-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.15);
        }
        .badge {
          font-size: 0.9rem;
        }
      `}</style>
    </div>
  );
};

export default DashboardAdmin;
