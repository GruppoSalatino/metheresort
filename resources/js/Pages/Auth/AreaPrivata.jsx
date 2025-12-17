import React, { useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import '../css/UserArea.css';

const AreaPrivata = () => {
  const { props } = usePage();        // dati inviati da Inertia
  const user = props.auth?.user;      // utente loggato
  const [activeTab, setActiveTab] = useState("profilo");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Se i dati utente non sono ancora caricati
  if (!user) {
    return <div className="p-4">Caricamento...</div>;
  }

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    setSidebarOpen(false); // chiude la sidebar su mobile
  };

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
              onClick={() => handleTabClick("profilo")}
            >
              Profilo
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "prenotazioni" ? "active" : ""}`}
              onClick={() => handleTabClick("prenotazioni")}
            >
              Prenotazioni
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "preferiti" ? "active" : ""}`}
              onClick={() => handleTabClick("preferiti")}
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

        {/* Sezioni */}
        {activeTab === "profilo" && (
          <div>
            <h2>Profilo</h2>
            <p>Benvenuto, {user.name}! Qui puoi modificare le tue informazioni personali.</p>
            <button className="btn btn-secondary">Modifica Profilo</button>
          </div>
        )}

        {activeTab === "prenotazioni" && (
          <div>
            <h2>Prenotazioni</h2>
            {props.prenotazioni?.length > 0 ? (
              <ul className="list-group">
                {props.prenotazioni.map((prenotazione, index) => (
                  <li key={index} className="list-group-item">
                    {prenotazione.descrizione} - {prenotazione.data}
                  </li>
                ))}
              </ul>
            ) : (
              <p>Non hai prenotazioni al momento.</p>
            )}
          </div>
        )}

        {activeTab === "preferiti" && (
          <div>
            <h2>Preferiti</h2>
            {props.preferiti?.length > 0 ? (
              <ul className="list-group">
                {props.preferiti.map((item, index) => (
                  <li key={index} className="list-group-item">{item}</li>
                ))}
              </ul>
            ) : (
              <p>Non hai ancora aggiunto preferiti.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AreaPrivata;
