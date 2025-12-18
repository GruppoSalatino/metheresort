import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./css/DashboardAdmin.css";

const DashboardAdmin = () => {
    const [activeTab, setActiveTab] = useState("dashboard");
    const [isOffcanvasOpen, setIsOffcanvasOpen] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    // Simulazione dati
    const users = [
        { id: 1, name: "Mario Rossi", email: "mario@example.com", role: "user", status: "active", date: "2024-01-15" },
        { id: 2, name: "Anna Verdi", email: "anna@example.com", role: "user", status: "active", date: "2024-01-20" },
        { id: 3, name: "Luigi Bianchi", email: "luigi@example.com", role: "admin", status: "active", date: "2024-01-10" },
        { id: 4, name: "Giulia Neri", email: "giulia@example.com", role: "user", status: "inactive", date: "2024-01-25" },
        { id: 5, name: "Paolo Gialli", email: "paolo@example.com", role: "user", status: "active", date: "2024-01-30" }
    ];

    const rooms = [
        { id: 1, name: "Suite Presidenziale", type: "suite", price: "€500", status: "available", amenities: ["WiFi", "TV", "Minibar", "Jacuzzi"] },
        { id: 2, name: "Camera Deluxe", type: "deluxe", price: "€300", status: "occupied", amenities: ["WiFi", "TV", "Balcone"] },
        { id: 3, name: "Camera Standard", type: "standard", price: "€150", status: "maintenance", amenities: ["WiFi", "TV"] },
        { id: 4, name: "Camera Familiare", type: "family", price: "€250", status: "available", amenities: ["WiFi", "TV", "2 Letti"] }
    ];

    const bookings = [
        { id: 1, guest: "Mario Rossi", room: "Suite Presidenziale", checkin: "2024-02-01", checkout: "2024-02-05", status: "confirmed", total: "€2000" },
        { id: 2, guest: "Anna Verdi", room: "Camera Deluxe", checkin: "2024-02-10", checkout: "2024-02-15", status: "pending", total: "€1500" },
        { id: 3, guest: "Luigi Bianchi", room: "Camera Standard", checkin: "2024-01-28", checkout: "2024-01-30", status: "cancelled", total: "€300" }
    ];

    // Toast di benvenuto
    useEffect(() => {
        toast.success("Benvenuto nell'Admin Panel!", {
            position: "top-right",
            autoClose: 3000,
        });
    }, []);

    // Filtra utenti per ricerca
    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Toggle dark mode
    const toggleDarkMode = () => {
        setIsDarkMode(!isDarkMode);
        document.body.classList.toggle("dark-mode");
        toast.info(`Modalità ${!isDarkMode ? "scura" : "chiara"} attivata`);
    };

    // Statistiche
    const stats = {
        totalUsers: users.length,
        activeUsers: users.filter(u => u.status === "active").length,
        totalRooms: rooms.length,
        availableRooms: rooms.filter(r => r.status === "available").length,
        totalBookings: bookings.length,
        confirmedBookings: bookings.filter(b => b.status === "confirmed").length,
        revenue: "€15,750",
        occupancyRate: "78%"
    };

    return (
        <div className={`dashboard-admin ${isDarkMode ? "dark-mode" : ""}`}>
            {/* Toast Container */}
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme={isDarkMode ? "dark" : "light"}
            />

            {/* Header Topbar */}
            <header className="admin-header">
                <div className="header-left">
                    <button 
                        className="hamburger-btn" 
                        onClick={() => setIsOffcanvasOpen(true)}
                        aria-label="Apri menu"
                    >
                        <i className="bi bi-list"></i>
                    </button>
                    <button 
                        className="sidebar-toggle" 
                        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                        aria-label="Espandi/Comprimi sidebar"
                    >
                        <i className={`bi bi-chevron-${sidebarCollapsed ? "right" : "left"}`}></i>
                    </button>
                    <div className="search-bar">
                        <i className="bi bi-search"></i>
                        <input
                            type="text"
                            placeholder="Cerca utenti, camere..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
                <div className="header-right">
                    <button className="theme-toggle" onClick={toggleDarkMode} aria-label="Cambia tema">
                        <i className={`bi bi-${isDarkMode ? "sun" : "moon"}`}></i>
                    </button>
                    <div className="notification-bell">
                        <i className="bi bi-bell"></i>
                        <span className="badge">3</span>
                    </div>
                    <div className="user-profile">
                        <div className="avatar">A</div>
                        <div className="user-info">
                            <span className="name">Admin</span>
                            <span className="role">Super Admin</span>
                        </div>
                        <i className="bi bi-chevron-down"></i>
                    </div>
                </div>
            </header>

            {/* Sidebar Desktop */}
            <aside className={`admin-sidebar ${sidebarCollapsed ? "collapsed" : ""}`}>
                <div className="sidebar-logo">
                    <i className="bi bi-shield-lock"></i>
                    {!sidebarCollapsed && <h3>Admin Panel</h3>}
                </div>
                <nav className="sidebar-nav">
                    <button
                        className={`nav-item ${activeTab === "dashboard" ? "active" : ""}`}
                        onClick={() => setActiveTab("dashboard")}
                    >
                        <i className="bi bi-speedometer2"></i>
                        {!sidebarCollapsed && <span>Dashboard</span>}
                    </button>
                    <button
                        className={`nav-item ${activeTab === "users" ? "active" : ""}`}
                        onClick={() => setActiveTab("users")}
                    >
                        <i className="bi bi-people"></i>
                        {!sidebarCollapsed && <span>Utenti</span>}
                        {!sidebarCollapsed && <span className="badge">{stats.totalUsers}</span>}
                    </button>
                    <button
                        className={`nav-item ${activeTab === "rooms" ? "active" : ""}`}
                        onClick={() => setActiveTab("rooms")}
                    >
                        <i className="bi bi-house-door"></i>
                        {!sidebarCollapsed && <span>Camere</span>}
                        {!sidebarCollapsed && <span className="badge">{stats.totalRooms}</span>}
                    </button>
                    <button
                        className={`nav-item ${activeTab === "bookings" ? "active" : ""}`}
                        onClick={() => setActiveTab("bookings")}
                    >
                        <i className="bi bi-calendar-check"></i>
                        {!sidebarCollapsed && <span>Prenotazioni</span>}
                        {!sidebarCollapsed && <span className="badge">{stats.totalBookings}</span>}
                    </button>
                    <button
                        className={`nav-item ${activeTab === "reports" ? "active" : ""}`}
                        onClick={() => setActiveTab("reports")}
                    >
                        <i className="bi bi-bar-chart"></i>
                        {!sidebarCollapsed && <span>Report</span>}
                    </button>
                    <button
                        className={`nav-item ${activeTab === "settings" ? "active" : ""}`}
                        onClick={() => setActiveTab("settings")}
                    >
                        <i className="bi bi-gear"></i>
                        {!sidebarCollapsed && <span>Impostazioni</span>}
                    </button>
                </nav>
                <div className="sidebar-footer">
                    <button className="logout-btn">
                        <i className="bi bi-box-arrow-right"></i>
                        {!sidebarCollapsed && <span>Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Offcanvas Mobile */}
            <div className={`mobile-offcanvas ${isOffcanvasOpen ? "open" : ""}`}>
                <div className="offcanvas-header">
                    <h4>Menu</h4>
                    <button className="close-btn" onClick={() => setIsOffcanvasOpen(false)}>
                        <i className="bi bi-x-lg"></i>
                    </button>
                </div>
                <nav className="offcanvas-nav">
                    {["dashboard", "users", "rooms", "bookings", "reports", "settings"].map((tab) => (
                        <button
                            key={tab}
                            className={`nav-item ${activeTab === tab ? "active" : ""}`}
                            onClick={() => {
                                setActiveTab(tab);
                                setIsOffcanvasOpen(false);
                            }}
                        >
                            <i className={`bi bi-${getIconForTab(tab)}`}></i>
                            <span>{getTabName(tab)}</span>
                        </button>
                    ))}
                </nav>
            </div>
            {isOffcanvasOpen && (
                <div className="offcanvas-overlay" onClick={() => setIsOffcanvasOpen(false)}></div>
            )}

            {/* Main Content */}
            <main className={`admin-content ${sidebarCollapsed ? "expanded" : ""}`}>
                <div className="container-fluid">
                    {/* Page Header */}
                    <div className="page-header">
                        <h1 className="page-title">{getTabName(activeTab)}</h1>
                        <nav className="breadcrumb">
                            <span>Admin</span>
                            <i className="bi bi-chevron-right"></i>
                            <span className="active">{getTabName(activeTab)}</span>
                        </nav>
                    </div>

                    {/* Dashboard Tab */}
                    {activeTab === "dashboard" && (
                        <>
                            {/* Stats Cards */}
                            <div className="row g-4 mb-4">
                                <div className="col-xl-3 col-md-6">
                                    <div className="stat-card">
                                        <div className="stat-icon bg-primary">
                                            <i className="bi bi-people"></i>
                                        </div>
                                        <div className="stat-info">
                                            <h3>{stats.totalUsers}</h3>
                                            <p>Utenti Totali</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-3 col-md-6">
                                    <div className="stat-card">
                                        <div className="stat-icon bg-success">
                                            <i className="bi bi-house-door"></i>
                                        </div>
                                        <div className="stat-info">
                                            <h3>{stats.availableRooms}/{stats.totalRooms}</h3>
                                            <p>Camere Disponibili</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-3 col-md-6">
                                    <div className="stat-card">
                                        <div className="stat-icon bg-warning">
                                            <i className="bi bi-calendar-check"></i>
                                        </div>
                                        <div className="stat-info">
                                            <h3>{stats.confirmedBookings}</h3>
                                            <p>Prenotazioni Attive</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-3 col-md-6">
                                    <div className="stat-card">
                                        <div className="stat-icon bg-info">
                                            <i className="bi bi-currency-euro"></i>
                                        </div>
                                        <div className="stat-info">
                                            <h3>{stats.revenue}</h3>
                                            <p>Fatturato Mensile</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Charts & Recent Activity */}
                            <div className="row g-4">
                                <div className="col-xl-8">
                                    <div className="card">
                                        <div className="card-header">
                                            <h5>Occupazione Camere</h5>
                                        </div>
                                        <div className="card-body">
                                            <div className="chart-placeholder">
                                                <i className="bi bi-bar-chart"></i>
                                                <p>Grafico occupazione camere</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-4">
                                    <div className="card">
                                        <div className="card-header">
                                            <h5>Attività Recenti</h5>
                                        </div>
                                        <div className="card-body">
                                            <ul className="activity-list">
                                                <li>
                                                    <i className="bi bi-check-circle-fill text-success"></i>
                                                    <span>Nuova prenotazione #1234</span>
                                                    <small>2 minuti fa</small>
                                                </li>
                                                <li>
                                                    <i className="bi bi-person-plus-fill text-primary"></i>
                                                    <span>Nuovo utente registrato</span>
                                                    <small>1 ora fa</small>
                                                </li>
                                                <li>
                                                    <i className="bi bi-x-circle-fill text-danger"></i>
                                                    <span>Prenotazione #1221 cancellata</span>
                                                    <small>3 ore fa</small>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Users Tab */}
                    {activeTab === "users" && (
                        <div className="card">
                            <div className="card-header">
                                <h5>Gestione Utenti</h5>
                                <button className="btn btn-primary">
                                    <i className="bi bi-plus"></i> Nuovo Utente
                                </button>
                            </div>
                            <div className="card-body">
                                <div className="table-responsive">
                                    <table className="table table-hover">
                                        <thead>
                                            <tr>
                                                <th>ID</th>
                                                <th>Nome</th>
                                                <th>Email</th>
                                                <th>Ruolo</th>
                                                <th>Stato</th>
                                                <th>Data Registrazione</th>
                                                <th>Azioni</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredUsers.map(user => (
                                                <tr key={user.id}>
                                                    <td>#{user.id}</td>
                                                    <td>
                                                        <div className="d-flex align-items-center">
                                                            <div className="avatar-sm me-2">{user.name.charAt(0)}</div>
                                                            {user.name}
                                                        </div>
                                                    </td>
                                                    <td>{user.email}</td>
                                                    <td>
                                                        <span className={`badge ${user.role === "admin" ? "bg-danger" : "bg-secondary"}`}>
                                                            {user.role}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <span className={`status-badge ${user.status}`}>
                                                            {user.status === "active" ? "Attivo" : "Inattivo"}
                                                        </span>
                                                    </td>
                                                    <td>{new Date(user.date).toLocaleDateString('it-IT')}</td>
                                                    <td>
                                                        <button className="btn btn-sm btn-outline-primary me-2">
                                                            <i className="bi bi-pencil"></i>
                                                        </button>
                                                        <button className="btn btn-sm btn-outline-danger">
                                                            <i className="bi bi-trash"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Rooms Tab */}
                    {activeTab === "rooms" && (
                        <div className="row g-4">
                            {rooms.map(room => (
                                <div key={room.id} className="col-md-6 col-xl-3">
                                    <div className="room-card">
                                        <div className="room-image">
                                            <span className="room-status">{room.status}</span>
                                            <div className="room-type">{room.type}</div>
                                        </div>
                                        <div className="room-info">
                                            <h6>{room.name}</h6>
                                            <p className="room-price">{room.price}/notte</p>
                                            <div className="room-amenities">
                                                {room.amenities.map((amenity, index) => (
                                                    <span key={index} className="amenity">{amenity}</span>
                                                ))}
                                            </div>
                                            <div className="room-actions">
                                                <button className="btn btn-sm btn-outline-primary">Modifica</button>
                                                <button className="btn btn-sm btn-outline-secondary">Dettagli</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Bookings Tab */}
                    {activeTab === "bookings" && (
                        <div className="card">
                            <div className="card-header">
                                <h5>Prenotazioni</h5>
                                <div className="filter-buttons">
                                    <button className="btn btn-outline-primary active">Tutte</button>
                                    <button className="btn btn-outline-primary">Confermate</button>
                                    <button className="btn btn-outline-primary">In Attesa</button>
                                </div>
                            </div>
                            <div className="card-body">
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <th>ID Prenotazione</th>
                                            <th>Ospite</th>
                                            <th>Camera</th>
                                            <th>Check-in / Check-out</th>
                                            <th>Totale</th>
                                            <th>Stato</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {bookings.map(booking => (
                                            <tr key={booking.id}>
                                                <td>#{booking.id}</td>
                                                <td>{booking.guest}</td>
                                                <td>{booking.room}</td>
                                                <td>
                                                    <div>{new Date(booking.checkin).toLocaleDateString('it-IT')}</div>
                                                    <div>{new Date(booking.checkout).toLocaleDateString('it-IT')}</div>
                                                </td>
                                                <td>{booking.total}</td>
                                                <td>
                                                    <span className={`booking-status ${booking.status}`}>
                                                        {booking.status === "confirmed" ? "Confermata" : 
                                                         booking.status === "pending" ? "In Attesa" : "Cancellata"}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* Reports Tab */}
                    {activeTab === "reports" && (
                        <div className="card">
                            <div className="card-header">
                                <h5>Report e Statistiche</h5>
                            </div>
                            <div className="card-body">
                                <div className="row g-4">
                                    <div className="col-md-4">
                                        <div className="report-card">
                                            <i className="bi bi-graph-up"></i>
                                            <h4>Report Occupazione</h4>
                                            <p>Analisi mensile occupazione camere</p>
                                        </div>
                                    </div>
                                    <div className="col-md-4">
                                        <div className="report-card">
                                            <i className="bi bi-cash-stack"></i>
                                            <h4>Report Finanziario</h4>
                                            <p>Entrate e spese mensili</p>
                                        </div>
                                    </div>
                                    <div className="col-md-4">
                                        <div className="report-card">
                                            <i className="bi bi-person-lines-fill"></i>
                                            <h4>Report Clienti</h4>
                                            <p>Analisi comportamento clienti</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Settings Tab */}
                    {activeTab === "settings" && (
                        <div className="card">
                            <div className="card-header">
                                <h5>Impostazioni Sistema</h5>
                            </div>
                            <div className="card-body">
                                <form>
                                    <div className="mb-3">
                                        <label className="form-label">Nome Hotel</label>
                                        <input type="text" className="form-control" defaultValue="Grand Hotel" />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Email Notifiche</label>
                                        <input type="email" className="form-control" defaultValue="admin@hotel.com" />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Fuso Orario</label>
                                        <select className="form-select">
                                            <option>Europe/Rome</option>
                                            <option>UTC</option>
                                        </select>
                                    </div>
                                    <button type="submit" className="btn btn-primary">Salva Impostazioni</button>
                                </form>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

// Helper functions
const getIconForTab = (tab) => {
    const icons = {
        dashboard: "speedometer2",
        users: "people",
        rooms: "house-door",
        bookings: "calendar-check",
        reports: "bar-chart",
        settings: "gear"
    };
    return icons[tab] || "circle";
};

const getTabName = (tab) => {
    const names = {
        dashboard: "Dashboard",
        users: "Utenti",
        rooms: "Camere",
        bookings: "Prenotazioni",
        reports: "Report",
        settings: "Impostazioni"
    };
    return names[tab] || tab;
};

export default DashboardAdmin;