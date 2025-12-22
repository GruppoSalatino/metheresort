import React, { useState, useEffect, useMemo, useRef } from "react";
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
    const [isSidebarMobileOpen, setIsSidebarMobileOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [showProfileEdit, setShowProfileEdit] = useState(false);
    const [settings, setSettings] = useState({
        siteName: initialSettings?.site_name || "Admin Panel",
        adminEmail: initialSettings?.admin_email || auth?.user?.email || "",
        timezone: initialSettings?.timezone || "Europe/Rome",
        itemsPerPage: initialSettings?.items_per_page || 10,
    });
    const [profileForm, setProfileForm] = useState({
        name: auth?.user?.name || '',
        email: auth?.user?.email || '',
        currentPassword: '',
        newPassword: '',
        newPassword_confirmation: ''
    });

    // Ref per tracciare gli utenti già processati
    const processedUsersRef = useRef(new Set());

    // Funzione per gestire il cambio tab con chiusura sidebar su mobile
    const handleTabChange = (tab) => {
        setActiveTab(tab);
        if (window.innerWidth < 1200) {
            setIsSidebarMobileOpen(false);
            setIsOffcanvasOpen(false);
        }
    };

    // Inizializza le attività dal localStorage
    const [activities, setActivities] = useState(() => {
        const savedActivities = localStorage.getItem('adminActivities');
        if (savedActivities) {
            try {
                const parsed = JSON.parse(savedActivities);
                // Rimuovi le attività eliminate durante la deserializzazione
                const validActivities = parsed.filter(activity => 
                    activity !== null && activity !== undefined && !activity.deleted
                );
                
                return validActivities.map(activity => ({
                    ...activity,
                    ...(activity.timestamp && {
                        date: new Date(activity.timestamp).toLocaleDateString('it-IT'),
                        time: new Date(activity.timestamp).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })
                    })
                }));
            } catch (e) {
                console.error('Errore nel parsing delle attività salvate:', e);
                return [];
            }
        }
        
        // Inizializza con array vuoto se non ci sono attività salvate
        return [];
    });

    // Inizializza il set di utenti già processati dalle attività esistenti
    useEffect(() => {
        const userRegisteredActivities = activities.filter(
            activity => activity.type === 'user_registered'
        );
        
        userRegisteredActivities.forEach(activity => {
            if (activity.user) {
                processedUsersRef.current.add(activity.user);
            }
        });
    }, []); // Solo al montaggio iniziale

    // Salva le attività nel localStorage ogni volta che cambiano
    useEffect(() => {
        const activitiesToSave = activities.map(activity => ({
            id: activity.id,
            type: activity.type,
            title: activity.title,
            description: activity.description,
            user: activity.user,
            timestamp: activity.timestamp || new Date().toISOString(),
            icon: activity.icon,
            isRecent: activity.isRecent,
            deleted: activity.deleted || false
        }));
        
        localStorage.setItem('adminActivities', JSON.stringify(activitiesToSave));
    }, [activities]);

    // Monitora nuovi utenti e aggiungi attività automaticamente
    useEffect(() => {
        // Filtra solo utenti normali (non admin)
        const regularUsers = users.filter(user => !user.is_admin);
        
        // Per ogni utente, verifica se è già stato processato
        regularUsers.forEach(user => {
            const userName = user.name;
            const userEmail = user.email;
            
            // Crea un identificatore unico per l'utente (nome + email)
            const userIdentifier = `${userName}_${userEmail}`;
            
            // Se l'utente non è stato ancora processato
            if (!processedUsersRef.current.has(userIdentifier)) {
                const userDate = new Date(user.created_at);
                const newActivity = {
                    id: Date.now() + Math.random(),
                    type: 'user_registered',
                    title: 'Nuovo utente registrato',
                    description: `Un nuovo utente "${userName}" si è registrato al sistema`,
                    user: userName,
                    timestamp: user.created_at,
                    date: userDate.toLocaleDateString('it-IT'),
                    time: userDate.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }),
                    icon: 'bi-person-plus',
                    isRecent: true
                };
                
                // Aggiungi l'attività
                setActivities(prev => {
                    const existingActivity = prev.find(a => 
                        a.type === 'user_registered' && a.user === userName
                    );
                    
                    if (!existingActivity) {
                        return [newActivity, ...prev];
                    }
                    return prev;
                });
                
                // Aggiungi l'utente al set degli utenti processati
                processedUsersRef.current.add(userIdentifier);
            }
        });
        
        // Pulisci il set da utenti che non esistono più
        const currentUserIdentifiers = regularUsers.map(user => 
            `${user.name}_${user.email}`
        );
        
        Array.from(processedUsersRef.current).forEach(identifier => {
            if (!currentUserIdentifiers.includes(identifier)) {
                processedUsersRef.current.delete(identifier);
            }
        });
        
    }, [users]);

    // Filtra utenti per ruolo
    const regularUsers = users.filter(user => !user.is_admin);
    const adminUsers = users.filter(user => user.is_admin);

    // Ordina gli utenti dal più RECENTE al più VECCHIO
    const sortedRegularUsers = [...regularUsers].sort((a, b) => {
        return new Date(b.created_at) - new Date(a.created_at);
    });

    const sortedAdminUsers = [...adminUsers].sort((a, b) => {
        return new Date(b.created_at) - new Date(a.created_at);
    });

    // Per la dashboard, prendi i primi 5 utenti più RECENTI
    const recentRegularUsers = sortedRegularUsers.slice(0, 5);

    // Separazione attività recenti e passate
    const recentActivities = activities.filter(activity => activity.isRecent && !activity.deleted);
    const pastActivities = activities.filter(activity => !activity.isRecent && !activity.deleted);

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
    }, [flash]);

    // Inizializza dark mode - SEMPRE CHIARO COME PREDEFINITO
    useEffect(() => {
        // Inizializza sempre in modalità chiara
        setIsDarkMode(false);
        document.body.classList.remove('dark-mode');
        
        // Pulizia quando il componente viene smontato (logout)
        return () => {
            document.body.classList.remove('dark-mode');
            localStorage.removeItem('darkMode');  // Salva dark mode in localStorage
        };
    }, []);

    // Funzione per generare colori random per avatar
    const getAvatarColor = (userId, name) => {
        const colors = [
            'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
            'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
            'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
            'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
            'linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)',
            'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
        ];
        
        const seed = userId || name?.charCodeAt(0) || 0;
        return colors[seed % colors.length];
    };

    // Memoizza i colori degli avatar
    const avatarColors = useMemo(() => {
        const colors = {};
        [...regularUsers, ...adminUsers].forEach(user => {
            colors[user.id] = getAvatarColor(user.id, user.name);
        });
        return colors;
    }, [regularUsers, adminUsers]);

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
    };

    // Toggle sidebar mobile
    const toggleSidebarMobile = () => {
        setIsSidebarMobileOpen(!isSidebarMobileOpen);
    };

    // Filtra utenti per ricerca
    const filteredUsers = sortedRegularUsers.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Funzione per eliminare utente
    const handleDeleteUser = (userId) => {
        if (window.confirm("Sei sicuro di voler eliminare questo utente? Gli ID verranno riordinati.")) {
            const userToDelete = regularUsers.find(user => user.id === userId);
            
            router.delete(`/admin/users/${userId}`, {
                onStart: () => setIsLoading(true),
                onFinish: () => setIsLoading(false),
                preserveScroll: true,
                onSuccess: () => {
                    // Rimuovi l'utente dal set degli utenti processati
                    const userToDeleteObj = regularUsers.find(u => u.id === userId);
                    if (userToDeleteObj) {
                        const userIdentifier = `${userToDeleteObj.name}_${userToDeleteObj.email}`;
                        processedUsersRef.current.delete(userIdentifier);
                    }
                    
                    // Aggiungi un'attività di eliminazione
                    const newActivity = {
                        id: Date.now(),
                        type: 'user_deleted',
                        title: 'Utente eliminato',
                        description: `L'utente "${userToDelete?.name || 'Utente'}" è stato rimosso dal sistema`,
                        user: auth?.user?.name || 'Admin',
                        timestamp: new Date().toISOString(),
                        date: new Date().toLocaleDateString('it-IT'),
                        time: new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }),
                        icon: 'bi-person-dash',
                        isRecent: true
                    };
                    
                    setActivities(prev => [newActivity, ...prev]);
                    
                    toast.success("Utente eliminato con successo!", {
                        position: "top-right",
                        autoClose: 3000,
                    });
                },
            });
        }
    };

    // Salva impostazioni
    const handleSaveSettings = (e) => {
        e.preventDefault();
        
        router.post('/admin/settings', settings, {
            onStart: () => setIsLoading(true),
            onFinish: () => setIsLoading(false),
            preserveScroll: true,
            onSuccess: () => {
                const newActivity = {
                    id: Date.now(),
                    type: 'settings_updated',
                    title: 'Impostazioni aggiornate',
                    description: 'Le impostazioni del sistema sono state modificate',
                    user: auth?.user?.name || 'Admin',
                    timestamp: new Date().toISOString(),
                    date: new Date().toLocaleDateString('it-IT'),
                    time: new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }),
                    icon: 'bi-gear',
                    isRecent: true
                };
                
                setActivities(prev => [newActivity, ...prev]);
            },
        });
    };

    // Gestione cambio impostazioni
    const handleSettingChange = (key, value) => {
        setSettings(prev => ({
            ...prev,
            [key]: value
        }));
    };

    // Gestione modifica profilo
    const handleProfileEdit = (e) => {
        e.preventDefault();
        
        const formData = { ...profileForm };
        delete formData.confirmPassword;
        
        router.post('/admin/profile/update', formData, {
            onStart: () => setIsLoading(true),
            onFinish: () => setIsLoading(false),
            preserveScroll: true,
            onSuccess: () => {
                setShowProfileEdit(false);
                setProfileForm({
                    ...profileForm,
                    currentPassword: '',
                    newPassword: '',
                    newPassword_confirmation: ''
                });
                
                const newActivity = {
                    id: Date.now(),
                    type: 'profile_updated',
                    title: 'Profilo aggiornato',
                    description: 'Il profilo amministratore è stato modificato',
                    user: auth?.user?.name || 'Admin',
                    timestamp: new Date().toISOString(),
                    date: new Date().toLocaleDateString('it-IT'),
                    time: new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }),
                    icon: 'bi-person-check',
                    isRecent: true
                };
                
                setActivities(prev => [newActivity, ...prev]);
                
                router.reload({ 
                    only: ['auth'],
                    preserveScroll: true 
                });
            },
        });
    };

    // Gestione cambio dati profilo
    const handleProfileChange = (key, value) => {
        setProfileForm(prev => ({
            ...prev,
            [key]: value
        }));
    };

    // Funzione per eliminare un'attività
    const handleDeleteActivity = (activityId) => {
        if (window.confirm("Sei sicuro di voler eliminare questa attività?")) {
            setActivities(prev => prev.map(activity => 
                activity.id === activityId 
                    ? { ...activity, deleted: true }
                    : activity
            ));
            
            toast.success("Attività eliminata con successo!", {
                position: "top-right",
                autoClose: 2000,
            });
        }
    };

    // Funzione per contrassegnare attività come "letta"
    const handleMarkAsRead = (activityId) => {
        setActivities(prev => prev.map(activity => 
            activity.id === activityId 
                ? { ...activity, isRecent: false }
                : activity
        ));
        
        toast.info("Attività contrassegnata come letta", {
            position: "top-right",
            autoClose: 2000,
        });
    };

    // Funzione per contrassegnare tutte le attività come lette
    const handleMarkAllAsRead = () => {
        setActivities(prev => prev.map(activity => ({
            ...activity,
            isRecent: false
        })));
        
        toast.info("Tutte le attività contrassegnate come lette", {
            position: "top-right",
            autoClose: 2000,
        });
    };

    // Funzione per eliminare TUTTE le attività dalla cronologia
    const handleClearAllActivities = () => {
        if (window.confirm("Sei sicuro di voler eliminare TUTTE le attività dalla cronologia? Questa azione è irreversibile.")) {
            setActivities(prev => prev.map(activity => 
                !activity.isRecent ? { ...activity, deleted: true } : activity
            ));
            
            toast.success("Tutte le attività passate sono state eliminate!", {
                position: "top-right",
                autoClose: 3000,
            });
        }
    };

    // Quando il componente si monta, aggiorna i dati del profilo
    useEffect(() => {
        if (auth?.user) {
            setProfileForm(prev => ({
                ...prev,
                name: auth.user.name,
                email: auth.user.email
            }));
        }
    }, [auth?.user]);

    // Statistiche calcolate dai dati reali
    const stats = {
        totalUsers: regularUsers.length,
        adminUsers: adminUsers.length,
        activeUsers: regularUsers.length,
        totalRegularUsers: regularUsers.length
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

            {/* Modal Modifica Profilo */}
            {showProfileEdit && (
                <div className="profile-edit-modal">
                    <div className="profile-edit-content">
                        <div className="profile-edit-header">
                            <h3>Modifica Profilo</h3>
                            <button 
                                className="close-btn"
                                onClick={() => setShowProfileEdit(false)}
                                disabled={isLoading}
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>
                        </div>
                        <form onSubmit={handleProfileEdit}>
                            <div className="profile-edit-body">
                                <div className="mb-3">
                                    <label className="form-label">Nome</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={profileForm.name}
                                        onChange={(e) => handleProfileChange('name', e.target.value)}
                                        disabled={isLoading}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        value={profileForm.email}
                                        onChange={(e) => handleProfileChange('email', e.target.value)}
                                        disabled={isLoading}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Password Attuale</label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        value={profileForm.currentPassword}
                                        onChange={(e) => handleProfileChange('currentPassword', e.target.value)}
                                        disabled={isLoading}
                                        placeholder="Lascia vuoto se non vuoi cambiare la password"
                                    />
                                    <small className="text-muted">
                                        Inserisci solo se vuoi cambiare la password
                                    </small>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Nuova Password</label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        value={profileForm.newPassword}
                                        onChange={(e) => handleProfileChange('newPassword', e.target.value)}
                                        disabled={isLoading}
                                        placeholder="Minimo 8 caratteri"
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Conferma Password</label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        value={profileForm.newPassword_confirmation}
                                        onChange={(e) => handleProfileChange('newPassword_confirmation', e.target.value)}
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>
                            <div className="profile-edit-footer">
                                <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    onClick={() => setShowProfileEdit(false)}
                                    disabled={isLoading}
                                >
                                    Annulla
                                </button>
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                            Salvataggio...
                                        </>
                                    ) : 'Salva Modifiche'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Header */}
            <header className="admin-header">
                <div className="header-left">
                    <button 
                        className="hamburger-btn d-md-none" 
                        onClick={toggleSidebarMobile}
                        aria-label="Apri menu"
                        disabled={isLoading}
                    >
                        <i className="bi bi-list"></i>
                    </button>
                    <button 
                        className="sidebar-toggle d-none d-md-flex" 
                        onClick={() => {
                            setSidebarCollapsed(!sidebarCollapsed);
                            if (isSidebarMobileOpen) {
                                setIsSidebarMobileOpen(false);
                            }
                        }}
                        aria-label="Espandi/Comprimi sidebar"
                        disabled={isLoading}
                    >
                        <i className={`bi bi-chevron-${sidebarCollapsed ? "right" : "left"}`}></i>
                    </button>
                </div>
                <div className="header-right">
                    <button 
                        className="theme-toggle" 
                        onClick={toggleDarkMode} 
                        aria-label="Cambia tema"
                        disabled={isLoading}
                        title={isDarkMode ? "Passa a tema chiaro" : "Passa a tema scuro"}
                    >
                        <i className={`bi bi-${isDarkMode ? "sun" : "moon"}`}></i>
                    </button>
                    <div className="user-profile-dropdown">
                        <div className="user-profile-trigger">
                            <div 
                                className="avatar"
                                style={{ background: getAvatarColor(auth?.user?.id, auth?.user?.name) }}
                            >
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
                                <div 
                                    className="avatar-lg"
                                    style={{ background: getAvatarColor(auth?.user?.id, auth?.user?.name) }}
                                >
                                    {auth?.user?.name?.charAt(0) || 'A'}
                                </div>
                                <div>
                                    <h6>{auth?.user?.name || 'Admin'}</h6>
                                    <p>{auth?.user?.email || ''}</p>
                                </div>
                            </div>
                            <div className="menu-divider"></div>
                            <button 
                                className="menu-item"
                                onClick={() => setShowProfileEdit(true)}
                                disabled={isLoading}
                            >
                                <i className="bi bi-person-gear"></i>
                                <span>Modifica Profilo</span>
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

            {/* Sidebar Desktop e Tablet */}
            <aside className={`admin-sidebar ${sidebarCollapsed ? "collapsed" : ""} ${isSidebarMobileOpen ? "mobile-open" : ""}`}>
                <button 
                    className="sidebar-close-btn"
                    onClick={() => setIsSidebarMobileOpen(false)}
                    aria-label="Chiudi menu"
                >
                    <i className="bi bi-x-lg"></i>
                </button>
                <div className="sidebar-logo">
                    <i className="bi bi-shield-lock"></i>
                    {!sidebarCollapsed && <h3>{settings.siteName}</h3>}
                </div>
                <nav className="sidebar-nav">
                    <button
                        className={`nav-item ${activeTab === "dashboard" ? "active" : ""}`}
                        onClick={() => handleTabChange("dashboard")}
                        disabled={isLoading}
                    >
                        <i className="bi bi-speedometer2"></i>
                        {!sidebarCollapsed && <span>Dashboard</span>}
                    </button>
                    <button
                        className={`nav-item ${activeTab === "users" ? "active" : ""}`}
                        onClick={() => handleTabChange("users")}
                        disabled={isLoading}
                    >
                        <i className="bi bi-people"></i>
                        {!sidebarCollapsed && <span>Utenti</span>}
                        {!sidebarCollapsed && stats.totalUsers > 0 && (
                            <span className="badge badge-primary">{stats.totalUsers}</span>
                        )}
                    </button>
                    <button
                        className={`nav-item ${activeTab === "admins" ? "active" : ""}`}
                        onClick={() => handleTabChange("admins")}
                        disabled={isLoading}
                    >
                        <i className="bi bi-shield-check"></i>
                        {!sidebarCollapsed && <span>Amministratori</span>}
                    </button>
                    <button
                        className={`nav-item ${activeTab === "activity" ? "active" : ""}`}
                        onClick={() => handleTabChange("activity")}
                        disabled={isLoading}
                    >
                        <i className="bi bi-activity"></i>
                        {!sidebarCollapsed && <span>Attività</span>}
                        {!sidebarCollapsed && recentActivities.length > 0 && (
                            <span className="badge badge-danger">{recentActivities.length}</span>
                        )}
                    </button>
                    <button
                        className={`nav-item ${activeTab === "settings" ? "active" : ""}`}
                        onClick={() => handleTabChange("settings")}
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

            {/* Overlay per sidebar mobile/tablet */}
            {isSidebarMobileOpen && (
                <div 
                    className="sidebar-overlay" 
                    onClick={() => setIsSidebarMobileOpen(false)}
                ></div>
            )}

            {/* Offcanvas Mobile per dispositivi molto piccoli */}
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
                                handleTabChange(tab);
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
                    </div>

                    {/* Dashboard Tab */}
                    {activeTab === "dashboard" && (
                        <>
                            {/* Stats Cards - 3 card affiancate sulla stessa riga */}
                            <div className="row g-2 mb-4">
                                <div className="col-md-4">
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
                                <div className="col-md-4">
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
                                <div className="col-md-4">
                                    <div className="stat-card">
                                        <div className="stat-icon bg-danger">
                                            <i className="bi bi-shield-fill"></i>
                                        </div>
                                        <div className="stat-info">
                                            <h3>{stats.adminUsers}</h3>
                                            <p>Amministratori</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Tabella e Grafico */}
                            <div className="row g-2">
                                <div className="col-lg-8">
                                    <div className="card h-100">
                                        <div className="card-header d-flex justify-content-between align-items-center">
                                            <h5 className="mb-0">Ultimi Utenti Registrati</h5>
                                            {sortedRegularUsers.length > 0 && (
                                                <button 
                                                    className="btn btn-sm btn-primary"
                                                    onClick={() => handleTabChange("users")}
                                                    disabled={isLoading}
                                                >
                                                    Vedi Tutti
                                                </button>
                                            )}
                                        </div>
                                        <div className="card-body" style={{ maxHeight: '400px', overflowY: 'auto' }}>
                                            {recentRegularUsers.length === 0 ? (
                                                <div className="text-center py-4">
                                                    <i className="bi bi-people display-4 text-muted mb-3"></i>
                                                    <p className="text-muted">Nessun utente registrato</p>
                                                </div>
                                            ) : (
                                                <div className="table-responsive">
                                                    <table className="table table-hover mb-0">
                                                        <thead>
                                                            <tr>
                                                                <th width="60">#</th>
                                                                <th>Nome</th>
                                                                <th>Email</th>
                                                                <th>Registrazione</th>
                                                                <th width="80">ID</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {recentRegularUsers.map((user, index) => (
                                                                <tr key={user.id}>
                                                                    <td className="text-muted">{index + 1}</td>
                                                                    <td>
                                                                        <div className="d-flex align-items-center">
                                                                            <div 
                                                                                className="avatar-sm me-3 d-flex align-items-center justify-content-center"
                                                                                style={{ 
                                                                                    background: avatarColors[user.id] || getAvatarColor(user.id, user.name),
                                                                                    width: '36px',
                                                                                    height: '36px',
                                                                                    borderRadius: '50%',
                                                                                    flexShrink: 0
                                                                                }}
                                                                            >
                                                                                <span className="text-white fw-bold" style={{ fontSize: '0.9rem' }}>
                                                                                    {user.name.charAt(0).toUpperCase()}
                                                                                </span>
                                                                            </div>
                                                                            <div>
                                                                                <div className="fw-medium">{user.name}</div>
                                                                            </div>
                                                                        </div>
                                                                    </td>
                                                                    <td>
                                                                        <div className="text-truncate" style={{ maxWidth: '200px' }} title={user.email}>
                                                                            {user.email}
                                                                        </div>
                                                                    </td>
                                                                    <td>
                                                                        <div className="small">{new Date(user.created_at).toLocaleDateString('it-IT')}</div>
                                                                        <small className="text-muted">
                                                                            {new Date(user.created_at).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}
                                                                        </small>
                                                                    </td>
                                                                    <td className="text-muted text-center">#{user.id}</td>
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="card h-100">
                                        <div className="card-header">
                                            <h5 className="mb-0">Statistiche Utenti</h5>
                                        </div>
                                        <div className="card-body d-flex flex-column justify-content-center">
                                            <div className="chart-labels">
                                                <div className="chart-label mb-3">
                                                    <span className="color-dot bg-primary"></span>
                                                    <div>
                                                        <div className="fw-medium">Utenti Normali</div>
                                                        <div className="text-muted">{stats.totalUsers} utenti</div>
                                                    </div>
                                                </div>
                                                <div className="chart-label">
                                                    <span className="color-dot bg-danger"></span>
                                                    <div>
                                                        <div className="fw-medium">Amministratori</div>
                                                        <div className="text-muted">{stats.adminUsers} utenti</div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="mt-4 pt-3 border-top">
                                                <div className="d-flex align-items-center justify-content-between mb-2">
                                                    <small className="text-muted">Distribuzione utenti:</small>
                                                    <small className="text-muted">
                                                        {stats.totalUsers + stats.adminUsers} totali
                                                    </small>
                                                </div>
                                                <div className="progress" style={{ height: '10px' }}>
                                                    <div 
                                                        className="progress-bar bg-primary" 
                                                        style={{ 
                                                            width: `${stats.totalUsers > 0 ? (stats.totalUsers / (stats.totalUsers + stats.adminUsers)) * 100 : 0}%` 
                                                        }}
                                                    ></div>
                                                    <div 
                                                        className="progress-bar bg-danger" 
                                                        style={{ 
                                                            width: `${stats.adminUsers > 0 ? (stats.adminUsers / (stats.totalUsers + stats.adminUsers)) * 100 : 0}%` 
                                                        }}
                                                    ></div>
                                                </div>
                                                <div className="d-flex justify-content-between mt-2">
                                                    <small className="text-muted">
                                                        <span className="color-dot bg-primary d-inline-block me-1"></span>
                                                        Utenti ({stats.totalUsers})
                                                    </small>
                                                    <small className="text-muted">
                                                        <span className="color-dot bg-danger d-inline-block me-1"></span>
                                                        Admin ({stats.adminUsers})
                                                    </small>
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
                                <h5 className="mb-0">Gestione Utenti ({sortedRegularUsers.length})</h5>
                                <div className="search-bar-inline" style={{ width: '250px', marginBottom: 0 }}>
                                    <i className="bi bi-search"></i>
                                    <input
                                        type="text"
                                        placeholder="Cerca utenti..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        disabled={isLoading}
                                        className="form-control"
                                    />
                                </div>
                            </div>
                            <div className="card-body">
                                {filteredUsers.length === 0 ? (
                                    <div className="text-center py-5">
                                        <i className="bi bi-people display-4 text-muted mb-3"></i>
                                        <p className="text-muted mb-0">
                                            {searchTerm ? "Nessun utente trovato" : "Nessun utente registrato"}
                                        </p>
                                    </div>
                                ) : (
                                    <div className="table-responsive">
                                        <table className="table table-hover mb-0">
                                            <thead>
                                                <tr>
                                                    <th width="60">#</th>
                                                    <th width="80">ID</th>
                                                    <th>Nome</th>
                                                    <th>Email</th>
                                                    <th>Data Registrazione</th>
                                                    <th width="100">Azioni</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {filteredUsers.map((user, index) => (
                                                    <tr key={user.id}>
                                                        <td className="text-muted">{index + 1}</td>
                                                        <td className="text-muted">#{user.id}</td>
                                                        <td>
                                                            <div className="d-flex align-items-center">
                                                                <div 
                                                                    className="d-flex align-items-center justify-content-center me-3"
                                                                    style={{ 
                                                                        background: avatarColors[user.id] || getAvatarColor(user.id, user.name),
                                                                        width: '36px',
                                                                        height: '36px',
                                                                        borderRadius: '50%',
                                                                        flexShrink: 0
                                                                    }}
                                                                >
                                                                    <span className="text-white fw-bold" style={{ fontSize: '0.9rem' }}>
                                                                        {user.name.charAt(0).toUpperCase()}
                                                                    </span>
                                                                </div>
                                                                <div>
                                                                    <div className="fw-medium">{user.name}</div>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <div className="text-truncate" style={{ maxWidth: '250px' }} title={user.email}>
                                                                {user.email}
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <div>{new Date(user.created_at).toLocaleDateString('it-IT')}</div>
                                                            <small className="text-muted">
                                                                {new Date(user.created_at).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}
                                                            </small>
                                                        </td>
                                                        <td>
                                                            <button
                                                                className="btn btn-sm btn-outline-danger"
                                                                onClick={() => handleDeleteUser(user.id)}
                                                                disabled={isLoading}
                                                                title="Elimina Utente (gli ID verranno riordinati)"
                                                            >
                                                                <i className="bi bi-trash"></i>
                                                            </button>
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
                                <h5 className="mb-0">Amministratori ({sortedAdminUsers.length})</h5>
                            </div>
                            <div className="card-body">
                                {sortedAdminUsers.length === 0 ? (
                                    <div className="text-center py-5">
                                        <i className="bi bi-shield-check display-4 text-muted mb-3"></i>
                                        <p className="text-muted">Nessun amministratore trovato</p>
                                    </div>
                                ) : (
                                    <div className="row g-4">
                                        {sortedAdminUsers.map((admin, index) => (
                                            <div key={admin.id} className="col-md-6 col-lg-4">
                                                <div className="admin-card">
                                                    <div className="admin-card-header">
                                                        <div 
                                                            className="admin-avatar"
                                                            style={{ background: avatarColors[admin.id] || getAvatarColor(admin.id, admin.name) }}
                                                        >
                                                            {admin.name.charAt(0)}
                                                        </div>
                                                        <div className="admin-info">
                                                            <h6 className="mb-1">{admin.name}</h6>
                                                            <p className="text-muted mb-0">{admin.email}</p>
                                                        </div>
                                                        <span className="badge bg-danger">Admin</span>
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
                                                                <span className="label">ID:</span>
                                                                <span className="value">#{admin.id}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Activity Tab */}
                    {activeTab === "activity" && (
                        <>
                            {/* Sezione Attività Recenti */}
                            <div className="row g-4 mb-4">
                                <div className="col-12">
                                    <div className="card">
                                        <div className="card-header d-flex justify-content-between align-items-center">
                                            <div>
                                                <h5 className="mb-0">Attività Recenti</h5>
                                                <small className="text-muted">
                                                    {recentActivities.length} attività non lette
                                                </small>
                                            </div>
                                            {recentActivities.length > 0 && (
                                                <button 
                                                    className="btn btn-sm btn-outline-primary"
                                                    onClick={handleMarkAllAsRead}
                                                    disabled={isLoading}
                                                >
                                                    <i className="bi bi-check-all"></i>
                                                    Segna tutte come lette
                                                </button>
                                            )}
                                        </div>
                                        <div className="card-body">
                                            {recentActivities.length === 0 ? (
                                                <div className="text-center py-4">
                                                    <i className="bi bi-check-circle display-4 text-success mb-3"></i>
                                                    <p className="text-muted">Nessuna attività recente</p>
                                                    <small>Tutte le attività sono state lette</small>
                                                </div>
                                            ) : (
                                                <div className="activity-log">
                                                    {recentActivities.map(activity => (
                                                        <div key={activity.id} className="activity-item position-relative">
                                                            <span className="badge bg-warning text-dark position-absolute" style={{ top: '12px', right: '12px', zIndex: 2 }}>
                                                                Nuovo
                                                            </span>
                                                            <div className={`activity-icon ${
                                                                activity.type === 'user_registered' ? 'bg-primary' :
                                                                activity.type === 'user_deleted' ? 'bg-danger' :
                                                                activity.type === 'profile_updated' ? 'bg-success' :
                                                                activity.type === 'settings_updated' ? 'bg-info' :
                                                                'bg-info'
                                                            }`}>
                                                                <i className={`bi ${activity.icon}`}></i>
                                                            </div>
                                                            <div className="activity-content">
                                                                <h6 className="mb-1">{activity.title}</h6>
                                                                <p className="text-muted mb-1">{activity.description}</p>
                                                                <div className="d-flex justify-content-between align-items-center">
                                                                    <small className="text-muted">
                                                                        <i className="bi bi-person me-1"></i>
                                                                        {activity.user}
                                                                    </small>
                                                                    <small className="text-muted">
                                                                        {activity.date} - {activity.time}
                                                                    </small>
                                                                </div>
                                                                <div className="activity-actions mt-2">
                                                                    <button
                                                                        className="btn btn-sm btn-success"
                                                                        onClick={() => handleMarkAsRead(activity.id)}
                                                                        title="Segna come letta"
                                                                    >
                                                                        <i className="bi bi-check"></i>
                                                                        Segna come letta
                                                                    </button>
                                                                    <button
                                                                        className="btn btn-sm btn-outline-danger"
                                                                        onClick={() => handleDeleteActivity(activity.id)}
                                                                        title="Elimina attività"
                                                                    >
                                                                        <i className="bi bi-trash"></i>
                                                                        Elimina
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Sezione Attività Passate con pulsante Elimina Tutto */}
                            <div className="row">
                                <div className="col-12">
                                    <div className="card">
                                        <div className="card-header d-flex justify-content-between align-items-center">
                                            <div>
                                                <h5 className="mb-0">Cronologia Attività</h5>
                                                <small className="text-muted">
                                                    {pastActivities.length} attività passate
                                                </small>
                                            </div>
                                            {pastActivities.length > 0 && (
                                                <button 
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={handleClearAllActivities}
                                                    disabled={isLoading}
                                                >
                                                    <i className="bi bi-trash"></i>
                                                    Elimina Tutto
                                                </button>
                                            )}
                                        </div>
                                        <div className="card-body">
                                            {pastActivities.length === 0 ? (
                                                <div className="text-center py-4">
                                                    <i className="bi bi-clock-history display-4 text-muted mb-3"></i>
                                                    <p className="text-muted mb-0">0 attività passate</p>
                                                    <small>Le attività appariranno qui dopo averle contrassegnate come lette</small>
                                                </div>
                                            ) : (
                                                <div className="activity-log">
                                                    {pastActivities.map(activity => (
                                                        <div key={activity.id} className="activity-item position-relative">
                                                            <div className={`activity-icon ${
                                                                activity.type === 'user_registered' ? 'bg-primary' :
                                                                activity.type === 'user_deleted' ? 'bg-danger' :
                                                                activity.type === 'profile_updated' ? 'bg-success' :
                                                                activity.type === 'settings_updated' ? 'bg-info' :
                                                                'bg-info'
                                                            }`}>
                                                                <i className={`bi ${activity.icon}`}></i>
                                                            </div>
                                                            <div className="activity-content opacity-75">
                                                                <h6 className="mb-1">{activity.title}</h6>
                                                                <p className="text-muted mb-1">{activity.description}</p>
                                                                <div className="d-flex justify-content-between align-items-center">
                                                                    <small className="text-muted">
                                                                        <i className="bi bi-person me-1"></i>
                                                                        {activity.user}
                                                                    </small>
                                                                    <small className="text-muted">
                                                                        {activity.date} - {activity.time}
                                                                    </small>
                                                                </div>
                                                                <div className="activity-actions mt-2">
                                                                    <button
                                                                        className="btn btn-sm btn-outline-danger"
                                                                        onClick={() => handleDeleteActivity(activity.id)}
                                                                        title="Elimina attività"
                                                                    >
                                                                        <i className="bi bi-trash me-1"></i>
                                                                        Elimina
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Settings Tab */}
                    {activeTab === "settings" && (
                        <div className="row g-2">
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
                                            </div>
                                            <div>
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