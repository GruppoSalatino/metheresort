import React, { useState, useEffect } from "react";
import { router, usePage } from "@inertiajs/react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./DashboardAdmin.css";

const DashboardAdmin = () => {
    const { props } = usePage();
    const { users = [], flash, auth } = props;
    
    const [activeTab, setActiveTab] = useState("dashboard");
    const [isOffcanvasOpen, setIsOffcanvasOpen] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    // Filtra utenti per ruolo
    const regularUsers = users.filter(user => !user.is_admin);
    const adminUsers = users.filter(user => user.is_admin);

    // Toast messages da controller Laravel
    useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success, {
                position: "top-right",
                autoClose: 3000,
            });
        }
        if (flash?.error) {
            toast.error(flash.error, {
                position: "top-right",
                autoClose: 5000,
            });
        }
        if (flash?.warning) {
            toast.warning(flash.warning, {
                position: "top-right",
                autoClose: 4000,
            });
        }
        if (flash?.info) {
            toast.info(flash.info, {
                position: "top-right",
                autoClose: 3000,
            });
        }
    }, [flash]);

    // Toggle dark mode
    const toggleDarkMode = () => {
        setIsDarkMode(!isDarkMode);
        document.body.classList.toggle("dark-mode");
        toast.info(`Modalità ${!isDarkMode ? "scura" : "chiara"} attivata`);
    };

    // Filtra utenti per ricerca
    const filteredUsers = regularUsers.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Funzione per eliminare utente
    const handleDeleteUser = (userId) => {
        if (window.confirm("Sei sicuro di voler eliminare questo utente?")) {
            router.delete(`/admin/users/${userId}`, {
                onStart: () => setIsLoading(true),
                onFinish: () => setIsLoading(false),
                preserveScroll: true,
            });
        }
    };

    // Funzione per promuovere a admin
    const handlePromoteToAdmin = (userId) => {
        router.put(`/admin/users/${userId}/promote`, {
            onStart: () => setIsLoading(true),
            onFinish: () => setIsLoading(false),
            preserveScroll: true,
        });
    };

    // Statistiche calcolate dai dati reali
    const stats = {
        totalUsers: users.length,
        regularUsers: regularUsers.length,
        adminUsers: adminUsers.length,
        activeUsers: users.filter(u => u.is_active !== false).length,
        newUsersToday: users.filter(u => {
            const today = new Date();
            const userDate = new Date(u.created_at);
            return userDate.toDateString() === today.toDateString();
        }).length,
    };

    return (
        <div className={`dashboard-admin ${isDarkMode ? "dark-mode" : ""}`}>
            {/* Toast Container - Prende i messaggi dal controller */}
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

            {/* Header */}
            <header className="admin-header">
                <div className="header-left">
                    <button 
                        className="hamburger-btn" 
                        onClick={() => setIsOffcanvasOpen(true)}
                        aria-label="Apri menu"
                        disabled={isLoading}
                    >
                        <i className="bi bi-list"></i>
                    </button>
                    <button 
                        className="sidebar-toggle" 
                        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                        aria-label="Espandi/Comprimi sidebar"
                        disabled={isLoading}
                    >
                        <i className={`bi bi-chevron-${sidebarCollapsed ? "right" : "left"}`}></i>
                    </button>
                    <div className="search-bar">
                        <i className="bi bi-search"></i>
                        <input
                            type="text"
                            placeholder="Cerca utenti..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            disabled={isLoading}
                        />
                    </div>
                </div>
                <div className="header-right">
                    <button 
                        className="theme-toggle" 
                        onClick={toggleDarkMode} 
                        aria-label="Cambia tema"
                        disabled={isLoading}
                    >
                        <i className={`bi bi-${isDarkMode ? "sun" : "moon"}`}></i>
                    </button>
                    <div className="notification-bell">
                        <i className="bi bi-bell"></i>
                        <span className="badge">0</span>
                    </div>
                    <div className="user-profile">
                        <div className="avatar">
                            {auth?.user?.name?.charAt(0) || 'A'}
                        </div>
                        <div className="user-info">
                            <span className="name">{auth?.user?.name || 'Admin'}</span>
                            <span className="role">
                                {auth?.user?.is_admin ? 'Super Admin' : 'Admin'}
                            </span>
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
                        disabled={isLoading}
                    >
                        <i className="bi bi-speedometer2"></i>
                        {!sidebarCollapsed && <span>Dashboard</span>}
                    </button>
                    <button
                        className={`nav-item ${activeTab === "users" ? "active" : ""}`}
                        onClick={() => setActiveTab("users")}
                        disabled={isLoading}
                    >
                        <i className="bi bi-people"></i>
                        {!sidebarCollapsed && <span>Utenti</span>}
                        {!sidebarCollapsed && (
                            <span className="badge badge-primary">{stats.totalUsers}</span>
                        )}
                    </button>
                    <button
                        className={`nav-item ${activeTab === "admins" ? "active" : ""}`}
                        onClick={() => setActiveTab("admins")}
                        disabled={isLoading}
                    >
                        <i className="bi bi-shield-check"></i>
                        {!sidebarCollapsed && <span>Amministratori</span>}
                        {!sidebarCollapsed && (
                            <span className="badge badge-danger">{stats.adminUsers}</span>
                        )}
                    </button>
                    <button
                        className={`nav-item ${activeTab === "activity" ? "active" : ""}`}
                        onClick={() => setActiveTab("activity")}
                        disabled={isLoading}
                    >
                        <i className="bi bi-activity"></i>
                        {!sidebarCollapsed && <span>Attività</span>}
                    </button>
                    <button
                        className={`nav-item ${activeTab === "settings" ? "active" : ""}`}
                        onClick={() => setActiveTab("settings")}
                        disabled={isLoading}
                    >
                        <i className="bi bi-gear"></i>
                        {!sidebarCollapsed && <span>Impostazioni</span>}
                    </button>
                </nav>
                <div className="sidebar-footer">
                    <button 
                        className="logout-btn"
                        onClick={() => router.post('/admin/logout')}
                        disabled={isLoading}
                    >
                        <i className="bi bi-box-arrow-right"></i>
                        {!sidebarCollapsed && <span>Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Offcanvas Mobile */}
            <div className={`mobile-offcanvas ${isOffcanvasOpen ? "open" : ""}`}>
                <div className="offcanvas-header">
                    <h4>Menu</h4>
                    <button 
                        className="close-btn" 
                        onClick={() => setIsOffcanvasOpen(false)}
                        disabled={isLoading}
                    >
                        <i className="bi bi-x-lg"></i>
                    </button>
                </div>
                <nav className="offcanvas-nav">
                    {["dashboard", "users", "admins", "activity", "settings"].map((tab) => (
                        <button
                            key={tab}
                            className={`nav-item ${activeTab === tab ? "active" : ""}`}
                            onClick={() => {
                                setActiveTab(tab);
                                setIsOffcanvasOpen(false);
                            }}
                            disabled={isLoading}
                        >
                            <i className={`bi bi-${getIconForTab(tab)}`}></i>
                            <span>{getTabName(tab)}</span>
                        </button>
                    ))}
                    <button
                        className="logout-btn"
                        onClick={() => {
                            router.post('/admin/logout');
                            setIsOffcanvasOpen(false);
                        }}
                        disabled={isLoading}
                    >
                        <i className="bi bi-box-arrow-right me-2"></i>
                        Logout
                    </button>
                </nav>
            </div>
            
            {isOffcanvasOpen && (
                <div 
                    className="offcanvas-overlay" 
                    onClick={() => setIsOffcanvasOpen(false)}
                ></div>
            )}

            {/* Main Content */}
            <main className={`admin-content ${sidebarCollapsed ? "expanded" : ""}`}>
                {isLoading && (
                    <div className="loading-overlay">
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                )}
                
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
                                            <i className="bi bi-people-fill"></i>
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
                                            <i className="bi bi-person-check-fill"></i>
                                        </div>
                                        <div className="stat-info">
                                            <h3>{stats.activeUsers}</h3>
                                            <p>Utenti Attivi</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-3 col-md-6">
                                    <div className="stat-card">
                                        <div className="stat-icon bg-warning">
                                            <i className="bi bi-shield-fill"></i>
                                        </div>
                                        <div className="stat-info">
                                            <h3>{stats.adminUsers}</h3>
                                            <p>Amministratori</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-3 col-md-6">
                                    <div className="stat-card">
                                        <div className="stat-icon bg-info">
                                            <i className="bi bi-person-plus-fill"></i>
                                        </div>
                                        <div className="stat-info">
                                            <h3>{stats.newUsersToday}</h3>
                                            <p>Nuovi Oggi</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Recent Users */}
                            <div className="row g-4">
                                <div className="col-lg-8">
                                    <div className="card">
                                        <div className="card-header">
                                            <h5>Ultimi Utenti Registrati</h5>
                                            <button 
                                                className="btn btn-sm btn-primary"
                                                onClick={() => setActiveTab("users")}
                                            >
                                                Vedi Tutti
                                            </button>
                                        </div>
                                        <div className="card-body">
                                            <div className="table-responsive">
                                                <table className="table table-hover">
                                                    <thead>
                                                        <tr>
                                                            <th>Nome</th>
                                                            <th>Email</th>
                                                            <th>Data Registrazione</th>
                                                            <th>Stato</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {regularUsers.slice(0, 5).map(user => (
                                                            <tr key={user.id}>
                                                                <td>
                                                                    <div className="d-flex align-items-center">
                                                                        <div className="avatar-sm me-2">
                                                                            {user.name.charAt(0)}
                                                                        </div>
                                                                        {user.name}
                                                                    </div>
                                                                </td>
                                                                <td>{user.email}</td>
                                                                <td>
                                                                    {new Date(user.created_at).toLocaleDateString('it-IT')}
                                                                </td>
                                                                <td>
                                                                    <span className={`badge ${
                                                                        user.email_verified_at 
                                                                        ? 'bg-success' 
                                                                        : 'bg-warning'
                                                                    }`}>
                                                                        {user.email_verified_at ? 'Verificato' : 'Da verificare'}
                                                                    </span>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="card">
                                        <div className="card-header">
                                            <h5>Statistiche Utenti</h5>
                                        </div>
                                        <div className="card-body">
                                            <div className="doughnut-chart">
                                                <div className="chart-labels">
                                                    <div className="chart-label">
                                                        <span className="color-dot bg-primary"></span>
                                                        <span>Utenti Normali: {regularUsers.length}</span>
                                                    </div>
                                                    <div className="chart-label">
                                                        <span className="color-dot bg-danger"></span>
                                                        <span>Admin: {adminUsers.length}</span>
                                                    </div>
                                                </div>
                                            </div>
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
                                <h5>Gestione Utenti ({regularUsers.length})</h5>
                                <div className="d-flex gap-2">
                                    <div className="search-bar-sm">
                                        <i className="bi bi-search"></i>
                                        <input
                                            type="text"
                                            placeholder="Cerca utenti..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            disabled={isLoading}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="card-body">
                                {filteredUsers.length === 0 ? (
                                    <div className="text-center py-5">
                                        <i className="bi bi-people display-4 text-muted"></i>
                                        <p className="mt-3">Nessun utente trovato</p>
                                    </div>
                                ) : (
                                    <div className="table-responsive">
                                        <table className="table table-hover">
                                            <thead>
                                                <tr>
                                                    <th>ID</th>
                                                    <th>Nome</th>
                                                    <th>Email</th>
                                                    <th>Data Registrazione</th>
                                                    <th>Email Verificata</th>
                                                    <th>Azioni</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {filteredUsers.map(user => (
                                                    <tr key={user.id}>
                                                        <td>#{user.id}</td>
                                                        <td>
                                                            <div className="d-flex align-items-center">
                                                                <div className="avatar-sm me-2">
                                                                    {user.name.charAt(0)}
                                                                </div>
                                                                <div>
                                                                    <strong>{user.name}</strong>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td>{user.email}</td>
                                                        <td>
                                                            {new Date(user.created_at).toLocaleDateString('it-IT')}
                                                            <br />
                                                            <small className="text-muted">
                                                                {new Date(user.created_at).toLocaleTimeString('it-IT')}
                                                            </small>
                                                        </td>
                                                        <td>
                                                            <span className={`badge ${
                                                                user.email_verified_at 
                                                                ? 'bg-success' 
                                                                : 'bg-warning'
                                                            }`}>
                                                                {user.email_verified_at ? 'Sì' : 'No'}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            <div className="btn-group">
                                                                <button
                                                                    className="btn btn-sm btn-outline-primary"
                                                                    onClick={() => handlePromoteToAdmin(user.id)}
                                                                    disabled={isLoading}
                                                                    title="Promuovi ad Admin"
                                                                >
                                                                    <i className="bi bi-shield-plus"></i>
                                                                </button>
                                                                <button
                                                                    className="btn btn-sm btn-outline-danger"
                                                                    onClick={() => handleDeleteUser(user.id)}
                                                                    disabled={isLoading}
                                                                    title="Elimina Utente"
                                                                >
                                                                    <i className="bi bi-trash"></i>
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Admins Tab */}
                    {activeTab === "admins" && (
                        <div className="card">
                            <div className="card-header">
                                <h5>Amministratori ({adminUsers.length})</h5>
                            </div>
                            <div className="card-body">
                                <div className="row g-4">
                                    {adminUsers.map(admin => (
                                        <div key={admin.id} className="col-md-6 col-lg-4">
                                            <div className="admin-card">
                                                <div className="admin-card-header">
                                                    <div className="admin-avatar">
                                                        {admin.name.charAt(0)}
                                                    </div>
                                                    <div className="admin-info">
                                                        <h6>{admin.name}</h6>
                                                        <p className="text-muted">{admin.email}</p>
                                                    </div>
                                                    <span className="badge bg-danger">Admin</span>
                                                </div>
                                                <div className="admin-card-body">
                                                    <div className="admin-stats">
                                                        <div className="stat">
                                                            <span className="label">Registrato il:</span>
                                                            <span className="value">
                                                                {new Date(admin.created_at).toLocaleDateString('it-IT')}
                                                            </span>
                                                        </div>
                                                        <div className="stat">
                                                            <span className="label">Ultimo accesso:</span>
                                                            <span className="value">
                                                                {admin.last_login_at 
                                                                    ? new Date(admin.last_login_at).toLocaleDateString('it-IT')
                                                                    : 'Mai'
                                                                }
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Activity Tab */}
                    {activeTab === "activity" && (
                        <div className="card">
                            <div className="card-header">
                                <h5>Attività Recenti</h5>
                            </div>
                            <div className="card-body">
                                <div className="activity-log">
                                    <div className="activity-item">
                                        <div className="activity-icon bg-primary">
                                            <i className="bi bi-person-plus"></i>
                                        </div>
                                        <div className="activity-content">
                                            <h6>Nuovo utente registrato</h6>
                                            <p>Mario Rossi si è registrato al sistema</p>
                                            <small>2 minuti fa</small>
                                        </div>
                                    </div>
                                    <div className="activity-item">
                                        <div className="activity-icon bg-success">
                                            <i className="bi bi-shield-check"></i>
                                        </div>
                                        <div className="activity-content">
                                            <h6>Promozione ad Admin</h6>
                                            <p>Anna Verdi è stata promossa ad amministratore</p>
                                            <small>1 ora fa</small>
                                        </div>
                                    </div>
                                    <div className="activity-item">
                                        <div className="activity-icon bg-warning">
                                            <i className="bi bi-person-dash"></i>
                                        </div>
                                        <div className="activity-content">
                                            <h6>Utente eliminato</h6>
                                            <p>L'utente #45 è stato rimosso dal sistema</p>
                                            <small>3 ore fa</small>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Settings Tab */}
                    {activeTab === "settings" && (
                        <div className="row">
                            <div className="col-lg-6">
                                <div className="card">
                                    <div className="card-header">
                                        <h5>Impostazioni Sistema</h5>
                                    </div>
                                    <div className="card-body">
                                        <form>
                                            <div className="mb-3">
                                                <label className="form-label">Nome Sistema</label>
                                                <input 
                                                    type="text" 
                                                    className="form-control" 
                                                    defaultValue="Admin Panel" 
                                                    disabled={isLoading}
                                                />
                                            </div>
                                            <div className="mb-3">
                                                <label className="form-label">Email Amministratore</label>
                                                <input 
                                                    type="email" 
                                                    className="form-control" 
                                                    defaultValue={auth?.user?.email || ''}
                                                    disabled={isLoading}
                                                />
                                            </div>
                                            <div className="mb-3 form-check">
                                                <input 
                                                    type="checkbox" 
                                                    className="form-check-input" 
                                                    id="notifications"
                                                    disabled={isLoading}
                                                />
                                                <label className="form-check-label" htmlFor="notifications">
                                                    Attiva notifiche email
                                                </label>
                                            </div>
                                            <button 
                                                type="submit" 
                                                className="btn btn-primary"
                                                disabled={isLoading}
                                            >
                                                {isLoading ? 'Salvataggio...' : 'Salva Impostazioni'}
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="card">
                                    <div className="card-header">
                                        <h5>Informazioni Account</h5>
                                    </div>
                                    <div className="card-body">
                                        <div className="user-profile-info">
                                            <div className="info-item">
                                                <span className="label">Nome:</span>
                                                <span className="value">{auth?.user?.name}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="label">Email:</span>
                                                <span className="value">{auth?.user?.email}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="label">Ruolo:</span>
                                                <span className="value badge bg-danger">
                                                    {auth?.user?.is_admin ? 'Amministratore' : 'Utente'}
                                                </span>
                                            </div>
                                            <div className="info-item">
                                                <span className="label">Ultimo accesso:</span>
                                                <span className="value">
                                                    {new Date().toLocaleDateString('it-IT')}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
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
        admins: "shield-check",
        activity: "activity",
        settings: "gear"
    };
    return icons[tab] || "circle";
};

const getTabName = (tab) => {
    const names = {
        dashboard: "Dashboard",
        users: "Utenti",
        admins: "Amministratori",
        activity: "Attività",
        settings: "Impostazioni"
    };
    return names[tab] || tab;
};

export default DashboardAdmin;