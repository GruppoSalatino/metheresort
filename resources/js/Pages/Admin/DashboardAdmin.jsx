import React, { useState } from "react";
import { router, usePage } from "@inertiajs/react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "../css/DashboardAdmin.css";

export default function DashboardAdmin() {
  const [activeTab, setActiveTab] = useState("clienti");
  const { users = [] } = usePage().props;

  const logout = () => {
    router.post(route("admin.logout"));
  };

  const statsData = [
    { mese: "Gen", utenti: 20 },
    { mese: "Feb", utenti: 35 },
    { mese: "Mar", utenti: 30 },
    { mese: "Apr", utenti: 55 },
    { mese: "Mag", utenti: 70 },
  ];

  return (
    <div className="dashboard-container">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <span className="close-btn">✕</span>
        <h3>Admin Panel</h3>

        <nav>
          <button
            className={activeTab === "clienti" ? "active" : ""}
            onClick={() => setActiveTab("clienti")}
          >
            Clienti
          </button>

          <button
            className={activeTab === "camere" ? "active" : ""}
            onClick={() => setActiveTab("camere")}
          >
            Camere
          </button>

          <button
            className={activeTab === "statistiche" ? "active" : ""}
            onClick={() => setActiveTab("statistiche")}
          >
            Statistiche
          </button>
        </nav>

        <button className="btn-logout" onClick={logout}>
          Logout
        </button>
      </aside>

      {/* CONTENT */}
      <main className="content">
        {activeTab === "clienti" && (
          <>
            <h2>Clienti registrati</h2>
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Nome</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                {users
                  .filter((u) => !u.is_admin)
                  .map((u, i) => (
                    <tr key={u.id}>
                      <td>{i + 1}</td>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </>
        )}

        {activeTab === "statistiche" && (
          <>
            <h2>Statistiche</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={statsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mese" />
                <YAxis />
                <Tooltip />
                <Line dataKey="utenti" stroke="#4f46e5" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </>
        )}
      </main>
    </div>
  );
}
