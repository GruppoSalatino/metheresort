import React, { useState, useEffect } from "react";
import { Inertia } from "@inertiajs/core";
import { usePage } from "@inertiajs/inertia";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import '../css/DashboardAdmin.css';

const DashboardAdmin = () => {
  const [activeTab, setActiveTab] = useState("clienti");
  const { users } = usePage().props; // dati passati da Laravel Inertia

  const handleTabClick = (tab) => setActiveTab(tab);

  // Dati demo per grafico
  const graficoData = [
    { mese: 'Gen', utenti: 30, prenotazioni: 20 },
    { mese: 'Feb', utenti: 50, prenotazioni: 25 },
    { mese: 'Mar', utenti: 40, prenotazioni: 30 },
    { mese: 'Apr', utenti: 70, prenotazioni: 45 },
    { mese: 'Mag', utenti: 60, prenotazioni: 50 },
  ];

  return (
    <div className="dashboard-container d-flex">
      {/* Sidebar */}
      <div className="sidebar bg-dark text-white p-3">
        <h3 className="mb-4">Admin Dashboard</h3>
        <ul className="nav flex-column">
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
          <li className="nav-item mt-4">
            <button className="nav-link text-white btn-logout" onClick={() => Inertia.post('/admin/logout')}>
              <i className="bi bi-box-arrow-right me-2"></i>Logout
            </button>
          </li>
        </ul>
      </div>

      {/* Contenuto principale */}
      <div className="content flex-grow-1 p-4">
        {/* Clienti */}
        {activeTab === "clienti" && (
          <section>
            <h2>Clienti Registrati</h2>
            <table className="table table-striped mt-3">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Nome</th>
                  <th>Email</th>
                  <th>Registrato il</th>
                </tr>
              </thead>
              <tbody>
                {users.filter(u => !u.is_admin).map((user, index) => (
                  <tr key={user.id}>
                    <td>{index + 1}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{new Date(user.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {/* Camere */}
        {activeTab === "camere" && (
          <section>
            <h2>Camere & Servizi</h2>
            <ul className="list-group mt-3">
              <li className="list-group-item">Camera Standard - 20 disponibili</li>
              <li className="list-group-item">Camera Deluxe - 10 disponibili</li>
              <li className="list-group-item">Suite - 5 disponibili</li>
              <li className="list-group-item">Servizio SPA incluso</li>
            </ul>
          </section>
        )}

        {/* Statistiche */}
        {activeTab === "statistiche" && (
          <section>
            <h2>Statistiche Mensili</h2>
            <div className="mt-4" style={{ width: "100%", height: 400 }}>
              <ResponsiveContainer>
                <LineChart data={graficoData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="mese" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="utenti" stroke="#8884d8" />
                  <Line type="monotone" dataKey="prenotazioni" stroke="#82ca9d" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>
        )}

        {/* Eventi */}
        {activeTab === "eventi" && (
          <section>
            <h2>Eventi & Offerte</h2>
            <table className="table table-bordered mt-3">
              <thead>
                <tr>
                  <th>Nome Evento</th>
                  <th>Data</th>
                  <th>Stato</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Pacchetto Weekend</td>
                  <td>20/12/2025</td>
                  <td>Attivo</td>
                </tr>
                <tr>
                  <td>Cena di Natale</td>
                  <td>24/12/2025</td>
                  <td>Prenotazioni Aperte</td>
                </tr>
                <tr>
                  <td>Spa Speciale</td>
                  <td>31/12/2025</td>
                  <td>Disponibile</td>
                </tr>
              </tbody>
            </table>
          </section>
        )}
      </div>
    </div>
  );
};

export default DashboardAdmin;
