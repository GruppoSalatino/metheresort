import React, { useState, useEffect } from "react";
import { Link, usePage, Inertia } from "@inertiajs/react";
import '../css/UserArea.css';

const AreaPrivata = () => {
  const { auth } = usePage().props;
  const [activeTab, setActiveTab] = useState("profilo");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!auth || !auth.user) return null;

  // redirect se admin prova ad accedere qui
  useEffect(() => {
    if (auth.user.is_admin) {
      Inertia.visit('/403');
    }
  }, [auth.user]);

  return (
    <div className="d-flex" id="user-dashboard">
      <div className={`sidebar bg-dark text-white min-vh-100 ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-header d-flex justify-content-between align-items-center p-3">
          <h4>Il Mio Account</h4>
          <button className="btn btn-sm btn-outline-light d-md-none" onClick={() => setSidebarOpen(false)}>×</button>
        </div>
        <ul className="nav flex-column p-2">
          <li className="nav-item">
            <button className={`nav-link ${activeTab === "profilo" ? "active" : ""}`} onClick={() => setActiveTab("profilo")}>Profilo</button>
          </li>
          <li className="nav-item">
            <button className={`nav-link ${activeTab === "prenotazioni" ? "active" : ""}`} onClick={() => setActiveTab("prenotazioni")}>Prenotazioni</button>
          </li>
          <li className="nav-item">
            <button className={`nav-link ${activeTab === "preferiti" ? "active" : ""}`} onClick={() => setActiveTab("preferiti")}>Preferiti</button>
          </li>
          <li className="nav-item mt-3">
            <Link href="/logout" method="post" as="button" className="btn btn-outline-light w-100">Logout</Link>
          </li>
        </ul>
      </div>

      <div className="flex-grow-1 p-4">
        <button className="btn btn-dark mb-3 d-md-none" onClick={() => setSidebarOpen(true)}>☰ Menu</button>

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
          </div>
        )}

        {activeTab === "preferiti" && (
          <div>
            <h2>Preferiti</h2>
            <p>I tuoi alloggi e servizi preferiti.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AreaPrivata;
