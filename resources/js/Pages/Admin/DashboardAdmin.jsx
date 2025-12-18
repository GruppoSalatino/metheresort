import React, { useState, useEffect } from "react";
import { router, usePage } from "@inertiajs/react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../css/DashboardAdmin.css";

const DashboardAdmin = () => {
    const { users = [], flash } = usePage().props;
    const [activeTab, setActiveTab] = useState("clienti");
    const [isOffcanvasOpen, setIsOffcanvasOpen] = useState(false);

    const clienti = users.filter(u => !u.is_admin);
    const admin = users.filter(u => u.is_admin);

    // Toast messaggi flash
    useEffect(() => {
        if (flash?.success) toast.success(flash.success);
        if (flash?.error) toast.error(flash.error);
    }, [flash]);

    return (
        <div className="dashboard-container">

            {/* TOAST */}
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                closeOnClick
                pauseOnHover
                draggable
            />

            {/* BOTTONE HAMBURGER MOBILE */}
            <button
                className="hamburger-btn"
                onClick={() => setIsOffcanvasOpen(true)}
                aria-label="Apri menu"
            >
                <i className="bi bi-list"></i>
            </button>

            {/* SIDEBAR DESKTOP */}
            <aside className="sidebar">
                <div className="sidebar-header">
                    <h3>Admin Panel</h3>
                </div>
                <nav>
                    <button
                        className={activeTab === "clienti" ? "active" : ""}
                        onClick={() => setActiveTab("clienti")}
                    >
                        <i className="bi bi-people-fill me-2"></i> Clienti
                    </button>
                    <button
                        className={activeTab === "admin" ? "active" : ""}
                        onClick={() => setActiveTab("admin")}
                    >
                        <i className="bi bi-shield-lock-fill me-2"></i> Admin
                    </button>
                    <button
                        className={activeTab === "camere" ? "active" : ""}
                        onClick={() => setActiveTab("camere")}
                    >
                        <i className="bi bi-house-door-fill me-2"></i> Camere
                    </button>
                    <button
                        className={activeTab === "prenotazioni" ? "active" : ""}
                        onClick={() => setActiveTab("prenotazioni")}
                    >
                        <i className="bi bi-calendar-check-fill me-2"></i> Prenotazioni
                    </button>
                    <button
                        className={activeTab === "statistiche" ? "active" : ""}
                        onClick={() => setActiveTab("statistiche")}
                    >
                        <i className="bi bi-bar-chart-fill me-2"></i> Statistiche
                    </button>
                </nav>
                <button
                    className="btn-logout"
                    onClick={() => router.post("/admin/logout")}
                >
                    <i className="bi bi-box-arrow-right me-2"></i> Logout
                </button>
            </aside>

            {/* OFFCANVAS MOBILE */}
            <div className={`offcanvas ${isOffcanvasOpen ? "active" : ""}`}>
                <div className="offcanvas-header">
                    {/* Logo "Admin Panel" a sinistra */}
                    <span className="offcanvas-logo">Admin Panel</span>
                    
                    {/* Bottone chiudi a destra */}
                    <button 
                        className="offcanvas-close-btn"
                        onClick={() => setIsOffcanvasOpen(false)}
                        aria-label="Chiudi menu"
                    >
                        <i className="bi bi-x-lg"></i>
                    </button>
                </div>
                <nav className="offcanvas-nav">
                    <button
                        className={activeTab === "clienti" ? "active" : ""}
                        onClick={() => {
                            setActiveTab("clienti");
                            setIsOffcanvasOpen(false);
                        }}
                    >
                        <i className="bi bi-people-fill me-2"></i> Clienti
                    </button>
                    <button
                        className={activeTab === "admin" ? "active" : ""}
                        onClick={() => {
                            setActiveTab("admin");
                            setIsOffcanvasOpen(false);
                        }}
                    >
                        <i className="bi bi-shield-lock-fill me-2"></i> Admin
                    </button>
                    <button
                        className={activeTab === "camere" ? "active" : ""}
                        onClick={() => {
                            setActiveTab("camere");
                            setIsOffcanvasOpen(false);
                        }}
                    >
                        <i className="bi bi-house-door-fill me-2"></i> Camere
                    </button>
                    <button
                        className={activeTab === "prenotazioni" ? "active" : ""}
                        onClick={() => {
                            setActiveTab("prenotazioni");
                            setIsOffcanvasOpen(false);
                        }}
                    >
                        <i className="bi bi-calendar-check-fill me-2"></i> Prenotazioni
                    </button>
                    <button
                        className={activeTab === "statistiche" ? "active" : ""}
                        onClick={() => {
                            setActiveTab("statistiche");
                            setIsOffcanvasOpen(false);
                        }}
                    >
                        <i className="bi bi-bar-chart-fill me-2"></i> Statistiche
                    </button>
                    <button
                        className="btn-logout"
                        onClick={() => {
                            router.post("/admin/logout");
                            setIsOffcanvasOpen(false);
                        }}
                    >
                        <i className="bi bi-box-arrow-right me-2"></i> Logout
                    </button>
                </nav>
            </div>

            {/* OVERLAY MOBILE */}
            {isOffcanvasOpen && (
                <div 
                    className="overlay" 
                    onClick={() => setIsOffcanvasOpen(false)}
                ></div>
            )}

            {/* CONTENUTO */}
            <main className="content">
                {/* --- TABS CONTENT --- */}
                {activeTab === "clienti" && (
                    <>
                        <h2>Clienti Registrati</h2>
                        <div className="table-container">
                            <table className="table table-striped">
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Nome</th>
                                        <th>Email</th>
                                        <th>Data Registrazione</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {clienti.map((u, i) => (
                                        <tr key={u.id}>
                                            <td>{i + 1}</td>
                                            <td><strong>{u.name}</strong></td>
                                            <td>{u.email}</td>
                                            <td>{new Date(u.created_at).toLocaleDateString('it-IT')}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}
                {activeTab === "admin" && (
                    <>
                        <h2>Amministratori</h2>
                        <div className="table-container">
                            <table className="table table-striped">
                                <thead>
                                    <tr>
                                        <th>Nome</th>
                                        <th>Email</th>
                                        <th>Ruolo</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {admin.map(a => (
                                        <tr key={a.id}>
                                            <td><strong>{a.name}</strong></td>
                                            <td>{a.email}</td>
                                            <td><span className="badge bg-success">Admin</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}
                {activeTab === "camere" && (
                    <>
                        <h2>Camere & Servizi</h2>
                        <div className="table-container">
                            <ul className="list-group">
                                <li className="list-group-item">Camera Standard – <strong>20 disponibili</strong></li>
                                <li className="list-group-item">Camera Deluxe – <strong>10 disponibili</strong></li>
                                <li className="list-group-item">Suite – <strong>5 disponibili</strong></li>
                                <li className="list-group-item">SPA – <strong>Inclusa</strong></li>
                                <li className="list-group-item">Piscina – <strong>Aperta</strong></li>
                            </ul>
                        </div>
                    </>
                )}
                {activeTab === "prenotazioni" && (
                    <>
                        <h2>Prenotazioni Recenti</h2>
                        <div className="table-container">
                            <table className="table table-striped">
                                <thead>
                                    <tr>
                                        <th>Cliente</th>
                                        <th>Camera</th>
                                        <th>Check-in</th>
                                        <th>Check-out</th>
                                        <th>Stato</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><strong>Mario Rossi</strong></td>
                                        <td>Suite</td>
                                        <td>20/12/2025</td>
                                        <td>24/12/2025</td>
                                        <td><span className="badge bg-success">Confermata</span></td>
                                    </tr>
                                    <tr>
                                        <td><strong>Anna Verdi</strong></td>
                                        <td>Deluxe</td>
                                        <td>28/12/2025</td>
                                        <td>02/01/2026</td>
                                        <td><span className="badge bg-warning">In attesa</span></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </>
                )}
                {activeTab === "statistiche" && (
                    <>
                        <h2>Statistiche Generali</h2>
                        <div className="row g-4">
                            <div className="col-md-4">
                                <div className="card">
                                    <h5><i className="bi bi-people-fill me-2"></i>Clienti Totali</h5>
                                    <p className="fs-3 fw-bold">{clienti.length}</p>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="card">
                                    <h5><i className="bi bi-house-fill me-2"></i>Camere Totali</h5>
                                    <p className="fs-3 fw-bold">35</p>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="card">
                                    <h5><i className="bi bi-calendar-check-fill me-2"></i>Prenotazioni</h5>
                                    <p className="fs-3 fw-bold">128</p>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </main>
        </div>
    );
};

export default DashboardAdmin;