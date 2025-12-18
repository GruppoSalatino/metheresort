import React, { useState, useEffect } from "react";
import { router, usePage } from "@inertiajs/react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../css/DashboardAdmin.css";

const DashboardAdmin = () => {
    const { props } = usePage();
    const { users = [], flash, auth, settings: initialSettings } = props;
    
    const [activeTab, setActiveTab] = useState("dashboard");
    const [isOffcanvasOpen, setIsOffcanvasOpen] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [settings, setSettings] = useState({
        siteName: initialSettings?.site_name || "Admin Panel",
        adminEmail: initialSettings?.admin_email || auth?.user?.email || "",
        timezone: initialSettings?.timezone || "Europe/Rome",
        emailNotifications: initialSettings?.email_notifications || true,
        itemsPerPage: initialSettings?.items_per_page || 10,
        maintenanceMode: initialSettings?.maintenance_mode || false
    });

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

    // Inizializza dark mode da localStorage o preferenze sistema
    useEffect(() => {
        const savedDarkMode = localStorage.getItem('darkMode') === 'true';
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const defaultDark = savedDarkMode || prefersDark;
        
        setIsDarkMode(defaultDark);
        if (defaultDark) {
            document.body.classList.add('dark-mode');
        }
    }, []);

    // Salva dark mode in localStorage
    useEffect(() => {
        localStorage.setItem('darkMode', isDarkMode.toString());
    }, [isDarkMode]);

    // Funzione di logout
    const handleLogout = (e) => {
        e?.preventDefault();
        
        if (isLoading) return;
        
        router.post('/admin/logout', {}, {
            onStart: () => setIsLoading(true),
            onFinish: () => setIsLoading(false),
            preserveState: false,
            replace: true
        });
    };

    // Toggle dark mode
    const toggleDarkMode = () => {
        const newMode = !isDarkMode;
        setIsDarkMode(newMode);
        document.body.classList.toggle("dark-mode", newMode);
        toast.info(`Modalità ${newMode ? "scura" : "chiara"} attivata`);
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

    // Salva impostazioni
    const handleSaveSettings = (e) => {
        e.preventDefault();
        
        router.post('/admin/settings', settings, {
            onStart: () => setIsLoading(true),
            onFinish: () => setIsLoading(false),
            preserveScroll: true,
            onSuccess: () => {
                toast.success("Impostazioni salvate con successo!");
                // Rilancia la pagina per aggiornare i dati
                router.reload({ only: ['settings'] });
            },
            onError: (errors) => {
                toast.error("Errore nel salvataggio delle impostazioni");
            }
        });
    };

    // Gestione cambio impostazioni
    const handleSettingChange = (key, value) => {
        setSettings(prev => ({
            ...prev,
            [key]: value
        }));
    };

    // Statistiche calcolate dai dati reali
    const stats = {
        totalUsers: users.length,
        regularUsers: regularUsers.length,
        adminUsers: adminUsers.length,
        activeUsers: users.filter(u => u.email_verified_at).length,
        newUsersToday: users.filter(u => {
            const today = new Date();
            const userDate = new Date(u.created_at);
            return userDate.toDateString() === today.toDateString();
        }).length,
        pendingVerification: users.filter(u => !u.email_verified_at).length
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

            {/* Loading Overlay */}
            {isLoading && (
                <div className="loading-overlay">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Caricamento...</span>
                    </div>
                </div>
            )}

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
                        {stats.pendingVerification > 0 && (
                            <span className="badge">{stats.pendingVerification}</span>
                        )}
                    </div>
                    <div className="user-profile-dropdown">
                        <div className="user-profile-trigger">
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
                        <div className="user-profile-menu">
                            <div className="menu-header">
                                <div className="avatar-lg">
                                    {auth?.user?.name?.charAt(0) || 'A'}
                                </div>
                                <div>
                                    <h6>{auth?.user?.name || 'Admin'}</h6>
                                    <p>{auth?.user?.email || ''}</p>
                                </div>
                            </div>
                            <div className="menu-divider"></div>
                            <button className="menu-item">
                                <i className="bi bi-person"></i>
                                <span>Profilo</span>
                            </button>
                            <button className="menu-item">
                                <i className="bi bi-gear"></i>
                                <span>Impostazioni</span>
                            </button>
                            <div className="menu-divider"></div>
                            <button 
                                className="menu-item text-danger" 
                                onClick={handleLogout}
                                disabled={isLoading}
                            >
                                <i className="bi bi-box-arrow-right"></i>
                                <span>Logout</span>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Sidebar Desktop */}
            <aside className={`admin-sidebar ${sidebarCollapsed ? "collapsed" : ""}`}>
                <div className="sidebar-logo">
                    <i className="bi bi-shield-lock"></i>
                    {!sidebarCollapsed && <h3>{settings.siteName}</h3>}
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
                    <div className="system-status">
                        <div className="status-indicator online"></div>
                        {!sidebarCollapsed && <span>Sistema Online</span>}
                    </div>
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
                    <div className="offcanvas-footer">
                        <button 
                            className="logout-btn"
                            onClick={handleLogout}
                            disabled={isLoading}
                        >
                            <i className="bi bi-box-arrow-right me-2"></i>
                            Logout
                        </button>
                    </div>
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
                <div className="container-fluid">
                    {/* Page Header */}
                    <div className="page-header">
                        <div>
                            <h1 className="page-title">{getTabName(activeTab)}</h1>
                            <nav className="breadcrumb">
                                <span>Admin</span>
                                <i className="bi bi-chevron-right mx-2"></i>
                                <span className="active">{getTabName(activeTab)}</span>
                            </nav>
                        </div>
                        {activeTab === "users" && (
                            <div className="header-actions">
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
                        )}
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
                                            <i className="bi bi-clock-history"></i>
                                        </div>
                                        <div className="stat-info">
                                            <h3>{stats.pendingVerification}</h3>
                                            <p>Da Verificare</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Recent Users */}
                            <div className="row g-4">
                                <div className="col-lg-8">
                                    <div className="card">
                                        <div className="card-header d-flex justify-content-between align-items-center">
                                            <h5 className="mb-0">Ultimi Utenti Registrati</h5>
                                            <button 
                                                className="btn btn-sm btn-primary"
                                                onClick={() => setActiveTab("users")}
                                                disabled={isLoading}
                                            >
                                                Vedi Tutti
                                            </button>
                                        </div>
                                        <div className="card-body">
                                            <div className="table-responsive">
                                                <table className="table table-hover mb-0">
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
                                                                        <div className="avatar-sm me-3">
                                                                            {user.name.charAt(0)}
                                                                        </div>
                                                                        <div>
                                                                            <div className="fw-medium">{user.name}</div>
                                                                            <small className="text-muted">ID: #{user.id}</small>
                                                                        </div>
                                                                    </div>
                                                                </td>
                                                                <td>{user.email}</td>
                                                                <td>
                                                                    <div>{new Date(user.created_at).toLocaleDateString('it-IT')}</div>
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
                                                                        {user.email_verified_at ? 'Verificato' : 'In attesa'}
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
                                            <h5 className="mb-0">Statistiche Utenti</h5>
                                        </div>
                                        <div className="card-body">
                                            <div className="chart-container">
                                                <div className="chart-pie">
                                                    <div className="pie-slice primary" style={{width: `${(stats.regularUsers / stats.totalUsers) * 100}%`}}></div>
                                                    <div className="pie-slice danger" style={{width: `${(stats.adminUsers / stats.totalUsers) * 100}%`}}></div>
                                                </div>
                                                <div className="chart-labels mt-4">
                                                    <div className="chart-label">
                                                        <span className="color-dot bg-primary"></span>
                                                        <div>
                                                            <div className="fw-medium">Utenti Normali</div>
                                                            <div className="text-muted">{stats.regularUsers} utenti</div>
                                                        </div>
                                                    </div>
                                                    <div className="chart-label mt-2">
                                                        <span className="color-dot bg-danger"></span>
                                                        <div>
                                                            <div className="fw-medium">Amministratori</div>
                                                            <div className="text-muted">{stats.adminUsers} utenti</div>
                                                        </div>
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
                            <div className="card-header d-flex justify-content-between align-items-center flex-wrap gap-3">
                                <h5 className="mb-0">Gestione Utenti ({regularUsers.length})</h5>
                                <div className="d-flex align-items-center gap-2">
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
                                        <i className="bi bi-people display-4 text-muted mb-3"></i>
                                        <p className="text-muted mb-0">Nessun utente trovato</p>
                                    </div>
                                ) : (
                                    <div className="table-responsive">
                                        <table className="table table-hover mb-0">
                                            <thead>
                                                <tr>
                                                    <th width="50">ID</th>
                                                    <th>Nome</th>
                                                    <th>Email</th>
                                                    <th>Data Registrazione</th>
                                                    <th>Stato</th>
                                                    <th width="120">Azioni</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {filteredUsers.map(user => (
                                                    <tr key={user.id}>
                                                        <td className="text-muted">#{user.id}</td>
                                                        <td>
                                                            <div className="d-flex align-items-center">
                                                                <div className="avatar-sm me-3">
                                                                    {user.name.charAt(0)}
                                                                </div>
                                                                <div>
                                                                    <div className="fw-medium">{user.name}</div>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <div>{user.email}</div>
                                                            <small className="text-muted">{user.email}</small>
                                                        </td>
                                                        <td>
                                                            <div>{new Date(user.created_at).toLocaleDateString('it-IT')}</div>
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
                                                                {user.email_verified_at ? 'Verificato' : 'Da verificare'}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            <div className="btn-group btn-group-sm" role="group">
                                                                <button
                                                                    className="btn btn-outline-primary"
                                                                    onClick={() => handlePromoteToAdmin(user.id)}
                                                                    disabled={isLoading}
                                                                    title="Promuovi ad Admin"
                                                                >
                                                                    <i className="bi bi-shield-plus"></i>
                                                                </button>
                                                                <button
                                                                    className="btn btn-outline-danger"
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
                                <h5 className="mb-0">Amministratori ({adminUsers.length})</h5>
                            </div>
                            <div className="card-body">
                                <div className="row g-4">
                                    {adminUsers.map(admin => (
                                        <div key={admin.id} className="col-md-6 col-lg-4 col-xl-3">
                                            <div className="admin-card">
                                                <div className="admin-card-header">
                                                    <div className="admin-avatar">
                                                        {admin.name.charAt(0)}
                                                    </div>
                                                    <div className="admin-info">
                                                        <h6 className="mb-1">{admin.name}</h6>
                                                        <p className="text-muted mb-0">{admin.email}</p>
                                                    </div>
                                                </div>
                                                <div className="admin-card-body">
                                                    <div className="admin-stats">
                                                        <div className="stat">
                                                            <span className="label">Registrato:</span>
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
                                                    <div className="admin-actions mt-3">
                                                        <button className="btn btn-sm btn-outline-primary w-100">
                                                            <i className="bi bi-envelope me-1"></i>
                                                            Contatta
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Settings Tab */}
                    {activeTab === "settings" && (
                        <div className="row g-4">
                            <div className="col-lg-8">
                                <div className="card">
                                    <div className="card-header">
                                        <h5 className="mb-0">Impostazioni Sistema</h5>
                                    </div>
                                    <div className="card-body">
                                        <form onSubmit={handleSaveSettings}>
                                            <div className="row g-3">
                                                <div className="col-md-6">
                                                    <div className="form-group">
                                                        <label className="form-label">Nome Sistema</label>
                                                        <input 
                                                            type="text" 
                                                            className="form-control" 
                                                            value={settings.siteName}
                                                            onChange={(e) => handleSettingChange('siteName', e.target.value)}
                                                            disabled={isLoading}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="form-group">
                                                        <label className="form-label">Email Amministratore</label>
                                                        <input 
                                                            type="email" 
                                                            className="form-control" 
                                                            value={settings.adminEmail}
                                                            onChange={(e) => handleSettingChange('adminEmail', e.target.value)}
                                                            disabled={isLoading}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="form-group">
                                                        <label className="form-label">Fuso Orario</label>
                                                        <select 
                                                            className="form-select"
                                                            value={settings.timezone}
                                                            onChange={(e) => handleSettingChange('timezone', e.target.value)}
                                                            disabled={isLoading}
                                                        >
                                                            <option value="Europe/Rome">Europa/Roma (GMT+1)</option>
                                                            <option value="UTC">UTC (GMT+0)</option>
                                                            <option value="America/New_York">America/New York (GMT-5)</option>
                                                            <option value="Asia/Tokyo">Asia/Tokyo (GMT+9)</option>
                                                        </select>
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="form-group">
                                                        <label className="form-label">Elementi per pagina</label>
                                                        <select 
                                                            className="form-select"
                                                            value={settings.itemsPerPage}
                                                            onChange={(e) => handleSettingChange('itemsPerPage', parseInt(e.target.value))}
                                                            disabled={isLoading}
                                                        >
                                                            <option value="5">5 elementi</option>
                                                            <option value="10">10 elementi</option>
                                                            <option value="25">25 elementi</option>
                                                            <option value="50">50 elementi</option>
                                                        </select>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-check form-switch">
                                                        <input 
                                                            type="checkbox" 
                                                            className="form-check-input" 
                                                            id="emailNotifications"
                                                            checked={settings.emailNotifications}
                                                            onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
                                                            disabled={isLoading}
                                                        />
                                                        <label className="form-check-label" htmlFor="emailNotifications">
                                                            Attiva notifiche email
                                                        </label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-check form-switch">
                                                        <input 
                                                            type="checkbox" 
                                                            className="form-check-input" 
                                                            id="maintenanceMode"
                                                            checked={settings.maintenanceMode}
                                                            onChange={(e) => handleSettingChange('maintenanceMode', e.target.checked)}
                                                            disabled={isLoading}
                                                        />
                                                        <label className="form-check-label" htmlFor="maintenanceMode">
                                                            Modalità manutenzione
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="mt-4">
                                                <button 
                                                    type="submit" 
                                                    className="btn btn-primary px-4"
                                                    disabled={isLoading}
                                                >
                                                    {isLoading ? (
                                                        <>
                                                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                            Salvataggio...
                                                        </>
                                                    ) : 'Salva Impostazioni'}
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4">
                                <div className="card">
                                    <div className="card-header">
                                        <h5 className="mb-0">Informazioni Account</h5>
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
                                                <span className="value">
                                                    <span className="badge bg-danger">Amministratore</span>
                                                </span>
                                            </div>
                                            <div className="info-item">
                                                <span className="label">Ultimo accesso:</span>
                                                <span className="value">
                                                    {new Date().toLocaleDateString('it-IT')}
                                                </span>
                                            </div>
                                            <div className="info-item">
                                                <span className="label">IP:</span>
                                                <span className="value">192.168.1.1</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="card mt-4">
                                    <div className="card-header">
                                        <h5 className="mb-0">Salvataggio Dati</h5>
                                    </div>
                                    <div className="card-body">
                                        <p className="text-muted small">
                                            Le impostazioni vengono salvate automaticamente nel database. 
                                            Alcune modifiche potrebbero richiedere il refresh della pagina.
                                        </p>
                                        <button 
                                            className="btn btn-outline-secondary w-100 mt-2"
                                            onClick={() => router.reload()}
                                            disabled={isLoading}
                                        >
                                            <i className="bi bi-arrow-clockwise me-2"></i>
                                            Aggiorna Pagina
                                        </button>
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