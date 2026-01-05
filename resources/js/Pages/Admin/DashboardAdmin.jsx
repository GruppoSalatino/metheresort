import React, { useState, useEffect, useMemo, useRef } from "react";
import { router, usePage } from "@inertiajs/react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../css/DashboardAdmin.css";

// Funzione di inizializzazione dark mode
const initializeDarkMode = () => {
    if (typeof window === 'undefined') return false;
    
    const savedDarkMode = localStorage.getItem('darkMode');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const isDark = savedDarkMode === 'true' || (savedDarkMode === null && prefersDark);
    
    if (isDark) {
        document.body.classList.add('dark-mode');
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.body.classList.remove('dark-mode');
        document.documentElement.setAttribute('data-theme', 'light');
    }
    
    return isDark;
};

const DashboardAdmin = () => {
    const { props } = usePage();
    const { users = [], flash, auth, settings: initialSettings } = props;
    
    const [activeTab, setActiveTab] = useState("dashboard");
    const [isOffcanvasOpen, setIsOffcanvasOpen] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(() => initializeDarkMode());
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [isSidebarMobileOpen, setIsSidebarMobileOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [showProfileEdit, setShowProfileEdit] = useState(false);
    const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);
    const [cookieStats, setCookieStats] = useState(() => {
        const initialStats = props.cookie_stats || {};
        // Assicurati che tutte le proprietà esistano
        return {
            total: initialStats.total || 0,
            today: initialStats.today || 0,
            yesterday: initialStats.yesterday || 0,
            last_7_days: initialStats.last_7_days || 0,
            last_30_days: initialStats.last_30_days || 0,
            by_type: initialStats.by_type || { all: 0, selected: 0, rejected: 0 },
            preferences_stats: initialStats.preferences_stats || { analytics: 0, marketing: 0, preferences: 0 },
            daily_stats: initialStats.daily_stats || [],
            recent_consents: initialStats.recent_consents || [],
            browser_stats: initialStats.browser_stats || {},
            device_stats: initialStats.device_stats || {},
            last_updated: initialStats.last_updated || new Date().toLocaleString('it-IT')
        };
    });

    const [settings, setSettings] = useState({
        siteName: "Admin Panel",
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

    // cookie
    const [statsPeriod, setStatsPeriod] = useState("7days");
    const [isRefreshing, setIsRefreshing] = useState(false);
    const refreshTimeoutRef = useRef(null);
    const isManualRefreshRef = useRef(false); // Nuovo ref per tracciare refresh manuale

    const refreshCookieStats = async (isManual = false) => {
        if (isRefreshing) return;
        
        // Imposta se è un refresh manuale
        isManualRefreshRef.current = isManual;
        
        // Cancella timeout precedente
        if (refreshTimeoutRef.current) {
            clearTimeout(refreshTimeoutRef.current);
        }
        
        setIsRefreshing(true);
        try {
            const response = await fetch(`/admin/cookie-stats/data?period=${statsPeriod}&t=${Date.now()}`, {
                headers: {
                    'Accept': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                    'Cache-Control': 'no-cache'
                },
                credentials: 'include'
            });
            
            console.log('Aggiornamento statistiche:', response.status, isManual ? '(MANUALE)' : '(AUTO)');
            
            if (response.ok) {
                const data = await response.json();
                if (data.success) {
                    // Assicurati che tutti i campi siano presenti
                    const updatedStats = {
                        total: data.stats.total || 0,
                        today: data.stats.today || 0,
                        yesterday: data.stats.yesterday || 0,
                        last_7_days: data.stats.last_7_days || 0,
                        last_30_days: data.stats.last_30_days || 0,
                        by_type: data.stats.by_type || { all: 0, selected: 0, rejected: 0 },
                        preferences_stats: data.stats.preferences_stats || { analytics: 0, marketing: 0, preferences: 0 },
                        daily_stats: data.stats.daily_stats || [],
                        recent_consents: data.stats.recent_consents || [],
                        browser_stats: data.stats.browser_stats || {},
                        device_stats: data.stats.device_stats || {},
                        last_updated: data.stats.last_updated || new Date().toLocaleString('it-IT')
                    };
                    
                    setCookieStats(updatedStats);
                    
                    // Salva anche nel localStorage per persistenza
                    localStorage.setItem('cookie_stats', JSON.stringify(updatedStats));
                    localStorage.setItem('cookie_stats_timestamp', Date.now().toString());
                    
                    // Mostra toast solo se è un refresh MANUALE
                    if (isManualRefreshRef.current) {
                        toast.success('Statistiche aggiornate!');
                    }
                    
                    // Resetta il flag dopo il successo
                    isManualRefreshRef.current = false;
                    
                } else {
                    // Mostra errore sempre (sia manuale che automatico)
                    toast.error(data.message || 'Errore nell\'aggiornamento');
                    isManualRefreshRef.current = false;
                }
            } else {
                if (response.status === 401 || response.status === 403) {
                    toast.error('Devi essere autenticato come admin');
                } else {
                    toast.error(`Errore del server: ${response.status}`);
                }
                isManualRefreshRef.current = false;
            }
        } catch (error) {
            console.error('Errore nell\'aggiornamento:', error);
            toast.error('Errore di connessione');
            isManualRefreshRef.current = false;
        } finally {
            setIsRefreshing(false);
        }
    };

    // Carica le statistiche dal localStorage all'inizio se disponibili - SENZA TOAST
    useEffect(() => {
        // Controlla se ci sono statistiche salvate nel localStorage
        const savedStats = localStorage.getItem('cookie_stats');
        const savedTimestamp = localStorage.getItem('cookie_stats_timestamp');
        
        if (savedStats && savedTimestamp) {
            const timestamp = parseInt(savedTimestamp);
            const now = Date.now();
            const hoursDiff = (now - timestamp) / (1000 * 60 * 60);
            
            // Usa i dati salvati se hanno meno di 1 ora
            if (hoursDiff < 1) {
                try {
                    const parsedStats = JSON.parse(savedStats);
                    setCookieStats(prev => ({
                        ...prev,
                        ...parsedStats
                    }));
                } catch (e) {
                    console.error('Errore nel parsing delle statistiche salvate:', e);
                }
            }
        }
        
        // Fai un refresh iniziale quando si entra nella tab cookie - SENZA TOAST
        if (activeTab === "cookie_stats") {
            refreshCookieStats(false); // false = non manuale, quindi no toast
        }
    }, [activeTab]);

    // Aggiorna le statistiche quando cambia il periodo - SENZA TOAST
    useEffect(() => {
        if (activeTab === "cookie_stats") {
            refreshCookieStats(false); // false = non manuale, quindi no toast
        }
    }, [statsPeriod]);

    // Pulisci il timeout quando il componente si smonta
    useEffect(() => {
        return () => {
            if (refreshTimeoutRef.current) {
                clearTimeout(refreshTimeoutRef.current);
            }
        };
    }, []);

    // Ref per tracciare gli utenti già processati
    const processedUsersRef = useRef(new Set());

    // Gestione responsive
    useEffect(() => {
        const handleResize = () => {
            setWindowWidth(window.innerWidth);
            
            // Chiudi sidebar mobile/tablet quando si passa a desktop
            if (window.innerWidth >= 768) {
                setIsSidebarMobileOpen(false);
            }
            
            // Chiudi offcanvas quando si passa a schermi più grandi
            if (window.innerWidth >= 576) {
                setIsOffcanvasOpen(false);
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Funzione per gestire il cambio tab con chiusura sidebar su mobile
    const handleTabChange = (tab) => {
        setActiveTab(tab);
        if (windowWidth < 768) {
            setIsSidebarMobileOpen(false);
            setIsOffcanvasOpen(false);
        }
    };

    // Inizializza le attività dal localStorage
    const [activities, setActivities] = useState(() => {
        if (typeof window === 'undefined') return [];
        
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
        if (typeof window === 'undefined') return;
        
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

    // Gestione dark mode completa
    useEffect(() => {
        // Aggiungi listener per le preferenze di sistema
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handleChange = (e) => {
            if (!localStorage.getItem('darkMode')) {
                const newMode = e.matches;
                setIsDarkMode(newMode);
                document.body.classList.toggle('dark-mode', newMode);
                document.documentElement.setAttribute('data-theme', newMode ? 'dark' : 'light');
            }
        };
        
        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    // Salva dark mode in localStorage
    useEffect(() => {
        localStorage.setItem('darkMode', isDarkMode.toString());
    }, [isDarkMode]);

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
        
        // Reset delle modifiche CSS prima del logout
        document.body.classList.remove('dark-mode');
        document.documentElement.setAttribute('data-theme', 'light');
        document.documentElement.style.cssText = '';
        document.body.style.cssText = '';
        
        router.post('/admin/logout', {}, {
            onStart: () => setIsLoading(true),
            onFinish: () => {
                setIsLoading(false);
                // Forza un refresh completo dopo il logout
                window.location.reload();
            },
            replace: true
        });
    };

    // Toggle dark mode completa
    const toggleDarkMode = () => {
        const newMode = !isDarkMode;
        setIsDarkMode(newMode);
        
        // Aggiorna il body
        document.body.classList.toggle('dark-mode', newMode);
        document.documentElement.setAttribute('data-theme', newMode ? 'dark' : 'light');
        
        // Salva in localStorage
        localStorage.setItem('darkMode', newMode.toString());
    };

    // Toggle sidebar mobile
    const toggleSidebarMobile = () => {
        setIsSidebarMobileOpen(!isSidebarMobileOpen);
    };

    // Toggle sidebar collapse (solo desktop/tablet)
    const toggleSidebarCollapse = () => {
        setSidebarCollapsed(!sidebarCollapsed);
        if (isSidebarMobileOpen) {
            setIsSidebarMobileOpen(false);
        }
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
                
                toast.success("Impostazioni salvate con successo!", {
                    position: "top-right",
                    autoClose: 3000,
                });
            },
            onError: () => {
                toast.error("Errore nel salvataggio delle impostazioni", {
                    position: "top-right",
                    autoClose: 5000,
                });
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
                
                toast.success("Profilo aggiornato con successo!", {
                    position: "top-right",
                    autoClose: 3000,
                });
            },
            onError: () => {
                toast.error("Errore nell'aggiornamento del profilo", {
                    position: "top-right",
                    autoClose: 5000,
                });
            }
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

    useEffect(() => {
        return () => {
            // Reset degli stili quando il componente si smonta
            if (document.body.classList.contains('dark-mode')) {
                document.body.classList.remove('dark-mode');
                document.documentElement.setAttribute('data-theme', 'light');
            }
        };
    }, []);

    // Statistiche calcolate dai dati reali
    const stats = {
        totalUsers: regularUsers.length,
        adminUsers: adminUsers.length,
        activeUsers: regularUsers.length,
        totalRegularUsers: regularUsers.length
    };

    // Determina se mostrare hamburger in base alla larghezza dello schermo
    const showHamburger = windowWidth < 768;
    const showSidebarToggle = windowWidth >= 768;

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
                    {showHamburger && (
                        <button 
                            className="hamburger-btn btn btn-link text-decoration-none" 
                            onClick={toggleSidebarMobile}
                            aria-label="Apri menu"
                            disabled={isLoading}
                        >
                            <i className="bi bi-list fs-4"></i>
                        </button>
                    )}
                    
                    {showSidebarToggle && (
                        <button 
                            className="sidebar-toggle btn btn-link text-decoration-none" 
                            onClick={toggleSidebarCollapse}
                            aria-label="Espandi/Comprimi sidebar"
                            disabled={isLoading}
                        >
                            <i className={`bi bi-chevron-${sidebarCollapsed ? "right" : "left"} fs-5`}></i>
                        </button>
                    )}
                </div>
                <div className="header-right">
                    <button 
                        className="theme-toggle btn btn-outline-secondary btn-sm rounded-circle" 
                        onClick={toggleDarkMode} 
                        aria-label="Cambia tema"
                        disabled={isLoading}
                        title={isDarkMode ? "Passa a tema chiaro" : "Passa a tema scuro"}
                    >
                        <i className={`bi bi-${isDarkMode ? "sun" : "moon"}`}></i>
                    </button>
                    
                    {/* User Profile Dropdown Bootstrap */}
                    <div className="dropdown user-profile-dropdown ms-2">
                        <button 
                            className="btn btn-link text-decoration-none d-flex align-items-center gap-2 p-2 dropdown-toggle user-profile-trigger"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                            disabled={isLoading}
                        >
                            <div 
                                className="avatar rounded-circle d-flex align-items-center justify-content-center"
                                style={{ 
                                    background: getAvatarColor(auth?.user?.id, auth?.user?.name),
                                    width: '40px',
                                    height: '40px'
                                }}
                            >
                                <span className="text-white fw-bold">
                                    {auth?.user?.name?.charAt(0) || 'A'}
                                </span>
                            </div>
                            {/* User Info visibile sempre tranne su mobile */}
                            <div className="user-info text-start d-none d-sm-block">
                                <span className="name d-block fw-medium">{auth?.user?.name || 'Admin'}</span>
                                <span className="role small text-muted d-block">
                                    {auth?.user?.is_admin ? 'Super Admin' : 'Admin'}
                                </span>
                            </div>
                            <i className="bi bi-chevron-down"></i>
                        </button>
                        <ul className="dropdown-menu dropdown-menu-end shadow user-profile-menu">
                            <li className="dropdown-header px-3 py-2">
                                <div className="d-flex align-items-center gap-2">
                                    <div 
                                        className="avatar-lg rounded-circle d-flex align-items-center justify-content-center"
                                        style={{ 
                                            background: getAvatarColor(auth?.user?.id, auth?.user?.name),
                                            width: '50px',
                                            height: '50px'
                                        }}
                                    >
                                        <span className="text-white fw-bold fs-5">
                                            {auth?.user?.name?.charAt(0) || 'A'}
                                        </span>
                                    </div>
                                    <div>
                                        <h6 className="mb-0 fw-bold">{auth?.user?.name || 'Admin'}</h6>
                                        <p className="text-muted small mb-0">{auth?.user?.email || ''}</p>
                                    </div>
                                </div>
                            </li>
                            <li><hr className="dropdown-divider my-2" /></li>
                            <li>
                                <button 
                                    className="dropdown-item d-flex align-items-center"
                                    onClick={() => setShowProfileEdit(true)}
                                    disabled={isLoading}
                                >
                                    <i className="bi bi-person-gear me-2"></i>
                                    Modifica Profilo
                                </button>
                            </li>
                            <li>
                                <button 
                                    className="dropdown-item d-flex align-items-center"
                                    onClick={() => handleTabChange("settings")}
                                    disabled={isLoading}
                                >
                                    <i className="bi bi-gear me-2"></i>
                                    Impostazioni
                                </button>
                            </li>
                            <li><hr className="dropdown-divider my-2" /></li>
                            <li>
                                <button 
                                    className="dropdown-item d-flex align-items-center text-danger" 
                                    onClick={handleLogout}
                                    disabled={isLoading}
                                >
                                    <i className="bi bi-box-arrow-right me-2"></i>
                                    Logout
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </header>

            {/* Sidebar - Per mobile (<768px) e tablet/desktop (≥768px) */}
            <aside className={`admin-sidebar ${sidebarCollapsed ? "collapsed" : ""} ${isSidebarMobileOpen ? "mobile-open" : ""}`}>
                {showHamburger && isSidebarMobileOpen && (
                    <button 
                        className="sidebar-close-btn"
                        onClick={() => setIsSidebarMobileOpen(false)}
                        aria-label="Chiudi menu"
                    >
                        <i className="bi bi-x-lg"></i>
                    </button>
                )}
                
                <div className="sidebar-logo">
                    <i className="bi bi-shield-lock"></i>
                    {(!sidebarCollapsed || isSidebarMobileOpen) && <h3>{settings.siteName}</h3>}
                </div>
                
                <nav className="sidebar-nav">
                    <button
                        className={`nav-item ${activeTab === "dashboard" ? "active" : ""}`}
                        onClick={() => handleTabChange("dashboard")}
                        disabled={isLoading}
                    >
                        <i className="bi bi-speedometer2"></i>
                        {(!sidebarCollapsed || isSidebarMobileOpen) && <span>Dashboard</span>}
                    </button>
                    
                    <button
                        className={`nav-item ${activeTab === "users" ? "active" : ""}`}
                        onClick={() => handleTabChange("users")}
                        disabled={isLoading}
                    >
                        <i className="bi bi-people"></i>
                        {(!sidebarCollapsed || isSidebarMobileOpen) && <span>Utenti</span>}
                        {(!sidebarCollapsed || isSidebarMobileOpen) && stats.totalUsers > 0 && (
                            <span className="badge badge-primary">{stats.totalUsers}</span>
                        )}
                    </button>
                    
                    <button
                        className={`nav-item ${activeTab === "admins" ? "active" : ""}`}
                        onClick={() => handleTabChange("admins")}
                        disabled={isLoading}
                    >
                        <i className="bi bi-shield-check"></i>
                        {(!sidebarCollapsed || isSidebarMobileOpen) && <span>Amministratori</span>}
                    </button>
                    
                    <button
                        className={`nav-item ${activeTab === "activity" ? "active" : ""}`}
                        onClick={() => handleTabChange("activity")}
                        disabled={isLoading}
                    >
                        <i className="bi bi-activity"></i>
                        {(!sidebarCollapsed || isSidebarMobileOpen) && <span>Attività</span>}
                        {(!sidebarCollapsed || isSidebarMobileOpen) && recentActivities.length > 0 && (
                            <span className="badge badge-danger">{recentActivities.length}</span>
                        )}
                    </button>
                    
                    <button
                        className={`nav-item ${activeTab === "cookie_stats" ? "active" : ""}`}
                        onClick={() => handleTabChange("cookie_stats")}
                        disabled={isLoading}
                    >
                        <i className="bi bi-cookie"></i>
                        {(!sidebarCollapsed || isSidebarMobileOpen) && <span>Cookie</span>}
                        {(!sidebarCollapsed || isSidebarMobileOpen) && props.cookie_stats?.today > 0 && (
                            <span className="badge badge-warning">{props.cookie_stats.today}</span>
                        )}
                    </button>

                    <button
                        className={`nav-item ${activeTab === "settings" ? "active" : ""}`}
                        onClick={() => handleTabChange("settings")}
                        disabled={isLoading}
                    >
                        <i className="bi bi-gear"></i>
                        {(!sidebarCollapsed || isSidebarMobileOpen) && <span>Impostazioni</span>}
                    </button>
                </nav>
                
                <div className="sidebar-footer">
                    <div className="system-status">
                        <div className="status-indicator online"></div>
                        {(!sidebarCollapsed || isSidebarMobileOpen) && <span>Sistema Online</span>}
                    </div>
                </div>
            </aside>

            {/* Overlay per sidebar mobile */}
            {isSidebarMobileOpen && windowWidth < 768 && (
                <div 
                    className="sidebar-overlay" 
                    onClick={() => setIsSidebarMobileOpen(false)}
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
                            {/* Stats Cards: layout a colonne più fluido */}
                            <div className="row g-3 mb-2 text-center">
                                {[
                                    { label: 'Utenti Totali', value: stats.totalUsers, icon: 'bi-people-fill', bg: 'bg-primary' },
                                    { label: 'Utenti Attivi', value: stats.activeUsers, icon: 'bi-person-check-fill', bg: 'bg-success' },
                                    { label: 'Amministratori', value: stats.adminUsers, icon: 'bi-shield-fill', bg: 'bg-danger' }
                                ].map((stat, idx) => (
                                    <div key={idx} className="col-12 col-sm-6 col-md-4">
                                        <div className="card shadow-sm py-4">
                                            <div className={`mx-auto ${stat.bg} text-white rounded-circle d-flex align-items-center justify-content-center mb-3`} style={{ width: '60px', height: '60px' }}>
                                                <i className={`bi ${stat.icon} fs-3`}></i>
                                            </div>
                                            <h4 className="fw-bold mb-1">{stat.value}</h4>
                                            <small className="text-muted">{stat.label}</small>
                                        </div>
                                    </div>
                                ))}
                            </div>


                            {/* Tabella + Grafico: layout ottimizzato */}
                            <div className="row g-3">
                                {/* Ultimi Utenti Registrati */}
                                <div className="col-12 col-lg-7">
                                    <div className="card shadow-sm h-100">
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
                                        <div className="card-body p-0">
                                            {recentRegularUsers.length === 0 ? (
                                                <div className="text-center py-4">
                                                    <i className="bi bi-people display-4 text-muted mb-3"></i>
                                                    <p className="text-muted mb-0">Nessun utente registrato</p>
                                                </div>
                                            ) : (
                                                <div className="table-responsive">
                                                    <table className="table table-hover mb-0">
                                                        <thead>
                                                            <tr>
                                                                <th>#</th>
                                                                <th>Nome</th>
                                                                <th className="d-none d-md-table-cell">Email</th>
                                                                <th className="d-none d-sm-table-cell">Registrazione</th>
                                                                <th className="d-none d-md-table-cell">ID</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {recentRegularUsers.map((user, index) => (
                                                                <tr key={user.id}>
                                                                    <td className="text-muted">{index + 1}</td>
                                                                    <td>
                                                                        <div className="d-flex align-items-center">
                                                                            <div 
                                                                                className="avatar-sm me-2 d-flex align-items-center justify-content-center rounded-circle text-white fw-bold"
                                                                                style={{ 
                                                                                    background: avatarColors[user.id] || getAvatarColor(user.id, user.name),
                                                                                    width: '36px',
                                                                                    height: '36px',
                                                                                    flexShrink: 0
                                                                                }}
                                                                            >
                                                                                {user.name.charAt(0).toUpperCase()}
                                                                            </div>
                                                                            <div>
                                                                                <div className="fw-medium">{user.name}</div>
                                                                                <small className="text-muted d-block d-md-none">{user.email}</small>
                                                                            </div>
                                                                        </div>
                                                                    </td>
                                                                    <td className="d-none d-md-table-cell text-truncate" style={{ maxWidth: '200px' }} title={user.email}>
                                                                        {user.email}
                                                                    </td>
                                                                    <td className="d-none d-sm-table-cell">
                                                                        <div className="small">{new Date(user.created_at).toLocaleDateString('it-IT')}</div>
                                                                        <small className="text-muted">{new Date(user.created_at).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}</small>
                                                                    </td>
                                                                    <td className="d-none d-md-table-cell text-muted text-center">#{user.id}</td>
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Grafico Statistiche */}
                                <div className="col-12 col-lg-5">
                                    <div className="card shadow-sm h-100">
                                        <div className="card-header">
                                            <h5 className="mb-0">Statistiche Utenti</h5>
                                        </div>
                                        <div className="card-body d-flex flex-column justify-content-center">
                                            <div className="chart-labels">
                                                <div className="d-flex align-items-center mb-2">
                                                    <span className="color-dot bg-primary rounded-circle me-2" style={{ width: '12px', height: '12px', display: 'inline-block' }}></span>
                                                    <div>
                                                        <div className="fw-medium">Utenti Normali</div>
                                                        <div className="text-muted">{stats.totalUsers} utenti</div>
                                                    </div>
                                                </div>
                                                <div className="d-flex align-items-center mb-2">
                                                    <span className="color-dot bg-danger rounded-circle me-2" style={{ width: '12px', height: '12px', display: 'inline-block' }}></span>
                                                    <div>
                                                        <div className="fw-medium">Amministratori</div>
                                                        <div className="text-muted">{stats.adminUsers} utenti</div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="mt-4 pt-3 border-top">
                                                <div className="d-flex justify-content-between mb-2">
                                                    <small className="text-muted">Distribuzione utenti:</small>
                                                    <small className="text-muted">{stats.totalUsers + stats.adminUsers} totali</small>
                                                </div>
                                                <div className="progress" style={{ height: '10px' }}>
                                                    <div 
                                                        className="progress-bar bg-primary" 
                                                        style={{ width: `${stats.totalUsers > 0 ? (stats.totalUsers / (stats.totalUsers + stats.adminUsers)) * 100 : 0}%` }}
                                                    ></div>
                                                    <div 
                                                        className="progress-bar bg-danger" 
                                                        style={{ width: `${stats.adminUsers > 0 ? (stats.adminUsers / (stats.totalUsers + stats.adminUsers)) * 100 : 0}%` }}
                                                    ></div>
                                                </div>
                                                <div className="d-flex justify-content-between mt-2">
                                                    <small className="text-muted">
                                                        <span className="color-dot bg-primary d-inline-block me-1 rounded-circle" style={{ width: '10px', height: '10px' }}></span>
                                                        Utenti ({stats.totalUsers})
                                                    </small>
                                                    <small className="text-muted">
                                                        <span className="color-dot bg-danger d-inline-block me-1 rounded-circle" style={{ width: '10px', height: '10px' }}></span>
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
                        <div className="card border-0">
                            {/* Header a colonne */}
                            <div className="card-header py-3">
                                <div className="container-fluid">
                                    <div className="row align-items-center">
                                        {/* Titolo a sinistra */}
                                        <div className="col-12 col-md-6">
                                            <h5 className="fw-bold mb-0">
                                                Gestione Utenti ({sortedRegularUsers.length})
                                            </h5>
                                        </div>
                                        
                                        {/* Cerca a destra */}
                                        <div className="col-12 col-md-6 d-flex justify-content-md-end mt-2 mt-md-0">
                                            <div className="input-group" style={{ maxWidth: '300px' }}>
                                                <span className="input-group-text">
                                                    <i className="bi bi-search"></i>
                                                </span>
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
                                    </div>
                                </div>
                            </div>

                            {/* Corpo Card */}
                            <div className="card-body p-0">
                                {filteredUsers.length === 0 ? (
                                    <div className="text-center py-5">
                                        <i className="bi bi-people display-4 text-muted mb-3"></i>
                                        <p className="text-muted mb-0">
                                            {searchTerm ? "Nessun utente trovato" : "Nessun utente registrato"}
                                        </p>
                                    </div>
                                ) : (
                                    <div className="table-responsive">
                                        <table className="table mb-0 table-hover align-middle">
                                            <thead className="table-light">
                                                <tr>
                                                    <th width="60">#</th>
                                                    <th width="80" className="d-none d-md-table-cell">ID</th>
                                                    <th>Nome</th>
                                                    <th className="d-none d-md-table-cell">Email</th>
                                                    <th className="d-none d-sm-table-cell">Data Registrazione</th>
                                                    <th width="100">Azioni</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {filteredUsers.map((user, index) => (
                                                    <tr key={user.id}>
                                                        <td className="text-muted">{index + 1}</td>
                                                        <td className="text-muted d-none d-md-table-cell">#{user.id}</td>
                                                        <td>
                                                            <div className="d-flex align-items-center">
                                                                <div 
                                                                    className="d-flex align-items-center justify-content-center me-2 me-sm-3"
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
                                                                    <small className="text-muted d-block d-md-none">
                                                                        {user.email}
                                                                    </small>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="d-none d-md-table-cell">
                                                            <div className="text-truncate" style={{ maxWidth: '250px' }} title={user.email}>
                                                                {user.email}
                                                            </div>
                                                        </td>
                                                        <td className="d-none d-sm-table-cell">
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
                                                                title="Elimina Utente"
                                                            >
                                                                <i className="bi bi-trash"></i>
                                                                <span className="d-none d-sm-inline ms-1">Elimina</span>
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
                        <div className="d-flex flex-wrap gap-3 justify-content-start">
                            {sortedAdminUsers.length === 0 ? (
                                <div className="w-100 text-center py-5">
                                    <i className="bi bi-shield-check display-4 text-muted mb-3"></i>
                                    <p className="text-muted">Nessun amministratore trovato</p>
                                </div>
                            ) : (
                                sortedAdminUsers.map((admin) => (
                                    <div 
                                        key={admin.id} 
                                        className="flex-grow-1 flex-shrink-0" 
                                        style={{ minWidth: '250px', maxWidth: '100%', flexBasis: 'calc(33.333% - 1rem)' }}
                                    >
                                        <div className="card border-0 mb-3">
                                            <div className="card-header d-flex align-items-center justify-content-between py-2">
                                                <div className="d-flex align-items-center gap-3">
                                                    <div 
                                                        className="avatar-md rounded-circle d-flex align-items-center justify-content-center text-white fw-bold fs-5"
                                                        style={{ 
                                                            background: avatarColors[admin.id] || getAvatarColor(admin.id, admin.name), 
                                                            width: '40px', 
                                                            height: '40px' 
                                                        }}
                                                    >
                                                        {admin.name.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div className="d-flex flex-column">
                                                        <h6 className="mb-0 fw-bold text-truncate">{admin.name}</h6>
                                                        <small className="text-muted text-truncate">{admin.email}</small>
                                                    </div>
                                                </div>
                                                <span className="badge bg-danger">Admin</span>
                                            </div>

                                            <div className="card-body d-flex justify-content-between">
                                                <div>
                                                    <small className="text-muted">Registrato:</small>
                                                    <div className="fw-medium">{new Date(admin.created_at).toLocaleDateString('it-IT')}</div>
                                                </div>
                                                <div>
                                                    <small className="text-muted">ID:</small>
                                                    <div className="fw-medium">#{admin.id}</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}

                    {/* Activity Tab */}
                    {activeTab === "activity" && (
                        <>
                            {/* Sezione Attività Recenti */}
                            <div className="row g-3 mb-4">
                                <div className="col-12">
                                    <div className="card">
                                        <div className="card-header d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-2">
                                            <div>
                                                <h5 className="mb-0">Attività Recenti</h5>
                                                <small className="text-muted">
                                                    {recentActivities.length} attività non lette
                                                </small>
                                            </div>
                                            {recentActivities.length > 0 && (
                                                <button 
                                                    className="btn btn-sm btn-outline-primary mt-2 mt-md-0"
                                                    onClick={handleMarkAllAsRead}
                                                    disabled={isLoading}
                                                >
                                                    <i className="bi bi-check-all"></i>
                                                    <span className="ms-1">Segna tutte come lette</span>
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
                                                            <span className="badge bg-warning text-dark position-absolute d-none d-sm-block" style={{ top: '12px', right: '12px', zIndex: 2 }}>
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
                                                                <div className="d-flex justify-content-between align-items-start">
                                                                    <h6 className="mb-1">{activity.title}</h6>
                                                                    <span className="badge bg-warning text-dark d-sm-none ms-2">Nuovo</span>
                                                                </div>
                                                                <p className="text-muted mb-1">{activity.description}</p>
                                                                <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center">
                                                                    <small className="text-muted mb-1 mb-sm-0">
                                                                        <i className="bi bi-person me-1"></i>
                                                                        {activity.user}
                                                                    </small>
                                                                    <small className="text-muted">
                                                                        {activity.date} - {activity.time}
                                                                    </small>
                                                                </div>
                                                                <div className="activity-actions mt-2">
                                                                    <button
                                                                        className="btn btn-sm btn-success me-2 mb-2"
                                                                        onClick={() => handleMarkAsRead(activity.id)}
                                                                        title="Segna come letta"
                                                                    >
                                                                        <i className="bi bi-check"></i>
                                                                        <span className="ms-1">Segna come letta</span>
                                                                    </button>
                                                                    <button
                                                                        className="btn btn-sm btn-outline-danger mb-2"
                                                                        onClick={() => handleDeleteActivity(activity.id)}
                                                                        title="Elimina attività"
                                                                    >
                                                                        <i className="bi bi-trash"></i>
                                                                        <span className="ms-1">Elimina</span>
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

                            {/* Sezione Attività Passate */}
                            <div className="row">
                                <div className="col-12">
                                    <div className="card">
                                        <div className="card-header d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-2">
                                            <div>
                                                <h5 className="mb-0">Cronologia Attività</h5>
                                                <small className="text-muted">
                                                    {pastActivities.length} attività passate
                                                </small>
                                            </div>
                                            {pastActivities.length > 0 && (
                                                <button 
                                                    className="btn btn-sm btn-outline-danger mt-2 mt-md-0"
                                                    onClick={handleClearAllActivities}
                                                    disabled={isLoading}
                                                >
                                                    <i className="bi bi-trash"></i>
                                                    <span className="ms-1">Elimina Tutto</span>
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
                                                                <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center">
                                                                    <small className="text-muted mb-1 mb-sm-0">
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

                    {/* Cookie Stats Tab */}
                    {activeTab === "cookie_stats" && (
                        <div className="container-fluid">
                            <div className="row mb-4">
                                <div className="col-12">
                                    <div className="card">
                                        <div className="card-header d-flex justify-content-between align-items-center">
                                            <h5 className="mb-0">
                                                <i className="bi bi-bar-chart-fill me-2"></i>
                                                Statistiche Cookie
                                            </h5>
                                            <div className="d-flex gap-2">
                                                <button 
                                                    className="btn btn-sm btn-outline-primary"
                                                    onClick={() => refreshCookieStats(true)}
                                                    disabled={isRefreshing}
                                                >
                                                    {isRefreshing ? (
                                                        <>
                                                            <span className="spinner-border spinner-border-sm me-2"></span>
                                                            Aggiornamento...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <i className="bi bi-arrow-clockwise"></i> Aggiorna
                                                        </>
                                                    )}
                                                </button>
                                                <select 
                                                    className="form-select form-select-sm w-auto"
                                                    value={statsPeriod}
                                                    onChange={(e) => setStatsPeriod(e.target.value)}
                                                    disabled={isRefreshing}
                                                >
                                                    <option value="7days">Ultimi 7 giorni</option>
                                                    <option value="30days">Ultimi 30 giorni</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className="card-body">
                                            {cookieStats.total === 0 ? (
                                                <div className="alert alert-info">
                                                    <i className="bi bi-info-circle me-2"></i>
                                                    Nessun consenso cookie registrato ancora.
                                                </div>
                                            ) : (
                                                <>
                                                    {/* Statistiche principali */}
                                                    <div className="row g-3 mb-4">
                                                        <div className="col-md-3 col-sm-6">
                                                            <div className="stat-card bg-primary text-white">
                                                                <div className="stat-icon">
                                                                    <i className="bi bi-cookie"></i>
                                                                </div>
                                                                <div className="stat-content">
                                                                    <h3>{(cookieStats.total || 0).toLocaleString()}</h3>
                                                                    <p>Consensi Totali</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        
                                                        <div className="col-md-3 col-sm-6">
                                                            <div className="stat-card bg-success text-white">
                                                                <div className="stat-icon">
                                                                    <i className="bi bi-check-circle-fill"></i>
                                                                </div>
                                                                <div className="stat-content">
                                                                    <h3>{(cookieStats.by_type?.all || 0).toLocaleString()}</h3>
                                                                    <p>Accetta Tutto</p>
                                                                    <small className="opacity-75">
                                                                        {cookieStats.total > 0 ? 
                                                                            ((cookieStats.by_type?.all || 0) / cookieStats.total * 100).toFixed(1) : 0}%
                                                                    </small>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        
                                                        <div className="col-md-3 col-sm-6">
                                                            <div className="stat-card bg-warning text-white">
                                                                <div className="stat-icon">
                                                                    <i className="bi bi-sliders"></i>
                                                                </div>
                                                                <div className="stat-content">
                                                                    <h3>{(cookieStats.by_type?.selected || 0).toLocaleString()}</h3>
                                                                    <p>Personalizzati</p>
                                                                    <small className="opacity-75">
                                                                        {cookieStats.total > 0 ? 
                                                                            ((cookieStats.by_type?.selected || 0) / cookieStats.total * 100).toFixed(1) : 0}%
                                                                    </small>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        
                                                        <div className="col-md-3 col-sm-6">
                                                            <div className="stat-card bg-danger text-white">
                                                                <div className="stat-icon">
                                                                    <i className="bi bi-x-circle-fill"></i>
                                                                </div>
                                                                <div className="stat-content">
                                                                    <h3>{(cookieStats.by_type?.rejected || 0).toLocaleString()}</h3>
                                                                    <p>Rifiuta Tutto</p>
                                                                    <small className="opacity-75">
                                                                        {cookieStats.total > 0 ? 
                                                                            ((cookieStats.by_type?.rejected || 0) / cookieStats.total * 100).toFixed(1) : 0}%
                                                                    </small>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    
                                                    {/* Timeline giornaliera - SEMPRE VISIBILE SE CI SONO DATI */}
                                                    <div className="row mb-4">
                                                        <div className="col-12">
                                                            <div className="card">
                                                                <div className="card-header">
                                                                    <h6 className="mb-0">
                                                                        <i className="bi bi-graph-up me-2"></i>
                                                                        Andamento Giornaliero
                                                                    </h6>
                                                                </div>
                                                                <div className="card-body">
                                                                    {cookieStats.daily_stats && cookieStats.daily_stats.length > 0 ? (
                                                                        <div className="timeline-chart">
                                                                            {cookieStats.daily_stats.map((day, index) => (
                                                                                <div key={index} className="timeline-day">
                                                                                    <div className="timeline-date">
                                                                                        <small>{day.day_name}</small>
                                                                                        <div>{day.label?.split('/')[0] || ''}</div>
                                                                                    </div>
                                                                                    <div className="timeline-bar">
                                                                                        <div className="progress" style={{ height: '24px' }}>
                                                                                            {day.total > 0 && (
                                                                                                <>
                                                                                                    <div 
                                                                                                        className="progress-bar bg-success" 
                                                                                                        style={{ width: `${((day.all || 0) / day.total) * 100}%` }}
                                                                                                        title={`Accetta Tutto: ${day.all || 0}`}
                                                                                                    ></div>
                                                                                                    <div 
                                                                                                        className="progress-bar bg-warning" 
                                                                                                        style={{ width: `${((day.selected || 0) / day.total) * 100}%` }}
                                                                                                        title={`Personalizzato: ${day.selected || 0}`}
                                                                                                    ></div>
                                                                                                    <div 
                                                                                                        className="progress-bar bg-danger" 
                                                                                                        style={{ width: `${((day.rejected || 0) / day.total) * 100}%` }}
                                                                                                        title={`Rifiuta: ${day.rejected || 0}`}
                                                                                                    ></div>
                                                                                                </>
                                                                                            )}
                                                                                        </div>
                                                                                        <small className="text-center d-block mt-1">
                                                                                            Tot: {day.total || 0}
                                                                                        </small>
                                                                                    </div>
                                                                                </div>
                                                                            ))}
                                                                        </div>
                                                                    ) : (
                                                                        <div className="text-center py-3">
                                                                            <p className="text-muted">Nessun dato disponibile</p>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    
                                                    {/* Preferenze attivate - SEMPRE VISIBILE */}
                                                    <div className="row mb-4">
                                                        <div className="col-md-6">
                                                            <div className="card h-100">
                                                                <div className="card-header">
                                                                    <h6 className="mb-0">
                                                                        <i className="bi bi-gear-wide-connected me-2"></i>
                                                                        Preferenze Attivate
                                                                    </h6>
                                                                </div>
                                                                <div className="card-body">
                                                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                                                        <div>
                                                                            <i className="bi bi-graph-up text-primary me-2"></i>
                                                                            <span>Cookie Analitici</span>
                                                                        </div>
                                                                        <div className="text-end">
                                                                            <strong>{(cookieStats.preferences_stats?.analytics || 0).toLocaleString()}</strong>
                                                                            <small className="text-muted ms-2">
                                                                                ({cookieStats.total > 0 ? 
                                                                                    ((cookieStats.preferences_stats?.analytics || 0) / cookieStats.total * 100).toFixed(1) : 0}%)
                                                                            </small>
                                                                        </div>
                                                                    </div>
                                                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                                                        <div>
                                                                            <i className="bi bi-megaphone text-warning me-2"></i>
                                                                            <span>Cookie Marketing</span>
                                                                        </div>
                                                                        <div className="text-end">
                                                                            <strong>{(cookieStats.preferences_stats?.marketing || 0).toLocaleString()}</strong>
                                                                            <small className="text-muted ms-2">
                                                                                ({cookieStats.total > 0 ? 
                                                                                    ((cookieStats.preferences_stats?.marketing || 0) / cookieStats.total * 100).toFixed(1) : 0}%)
                                                                            </small>
                                                                        </div>
                                                                    </div>
                                                                    <div className="d-flex justify-content-between align-items-center">
                                                                        <div>
                                                                            <i className="bi bi-sliders text-success me-2"></i>
                                                                            <span>Cookie Preferenze</span>
                                                                        </div>
                                                                        <div className="text-end">
                                                                            <strong>{(cookieStats.preferences_stats?.preferences || 0).toLocaleString()}</strong>
                                                                            <small className="text-muted ms-2">
                                                                                ({cookieStats.total > 0 ? 
                                                                                    ((cookieStats.preferences_stats?.preferences || 0) / cookieStats.total * 100).toFixed(1) : 0}%)
                                                                            </small>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        
                                                        {/* Browser e Dispositivi - SEMPRE VISIBILE */}
                                                        <div className="col-md-6">
                                                            <div className="card h-100">
                                                                <div className="card-header">
                                                                    <h6 className="mb-0">
                                                                        <i className="bi bi-laptop me-2"></i>
                                                                        Browser e Dispositivi
                                                                    </h6>
                                                                </div>
                                                                <div className="card-body">
                                                                    <div className="row">
                                                                        <div className="col-6">
                                                                            <h6>
                                                                                <i className="bi bi-browser-chrome me-2"></i>
                                                                                Browser
                                                                            </h6>
                                                                            {Object.entries(cookieStats.browser_stats || {}).length > 0 ? (
                                                                                Object.entries(cookieStats.browser_stats).map(([browser, count]) => (
                                                                                    <div key={browser} className="d-flex justify-content-between align-items-center mb-2">
                                                                                        <span className="text-truncate" style={{maxWidth: '70px'}}>
                                                                                            {browser}
                                                                                        </span>
                                                                                        <span className="badge bg-secondary">{count}</span>
                                                                                    </div>
                                                                                ))
                                                                            ) : (
                                                                                <p className="text-muted small">Nessun dato</p>
                                                                            )}
                                                                        </div>
                                                                        <div className="col-6">
                                                                            <h6>
                                                                                <i className="bi bi-phone me-2"></i>
                                                                                Dispositivi
                                                                            </h6>
                                                                            {Object.entries(cookieStats.device_stats || {}).length > 0 ? (
                                                                                Object.entries(cookieStats.device_stats).map(([device, count]) => (
                                                                                    <div key={device} className="d-flex justify-content-between align-items-center mb-2">
                                                                                        <span>{device}</span>
                                                                                        <span className="badge bg-info">{count}</span>
                                                                                    </div>
                                                                                ))
                                                                            ) : (
                                                                                <p className="text-muted small">Nessun dato</p>
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    
                                                    {/* Ultimi consensi - SEMPRE VISIBILE */}
                                                    <div className="row">
                                                        <div className="col-12">
                                                            <div className="card">
                                                                <div className="card-header d-flex justify-content-between align-items-center">
                                                                    <h6 className="mb-0">
                                                                        <i className="bi bi-clock-history me-2"></i>
                                                                        Ultimi Consensi
                                                                    </h6>
                                                                    <small className="text-muted">
                                                                        Aggiornato: {cookieStats.last_updated || 'Ora'}
                                                                    </small>
                                                                </div>
                                                                <div className="card-body">
                                                                    {cookieStats.recent_consents && cookieStats.recent_consents.length > 0 ? (
                                                                        <div className="table-responsive">
                                                                            <table className="table table-sm table-hover">
                                                                                <thead>
                                                                                    <tr>
                                                                                        <th><i className="bi bi-calendar me-1"></i> Data/Ora</th>
                                                                                        <th><i className="bi bi-tag me-1"></i> Tipo</th>
                                                                                        <th><i className="bi bi-check2-circle me-1"></i> Preferenze</th>
                                                                                        <th><i className="bi bi-browser-chrome me-1"></i> Browser</th>
                                                                                        <th><i className="bi bi-laptop me-1"></i> Dispositivo</th>
                                                                                    </tr>
                                                                                </thead>
                                                                                <tbody>
                                                                                    {(cookieStats.recent_consents || []).map((consent, index) => (
                                                                                        <tr key={index}>
                                                                                            <td>
                                                                                                <small>{consent.created_at || 'N/D'}</small>
                                                                                            </td>
                                                                                            <td>
                                                                                                <span className={`badge ${
                                                                                                    (consent.type || '') === 'all' ? 'bg-success' :
                                                                                                    (consent.type || '') === 'selected' ? 'bg-warning' : 'bg-danger'
                                                                                                }`}>
                                                                                                    <i className={`bi ${
                                                                                                        (consent.type || '') === 'all' ? 'bi-check-circle' :
                                                                                                        (consent.type || '') === 'selected' ? 'bi-sliders' : 'bi-x-circle'
                                                                                                    } me-1`}></i>
                                                                                                    {consent.type_label || 'Sconosciuto'}
                                                                                                </span>
                                                                                            </td>
                                                                                            <td>
                                                                                                <div className="d-flex flex-wrap gap-1">
                                                                                                    {(consent.preferences?.analytics) && (
                                                                                                        <span className="badge bg-primary" title="Analytics">
                                                                                                            <i className="bi bi-graph-up"></i>
                                                                                                        </span>
                                                                                                    )}
                                                                                                    {(consent.preferences?.marketing) && (
                                                                                                        <span className="badge bg-warning" title="Marketing">
                                                                                                            <i className="bi bi-megaphone"></i>
                                                                                                        </span>
                                                                                                    )}
                                                                                                    {(consent.preferences?.preferences) && (
                                                                                                        <span className="badge bg-success" title="Preferenze">
                                                                                                            <i className="bi bi-sliders"></i>
                                                                                                        </span>
                                                                                                    )}
                                                                                                    {(!consent.preferences?.analytics && !consent.preferences?.marketing && !consent.preferences?.preferences) && (
                                                                                                        <small className="text-muted">Solo necessari</small>
                                                                                                    )}
                                                                                                </div>
                                                                                            </td>
                                                                                            <td>
                                                                                                <div className="d-flex align-items-center">
                                                                                                    {consent.browser && (
                                                                                                        <>
                                                                                                            <i className={`bi ${
                                                                                                                consent.browser.toLowerCase().includes('chrome') ? 'bi-browser-chrome text-primary' :
                                                                                                                consent.browser.toLowerCase().includes('firefox') ? 'bi-browser-firefox text-orange' :
                                                                                                                consent.browser.toLowerCase().includes('safari') ? 'bi-browser-safari text-info' :
                                                                                                                consent.browser.toLowerCase().includes('edge') ? 'bi-browser-edge text-primary' :
                                                                                                                consent.browser.toLowerCase().includes('opera') ? 'bi-browser-opera text-danger' :
                                                                                                                'bi-globe text-secondary'
                                                                                                            } me-2`}></i>
                                                                                                            <span>{consent.browser}</span>
                                                                                                        </>
                                                                                                    )}
                                                                                                    {!consent.browser && (
                                                                                                        <span className="text-muted">Sconosciuto</span>
                                                                                                    )}
                                                                                                </div>
                                                                                            </td>
                                                                                            <td>
                                                                                                <div className="d-flex align-items-center">
                                                                                                    {consent.device_type && (
                                                                                                        <>
                                                                                                            <i className={`bi ${
                                                                                                                consent.device_type.toLowerCase().includes('mobile') ? 'bi-phone text-info' :
                                                                                                                consent.device_type.toLowerCase().includes('tablet') ? 'bi-tablet text-warning' :
                                                                                                                'bi-laptop text-success'
                                                                                                            } me-2`}></i>
                                                                                                            <span>
                                                                                                                {consent.device_type === 'Mobile' ? 'Mobile' :
                                                                                                                consent.device_type === 'Tablet' ? 'Tablet' :
                                                                                                                'Desktop'}
                                                                                                            </span>
                                                                                                        </>
                                                                                                    )}
                                                                                                    {!consent.device_type && (
                                                                                                        <span className="text-muted">Desktop</span>
                                                                                                    )}
                                                                                                </div>
                                                                                            </td>
                                                                                        </tr>
                                                                                    ))}
                                                                                </tbody>
                                                                            </table>
                                                                        </div>
                                                                    ) : (
                                                                        <div className="text-center py-3">
                                                                            <p className="text-muted">Nessun consenso recente</p>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Settings Tab */}
                    {activeTab === "settings" && (
                        <div className="container-fluid px-0 px-md-2 px-lg-3">
                            <div className="row g-3 g-md-4">
                                {/* Card Impostazioni Sistema */}
                                <div className="col-12">
                                    <div className="card border-0 shadow-sm">
                                        {/* Header Card */}
                                        <div className="card-header bg-transparent border-0 py-3 py-md-4">
                                            <div className="d-flex flex-row align-items-start gap-3">
                                                <div className="bg-primary bg-opacity-10 rounded-3 p-2 p-md-3 d-none d-sm-flex">
                                                    <i className="bi bi-sliders text-primary fs-3 fs-md-4"></i>
                                                </div>
                                                <div className="text-start w-100">
                                                    <h4 className="mb-1 fw-bold fs-4 fs-md-3">Impostazioni Sistema</h4>
                                                    <p className="text-muted mb-0 small">Configura le preferenze generali del sistema</p>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="card-body p-3 p-md-4">
                                            <form onSubmit={handleSaveSettings}>
                                                {/* Sezione Configurazione Base */}
                                                <div className="mb-4 mb-md-5">
                                                    <div className="d-flex align-items-center mb-3">
                                                        <i className="bi bi-building fs-5 text-muted me-2 d-none d-sm-block"></i>
                                                        <h6 className="fw-semibold mb-0 text-uppercase text-muted">Configurazione Base</h6>
                                                    </div>
                                                    
                                                    <div className="row g-3 g-md-4">
                                                        {/* Nome Sistema */}
                                                        <div className="col-12 col-md-6">
                                                            <div className="card h-100">
                                                                <div className="card-body p-3 p-md-4">
                                                                    <div className="d-flex align-items-start mb-3">
                                                                        <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-3 flex-shrink-0 d-none d-sm-flex">
                                                                            <i className="bi bi-laptop text-primary"></i>
                                                                        </div>
                                                                        <div className="flex-grow-1">
                                                                            <label className="form-label fw-semibold mb-1 d-block">Nome Sistema</label>
                                                                            <p className="text-muted small mb-0 d-none d-md-block">Il nome visualizzato nel pannello</p>
                                                                            <p className="text-muted small mb-0 d-block d-md-none">Nome visualizzato</p>
                                                                        </div>
                                                                    </div>
                                                                    <div className="input-group mt-3">
                                                                        <span className="input-group-text bg-transparent border-end-0">
                                                                            <i className="bi bi-textarea-t"></i>
                                                                        </span>
                                                                        <input
                                                                            type="text"
                                                                            className="form-control border-start-0"
                                                                            value={settings.siteName}
                                                                            onChange={(e) => handleSettingChange('siteName', e.target.value)}
                                                                            disabled={isLoading}
                                                                            placeholder="Es. Admin Dashboard Pro"
                                                                        />
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        
                                                        {/* Email Amministratore */}
                                                        <div className="col-12 col-md-6">
                                                            <div className="card h-100">
                                                                <div className="card-body p-3 p-md-4">
                                                                    <div className="d-flex align-items-start mb-3">
                                                                        <div className="bg-success bg-opacity-10 rounded-circle p-2 me-3 flex-shrink-0 d-none d-sm-flex">
                                                                            <i className="bi bi-envelope-at text-success"></i>
                                                                        </div>
                                                                        <div className="flex-grow-1">
                                                                            <label className="form-label fw-semibold mb-1 d-block">Email Amministratore</label>
                                                                            <p className="text-muted small mb-0 d-none d-md-block">Per notifiche e comunicazioni</p>
                                                                            <p className="text-muted small mb-0 d-block d-md-none">Email notifiche</p>
                                                                        </div>
                                                                    </div>
                                                                    <div className="input-group mt-3">
                                                                        <span className="input-group-text bg-transparent border-end-0">
                                                                            <i className="bi bi-at"></i>
                                                                        </span>
                                                                        <input
                                                                            type="email"
                                                                            className="form-control border-start-0"
                                                                            value={settings.adminEmail}
                                                                            onChange={(e) => handleSettingChange('adminEmail', e.target.value)}
                                                                            disabled={isLoading}
                                                                            placeholder="admin@azienda.com"
                                                                        />
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                
                                                {/* Sezione Preferenze Visualizzazione */}
                                                <div className="mb-4 mb-md-5">
                                                    <div className="d-flex align-items-center mb-3">
                                                        <i className="bi bi-clock fs-5 text-muted me-2 d-none d-sm-block"></i>
                                                        <h6 className="fw-semibold mb-0 text-uppercase text-muted">Preferenze Visualizzazione</h6>
                                                    </div>
                                                    
                                                    <div className="row g-3 g-md-4">
                                                        {/* Fuso Orario */}
                                                        <div className="col-12 col-md-6">
                                                            <div className="card h-100">
                                                                <div className="card-body p-3 p-md-4">
                                                                    <div className="d-flex align-items-start mb-3">
                                                                        <div className="bg-warning bg-opacity-10 rounded-circle p-2 me-3 flex-shrink-0 d-none d-sm-flex">
                                                                            <i className="bi bi-globe-americas text-warning"></i>
                                                                        </div>
                                                                        <div className="flex-grow-1">
                                                                            <label className="form-label fw-semibold mb-1 d-block">Fuso Orario</label>
                                                                            <p className="text-muted small mb-0 d-none d-md-block">Imposta il timezone del sistema</p>
                                                                            <p className="text-muted small mb-0 d-block d-md-none">Timezone sistema</p>
                                                                        </div>
                                                                    </div>
                                                                    <div className="input-group mt-3">
                                                                        <span className="input-group-text bg-transparent border-end-0">
                                                                            <i className="bi bi-clock"></i>
                                                                        </span>
                                                                        <select
                                                                            className="form-select border-start-0"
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
                                                            </div>
                                                        </div>
                                                        
                                                        {/* Elementi per Pagina */}
                                                        <div className="col-12 col-md-6">
                                                            <div className="card h-100">
                                                                <div className="card-body p-3 p-md-4">
                                                                    <div className="d-flex align-items-start mb-3">
                                                                        <div className="bg-info bg-opacity-10 rounded-circle p-2 me-3 flex-shrink-0 d-none d-sm-flex">
                                                                            <i className="bi bi-list-columns text-info"></i>
                                                                        </div>
                                                                        <div className="flex-grow-1">
                                                                            <label className="form-label fw-semibold mb-1 d-block">Elementi per Pagina</label>
                                                                            <p className="text-muted small mb-0 d-none d-md-block">Numero di elementi nelle tabelle</p>
                                                                            <p className="text-muted small mb-0 d-block d-md-none">Elementi tabelle</p>
                                                                        </div>
                                                                    </div>
                                                                    <div className="input-group mt-3">
                                                                        <span className="input-group-text bg-transparent border-end-0">
                                                                            <i className="bi bi-table"></i>
                                                                        </span>
                                                                        <select
                                                                            className="form-select border-start-0"
                                                                            value={settings.itemsPerPage}
                                                                            onChange={(e) => handleSettingChange('itemsPerPage', parseInt(e.target.value))}
                                                                            disabled={isLoading}
                                                                        >
                                                                            <option value="5">5 elementi (Compatta)</option>
                                                                            <option value="10">10 elementi (Standard)</option>
                                                                            <option value="25">25 elementi (Estesa)</option>
                                                                            <option value="50">50 elementi (Completa)</option>
                                                                        </select>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                
                                                {/* Sezione Account Amministratore */}
                                                <div className="mb-4 mb-md-5">
                                                    <div className="card border-0 shadow-sm">
                                                        <div className="card-header bg-transparent border-0 p-3 p-md-4">
                                                            <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
                                                                <div className="d-flex align-items-center gap-3">
                                                                    <div className="bg-gradient-primary rounded-circle p-2 p-md-3 d-none d-sm-flex">
                                                                        <i className="bi bi-person-badge text-white fs-4 fs-md-5"></i>
                                                                    </div>
                                                                    <div className="text-center text-md-start">
                                                                        <h5 className="mb-1 fw-bold">Account Amministratore</h5>
                                                                        <p className="text-muted mb-0 small d-none d-md-block">Profilo e informazioni di sistema</p>
                                                                        <p className="text-muted mb-0 small d-block d-md-none">Profilo sistema</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        
                                                        <div className="card-body p-3 p-md-4">
                                                            {/* Informazioni Account */}
                                                            <div className="row align-items-center g-4 g-md-5">
                                                                {/* Avatar e Nome */}
                                                                <div className="col-12 col-md-4 col-lg-3 text-center mb-3 mb-md-0">
                                                                    <div 
                                                                        className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3 shadow"
                                                                        style={{ 
                                                                            background: getAvatarColor(auth?.user?.id, auth?.user?.name),
                                                                            width: '80px',
                                                                            height: '80px'
                                                                        }}
                                                                    >
                                                                        <span className="text-white fw-bold fs-3">
                                                                            {auth?.user?.name?.charAt(0)?.toUpperCase() || 'A'}
                                                                        </span>
                                                                    </div>
                                                                    <h5 className="fw-bold mb-1 fs-5">{auth?.user?.name || 'Admin'}</h5>
                                                                    <p className="text-muted small">Amministratore Principale</p>
                                                                </div>
                                                                
                                                                {/* Dettagli Account */}
                                                                <div className="col-12 col-md-8 col-lg-9">
                                                                    <div className="row g-3 g-md-4">
                                                                        {/* Email */}
                                                                        <div className="col-12 col-sm-6 col-md-12 col-lg-6">
                                                                            <div className="d-flex align-items-start p-3 p-md-2 p-lg-3 bg-light bg-opacity-50 rounded h-100">
                                                                                <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-3 flex-shrink-0 d-none d-lg-flex">
                                                                                    <i className="bi bi-envelope-fill text-primary"></i>
                                                                                </div>
                                                                                <div className="flex-grow-1">
                                                                                    <small className="text-muted d-block">Email</small>
                                                                                    <span className="fw-medium text-break">{auth?.user?.email || 'N/A'}</span>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        
                                                                        {/* Ultimo Accesso */}
                                                                        <div className="col-12 col-sm-6 col-md-12 col-lg-6">
                                                                            <div className="d-flex align-items-start p-3 p-md-2 p-lg-3 bg-light bg-opacity-50 rounded h-100">
                                                                                <div className="bg-success bg-opacity-10 rounded-circle p-2 me-3 flex-shrink-0 d-none d-lg-flex">
                                                                                    <i className="bi bi-calendar-check-fill text-success"></i>
                                                                                </div>
                                                                                <div className="flex-grow-1">
                                                                                    <small className="text-muted d-block">Ultimo Accesso</small>
                                                                                    <span className="fw-medium">
                                                                                        {new Date().toLocaleDateString('it-IT')}
                                                                                        <small className="text-muted d-block mt-1">
                                                                                            {new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}
                                                                                        </small>
                                                                                    </span>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        
                                                                        {/* Browser */}
                                                                        <div className="col-12 col-sm-6 col-md-12 col-lg-6">
                                                                            <div className="d-flex align-items-start p-3 p-md-2 p-lg-3 bg-light bg-opacity-50 rounded h-100">
                                                                                <div className="bg-info bg-opacity-10 rounded-circle p-2 me-3 flex-shrink-0 d-none d-lg-flex">
                                                                                    <i className="bi bi-browser-chrome text-info"></i>
                                                                                </div>
                                                                                <div className="flex-grow-1">
                                                                                    <small className="text-muted d-block">Browser</small>
                                                                                    <span className="fw-medium">
                                                                                        {typeof navigator !== 'undefined' ? 
                                                                                            navigator.userAgent.includes('Chrome') ? 'Chrome' :
                                                                                            navigator.userAgent.includes('Firefox') ? 'Firefox' :
                                                                                            navigator.userAgent.includes('Safari') ? 'Safari' : 'Browser'
                                                                                        : 'Sconosciuto'}
                                                                                    </span>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        
                                                                        {/* IP */}
                                                                        <div className="col-12 col-sm-6 col-md-12 col-lg-6">
                                                                            <div className="d-flex align-items-start p-3 p-md-2 p-lg-3 bg-light bg-opacity-50 rounded h-100">
                                                                                <div className="bg-warning bg-opacity-10 rounded-circle p-2 me-3 flex-shrink-0 d-none d-lg-flex">
                                                                                    <i className="bi bi-globe text-warning"></i>
                                                                                </div>
                                                                                <div className="flex-grow-1">
                                                                                    <small className="text-muted d-block">Indirizzo IP</small>
                                                                                    <span className="fw-medium text-muted">192.168.1.1</span>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            
                                                            {/* Statistiche e Info */}
                                                            <div className="row mt-4 pt-4 border-top g-3">
                                                                <div className="col-12 col-md-8">
                                                                    <div className="d-flex flex-wrap gap-2 justify-content-center justify-content-md-start">
                                                                        <span className="badge bg-primary bg-opacity-10 text-primary border border-primary px-3 py-2">
                                                                            <i className="bi bi-people me-1"></i>
                                                                            {stats.totalUsers || 0} Utenti
                                                                        </span>
                                                                        <span className="badge bg-success bg-opacity-10 text-success border border-success px-3 py-2">
                                                                            <i className="bi bi-person-check me-1"></i>
                                                                            {stats.activeUsers || 0} Attivi
                                                                        </span>
                                                                        <span className="badge bg-danger bg-opacity-10 text-danger border border-danger px-3 py-2">
                                                                            <i className="bi bi-shield me-1"></i>
                                                                            {stats.adminUsers || 0} Admin
                                                                        </span>
                                                                    </div>
                                                                </div>
                                                                
                                                                <div className="col-12 col-md-4 text-center text-md-end">
                                                                    <div className="d-flex flex-column flex-sm-row gap-2 justify-content-center justify-content-md-end">
                                                                        <small className="text-muted">
                                                                            <i className="bi bi-info-circle me-1"></i>
                                                                            ID: #{auth?.user?.id || '000'}
                                                                        </small>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                
                                                {/* Sezione Pulsanti */}
                                                <div className="mt-4 mt-md-5">
                                                    <div className="card">
                                                        <div className="card-body p-3 p-md-4">
                                                            <div className="row align-items-center g-3">
                                                                <div className="col-12 col-md-6 mb-3 mb-md-0">
                                                                    <div className="text-center text-md-start">
                                                                        <h6 className="fw-semibold mb-1">Salva le modifiche</h6>
                                                                        <p className="text-muted small mb-0">
                                                                            Le impostazioni verranno applicate immediatamente
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                                
                                                                <div className="col-12 col-md-6">
                                                                    <div className="d-flex flex-column flex-sm-row gap-3 w-100 w-md-auto justify-content-center justify-content-md-end">
                                                                        <button
                                                                            type="button"
                                                                            className="btn btn-outline-secondary px-4 py-2"
                                                                            onClick={() => handleTabChange("dashboard")}
                                                                            disabled={isLoading}
                                                                        >
                                                                            <i className="bi bi-x-lg me-2"></i>
                                                                            Annulla
                                                                        </button>
                                                                        
                                                                        <button
                                                                            type="submit"
                                                                            className="btn btn-primary px-4 px-md-5 py-2"
                                                                            disabled={isLoading}
                                                                        >
                                                                            {isLoading ? (
                                                                                <>
                                                                                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                                                    Salvataggio...
                                                                                </>
                                                                            ) : (
                                                                                <>
                                                                                    <i className="bi bi-save me-2"></i>
                                                                                    Salva Impostazioni
                                                                                </>
                                                                            )}
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </form>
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
// const getIconForTab = (tab) => {
//     const icons = {
//         dashboard: "speedometer2",
//         users: "people",
//         admins: "shield-check",
//         activity: "activity",
//         settings: "gear"
//     };
//     return icons[tab] || "circle";
// };

const getTabName = (tab) => {
    const names = {
        dashboard: "Dashboard",
        users: "Utenti",
        admins: "Amministratori",
        activity: "Attività",
        cookie_stats: "Statistiche Cookie",
        settings: "Impostazioni"
    };
    return names[tab] || tab;
};

export default DashboardAdmin;