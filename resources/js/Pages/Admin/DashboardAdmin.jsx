import React, { useState, useEffect, useMemo, useRef } from "react";
import { router, usePage } from "@inertiajs/react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../css/DashboardAdmin.css";

const initializeDarkMode = () => {
    if (typeof window === 'undefined') return false;
    
    const savedDarkMode = localStorage.getItem('darkMode');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const isDark = savedDarkMode === 'true';
    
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
    const { users = [], admins = [], flash, auth, settings: initialSettings, events: initialEvents = [] } = props;
    
    const [activeTab, setActiveTab] = useState("dashboard");
    const [isOffcanvasOpen, setIsOffcanvasOpen] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(() => initializeDarkMode());
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [isSidebarMobileOpen, setIsSidebarMobileOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [showProfileEdit, setShowProfileEdit] = useState(false);
    const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);
    const [showEventModal, setShowEventModal] = useState(false);
    const [showTrashModal, setShowTrashModal] = useState(false);
    const [editingEvent, setEditingEvent] = useState(null);
    const [events, setEvents] = useState(initialEvents);
    const [deletedEvents, setDeletedEvents] = useState([]);
    const [eventForm, setEventForm] = useState({
        title: '',
        description: '',
        date: '',
        time: '20:00',
        location: '',
        type: 'concerto',
        max_attendees: 100,
        price: 0,
        poster_id: null,
        status: 'bozza',
        is_featured: false,
        image: null,
        create_poster: false 
    });
    const [imageUploading, setImageUploading] = useState(false);
    const [imagePreview, setImagePreview] = useState(null);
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
    const [onlineAdmins, setOnlineAdmins] = useState([]);
    
    // Stati per le richieste villette
    const [villaInquiries, setVillaInquiries] = useState([]);
    const [inquiriesPagination, setInquiriesPagination] = useState({});
    const [inquiriesStats, setInquiriesStats] = useState({});
    const [selectedInquiry, setSelectedInquiry] = useState(null);
    const [showInquiryModal, setShowInquiryModal] = useState(false);
    const [inquiryFilters, setInquiryFilters] = useState({
        search: '',
        status: '',
        villa: '',
        date_from: '',
        date_to: ''
    });
    const [inquiriesLoading, setInquiriesLoading] = useState(false);
    
    const processedUsersRef = useRef(new Set());

    // Effetti per gestione responsive e localStorage
    useEffect(() => {
        const handleResize = () => {
            setWindowWidth(window.innerWidth);
            
            if (window.innerWidth >= 768) {
                setIsSidebarMobileOpen(false);
            }
            
            if (window.innerWidth >= 576) {
                setIsOffcanvasOpen(false);
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('deletedEvents');
            if (saved) {
                try {
                    setDeletedEvents(JSON.parse(saved));
                } catch (e) {
                    console.error('Errore nel caricamento eventi eliminati:', e);
                }
            }
        }
    }, []);

    useEffect(() => {
        // Chiamata iniziale per ottenere lo stato online
        fetchOnlineAdmins();
        
        // Setup per l'online status dell'admin corrente
        setupOnlineStatus();
        
        // Polling ogni 30 secondi per aggiornare lo stato
        const interval = setInterval(fetchOnlineAdmins, 30000);
        
        return () => {
            clearInterval(interval);
            sendExitSignal();
        };
    }, []);

    // Carica le richieste quando si cambia tab
    useEffect(() => {
        if (activeTab === 'inquiries') {
            loadVillaInquiries();
        }
    }, [activeTab, inquiryFilters]);

    const fetchOnlineAdmins = async () => {
        try {            
            const token = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
            
            const response = await fetch('/admin/api/online-status', { 
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                    ...(token && { 'X-CSRF-TOKEN': token })
                },
                credentials: 'same-origin'
            });
            
            const data = await response.json();
            
            if (data.success) {
                setOnlineAdmins(data.onlineAdmins || []);
            }
        } catch (error) {
            console.error('Errore nel fetch online admins:', error);
        }
    };

    const setupOnlineStatus = () => {
        const heartbeatInterval = setInterval(async () => {
            try {
                await sendHeartbeat(false);
            } catch (error) {
                console.error('Errore heartbeat:', error);
            }
        }, 60000);
        
        setTimeout(() => {
            sendHeartbeat(false).catch(console.error);
        }, 1000);
        
        return () => clearInterval(heartbeatInterval);
    };

    const sendExitSignal = async () => {
        try {
            await sendHeartbeat(true);
            console.log('Exit signal sent');
        } catch (error) {
            console.error('Errore invio exit signal:', error);
        }
    };

    const sendHeartbeat = async (exit = false) => {
        try {
            const token = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
            
            const response = await fetch('/admin/api/heartbeat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                    ...(token && { 'X-CSRF-TOKEN': token })
                },
                credentials: 'same-origin',
                body: JSON.stringify({ exit })
            });
            
            return await response.json();
        } catch (error) {
            console.error('Errore heartbeat:', error);
            return null;
        }
    };

    useEffect(() => {
        const handleBeforeUnload = () => {
            navigator.sendBeacon?.('/admin/api/heartbeat?exit=true');
        };

        window.addEventListener('beforeunload', handleBeforeUnload);
        return () => window.removeEventListener('beforeunload', handleBeforeUnload);
    }, []);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('deletedEvents', JSON.stringify(deletedEvents));
        }
    }, [deletedEvents]);

    // FUNZIONI PER RICHIESTE VILLETTE
    const loadVillaInquiries = async (page = 1) => {
        setInquiriesLoading(true);
        try {
            const params = new URLSearchParams({
                page,
                ...inquiryFilters,
                per_page: 15
            });

            const response = await fetch(`/admin/villa-inquiries/api?${params}`, {
                headers: {
                    'Accept': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || ''
                }
            });

            const data = await response.json();
            
            if (data.success) {
                setVillaInquiries(data.data.data);
                setInquiriesPagination({
                    current_page: data.data.current_page,
                    last_page: data.data.last_page,
                    total: data.data.total,
                    per_page: data.data.per_page
                });
                setInquiriesStats(data.stats);
            }
        } catch (error) {
            console.error('Errore nel caricamento delle richieste:', error);
            toast.error('Errore nel caricamento delle richieste');
        } finally {
            setInquiriesLoading(false);
        }
    };

    const handleInquiryFilterChange = (key, value) => {
        setInquiryFilters(prev => ({ ...prev, [key]: value }));
    };

    const handleInquiryStatusChange = async (id, status) => {
        try {
            await router.put(`/admin/villa-inquiries/${id}/status`, { status });
            toast.success('Stato aggiornato');
            loadVillaInquiries(inquiriesPagination.current_page);
            
            const newActivity = {
                id: Date.now(),
                type: 'inquiry_updated',
                title: 'Richiesta aggiornata',
                description: `Stato richiesta #${id} aggiornato a ${status}`,
                user: auth?.user?.name || 'Admin',
                timestamp: new Date().toISOString(),
                date: new Date().toLocaleDateString('it-IT'),
                time: new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }),
                icon: 'bi-envelope',
                isRecent: true
            };
            setActivities(prev => [newActivity, ...prev]);
        } catch (error) {
            toast.error('Errore nell\'aggiornamento');
        }
    };

    const handleInquiryDelete = async (id) => {
        if (window.confirm('Sei sicuro di voler eliminare questa richiesta?')) {
            try {
                await router.delete(`/admin/villa-inquiries/${id}`);
                toast.success('Richiesta eliminata');
                loadVillaInquiries(inquiriesPagination.current_page);
                
                const newActivity = {
                    id: Date.now(),
                    type: 'inquiry_deleted',
                    title: 'Richiesta eliminata',
                    description: `Richiesta #${id} eliminata`,
                    user: auth?.user?.name || 'Admin',
                    timestamp: new Date().toISOString(),
                    date: new Date().toLocaleDateString('it-IT'),
                    time: new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }),
                    icon: 'bi-trash',
                    isRecent: true
                };
                setActivities(prev => [newActivity, ...prev]);
            } catch (error) {
                toast.error('Errore nell\'eliminazione');
            }
        }
    };

    const viewInquiryDetails = async (id) => {
        try {
            const response = await fetch(`/admin/villa-inquiries/${id}`, {
                headers: {
                    'Accept': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest'
                }
            });
            const data = await response.json();
            
            if (data.success) {
                setSelectedInquiry(data.data);
                setShowInquiryModal(true);
                
                if (data.data.status === 'new') {
                    handleInquiryStatusChange(id, 'read');
                }
            }
        } catch (error) {
            toast.error('Errore nel caricamento dei dettagli');
        }
    };

    const exportInquiriesCSV = () => {
        const params = new URLSearchParams(inquiryFilters);
        window.open(`/admin/villa-inquiries/export?${params}`, '_blank');
    };

    const getStatusBadge = (status) => {
        const colors = {
            'new': 'bg-primary',
            'read': 'bg-info',
            'replied': 'bg-success',
            'archived': 'bg-secondary'
        };
        
        const labels = {
            'new': 'Nuova',
            'read': 'Letta',
            'replied': 'Risposta Inviata',
            'archived': 'Archiviata'
        };
        
        return (
            <span className={`badge ${colors[status] || 'bg-secondary'}`}>
                {labels[status] || status}
            </span>
        );
    };

    const getVillaBadge = (villaSlug) => {
        const colors = {
            'malvasia': 'bg-purple',
            'negroamaro': 'bg-dark',
            'primitivo': 'bg-danger',
            'minutolo': 'bg-warning',
            'verdeca': 'bg-success'
        };
        
        const names = {
            'malvasia': 'Malvasia',
            'negroamaro': 'Negroamaro',
            'primitivo': 'Primitivo',
            'minutolo': 'Minutolo',
            'verdeca': 'Verdeca'
        };
        
        return (
            <span className={`badge ${colors[villaSlug] || 'bg-secondary'}`}>
                {names[villaSlug] || villaSlug}
            </span>
        );
    };

    const handleTabChange = (tab) => {
        setActiveTab(tab);
        if (windowWidth < 768) {
            setIsSidebarMobileOpen(false);
            setIsOffcanvasOpen(false);
        }
    };

    const [activities, setActivities] = useState(() => {
        if (typeof window === 'undefined') return [];
        
        const savedActivities = localStorage.getItem('adminActivities');
        if (savedActivities) {
            try {
                const parsed = JSON.parse(savedActivities);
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
        
        return [];
    });

    useEffect(() => {
        const userRegisteredActivities = activities.filter(
            activity => activity.type === 'user_registered'
        );
        
        userRegisteredActivities.forEach(activity => {
            if (activity.user) {
                processedUsersRef.current.add(activity.user);
            }
        });
    }, []);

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

    useEffect(() => {
        const regularUsers = users.filter(user => !user.is_admin);
        
        regularUsers.forEach(user => {
            const userName = user.name;
            const userEmail = user.email;
            const userIdentifier = `${userName}_${userEmail}`;
            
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
                
                setActivities(prev => {
                    const existingActivity = prev.find(a => 
                        a.type === 'user_registered' && a.user === userName
                    );
                    
                    if (!existingActivity) {
                        return [newActivity, ...prev];
                    }
                    return prev;
                });
                
                processedUsersRef.current.add(userIdentifier);
            }
        });
        
        const currentUserIdentifiers = regularUsers.map(user => 
            `${user.name}_${user.email}`
        );
        
        Array.from(processedUsersRef.current).forEach(identifier => {
            if (!currentUserIdentifiers.includes(identifier)) {
                processedUsersRef.current.delete(identifier);
            }
        });
        
    }, [users]);

    // FUNZIONI PER GESTIONE EVENTI
    const handleOpenEventModal = (event = null) => {
        setImageUploading(false);
        setImagePreview(null);
        if (event) {
            const eventDate = event.date ? new Date(event.date).toISOString().split('T')[0] : '';
            
            let eventTime = event.time || '20:00';
            if (eventTime.includes(':')) {
                const parts = eventTime.split(':');
                if (parts.length >= 2) {
                    eventTime = `${parts[0]}:${parts[1]}`;
                }
            }
            
            setEventForm({
                title: event.title || '',
                description: event.description || '',
                date: eventDate,
                time: eventTime,
                location: event.location || '',
                type: event.type || 'concerto',
                max_attendees: event.max_attendees || 100,
                price: event.price || 0,
                poster_id: event.poster_id || null,
                status: event.status || 'bozza',
                is_featured: event.is_featured || false,
                image: null,
                create_poster: false
            });
            setEditingEvent(event);
            
            if (event.image_url || event.poster_url) {
                setImagePreview(event.image_url || event.poster_url);
            }
        } else {
            const now = new Date();
            const tomorrow = new Date(now);
            tomorrow.setDate(tomorrow.getDate() + 1);
            
            setEventForm({
                title: '',
                description: '',
                date: tomorrow.toISOString().split('T')[0],
                time: '20:00',
                location: '',
                type: 'concerto',
                max_attendees: 100,
                price: 0,
                poster_id: null,
                status: 'bozza',
                is_featured: false,
                create_poster: false,
                image: null
            });
            setEditingEvent(null);
        }
        setShowEventModal(true);
    };

    const handleEventChange = (field, value) => {
        setEventForm(prev => ({
            ...prev,
            [field]: field === 'max_attendees' || field === 'price' || field === 'poster_id' 
                ? (value === '' ? null : field === 'poster_id' ? parseInt(value) || null : parseFloat(value))
                : field === 'is_featured' || field === 'create_poster'
                ? Boolean(value)
                : value
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                toast.error("L'immagine non può superare 5MB", {
                    position: "top-right",
                    autoClose: 5000,
                });
                e.target.value = '';
                return;
            }
            
            const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
            if (!validTypes.includes(file.type)) {
                toast.error("Formato immagine non supportato. Usa JPG, PNG, GIF o WebP", {
                    position: "top-right",
                    autoClose: 5000,
                });
                e.target.value = '';
                return;
            }
            
            const imageUrl = URL.createObjectURL(file);
            
            setEventForm(prev => ({
                ...prev,
                image: file,
                image_preview: imageUrl
            }));
            
            setImagePreview(imageUrl);
        }
    };

    const handleRemoveImage = (e) => {
        if (e) e.stopPropagation();
        
        if (eventForm.image_preview && eventForm.image_preview.startsWith('blob:')) {
            URL.revokeObjectURL(eventForm.image_preview);
        }
        
        if (imagePreview && imagePreview.startsWith('blob:')) {
            URL.revokeObjectURL(imagePreview);
        }
        
        setEventForm(prev => ({
            ...prev,
            image: null,
            image_preview: null
        }));
        
        setImagePreview(null);
        
        const fileInput = document.getElementById('eventImageUpload');
        if (fileInput) {
            fileInput.value = '';
        }
    };

    useEffect(() => {
        return () => {
            if (eventForm.image_preview && eventForm.image_preview.startsWith('blob:')) {
                URL.revokeObjectURL(eventForm.image_preview);
            }
            if (imagePreview && imagePreview.startsWith('blob:')) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [eventForm.image_preview, imagePreview]);

    const handleSaveEvent = async (e) => {
        e.preventDefault();
        
        if (!eventForm.title.trim()) {
            toast.error("Il titolo è obbligatorio", {
                position: "top-right",
                autoClose: 3000,
            });
            return;
        }
        
        if (!eventForm.date) {
            toast.error("La data è obbligatoria", {
                position: "top-right",
                autoClose: 3000,
            });
            return;
        }
        
        if (!eventForm.location.trim()) {
            toast.error("La location è obbligatoria", {
                position: "top-right",
                autoClose: 3000,
            });
            return;
        }
        
        if (!eventForm.description.trim()) {
            toast.error("La descrizione è obbligatoria", {
                position: "top-right",
                autoClose: 3000,
            });
            return;
        }

        let formattedTime = eventForm.time || '20:00';
        if (formattedTime.includes(':')) {
            const parts = formattedTime.split(':');
            if (parts.length > 2) {
                formattedTime = `${parts[0]}:${parts[1]}`;
            }
        }
        
        const formData = new FormData();
        
        if (editingEvent) {
            formData.append('_method', 'PUT');
        }
        
        const fields = {
            'title': eventForm.title || '',
            'description': eventForm.description || '',
            'status': eventForm.status || 'draft',
            'date': eventForm.date || '',
            'time': eventForm.time || '20:00',
            'location': eventForm.location || '',
            'type': eventForm.type || 'concerto',
            'max_attendees': eventForm.max_attendees || 100,
            'price': eventForm.price || 0,
            'is_featured': eventForm.is_featured ? '1' : '0',
            'create_poster': eventForm.create_poster ? '1' : '0',
            'poster_id': eventForm.poster_id || ''
        };
        
        Object.entries(fields).forEach(([key, value]) => {
            formData.append(key, value);
        });
        
        if (eventForm.image) {
            formData.append('image', eventForm.image);
        }
        
        const url = editingEvent 
            ? `/admin/events/${editingEvent.id}`
            : '/admin/events';
        
        const method = 'post';
        
        setIsLoading(true);
        
        try {
            await router[method](url, formData, {
                preserveScroll: true,
                preserveState: false,
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
                onSuccess: () => {
                    const newActivity = {
                        id: Date.now(),
                        type: editingEvent ? 'event_updated' : 'event_created',
                        title: editingEvent ? 'Evento aggiornato' : 'Evento creato',
                        description: editingEvent 
                            ? `L'evento "${eventForm.title}" è stato modificato`
                            : `Un nuovo evento "${eventForm.title}" è stato creato`,
                        user: auth?.user?.name || 'Admin',
                        timestamp: new Date().toISOString(),
                        date: new Date().toLocaleDateString('it-IT'),
                        time: new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }),
                        icon: editingEvent ? 'bi-calendar-check' : 'bi-calendar2-plus',
                        isRecent: true
                    };
                    
                    setActivities(prev => [newActivity, ...prev]);
                    
                    setShowEventModal(false);
                    
                    setEventForm({
                        title: '',
                        description: '',
                        date: '',
                        time: '20:00',
                        location: '',
                        type: 'concerto',
                        max_attendees: 100,
                        price: 0,
                        poster_id: null,
                        status: 'draft',
                        is_featured: false,
                        image: null,
                        create_poster: false
                    });
                    
                    setEditingEvent(null);
                    setImagePreview(null);
                    
                    if (eventForm.image_preview && eventForm.image_preview.startsWith('blob:')) {
                        URL.revokeObjectURL(eventForm.image_preview);
                    }
                    
                    setTimeout(() => {
                        router.get(window.location.pathname, {}, {
                            preserveState: true,
                            preserveScroll: true,
                            onSuccess: () => {
                                toast.success(
                                    editingEvent ? "Evento aggiornato con successo!" : "Evento creato con successo!",
                                    { 
                                        position: "top-right", 
                                        autoClose: 3000,
                                    }
                                );
                            }
                        });
                    }, 300);
                },
                onError: (errors) => {
                    if (errors && typeof errors === 'object') {
                        if (errors.errors) {
                            Object.entries(errors.errors).forEach(([field, errorMessages]) => {
                                if (Array.isArray(errorMessages)) {
                                    errorMessages.forEach(error => {
                                        toast.error(`${field}: ${error}`, {
                                            position: "top-right",
                                            autoClose: 5000,
                                        });
                                    });
                                }
                            });
                        } else if (errors.message) {
                            toast.error(errors.message, {
                                position: "top-right",
                                autoClose: 5000,
                            });
                        } else {
                            Object.values(errors).forEach(error => {
                                if (typeof error === 'string') {
                                    toast.error(error, {
                                        position: "top-right",
                                        autoClose: 5000,
                                    });
                                }
                            });
                        }
                    } else if (typeof errors === 'string') {
                        toast.error(errors, {
                            position: "top-right",
                            autoClose: 5000,
                        });
                    } else {
                        toast.error("Si è verificato un errore sconosciuto", {
                            position: "top-right",
                            autoClose: 5000,
                        });
                    }
                },
                onFinish: () => {
                    setIsLoading(false);
                }
            });
            
        } catch (error) {
            toast.error("Errore nella richiesta: " + (error.message || "Sconosciuto"), {
                position: "top-right",
                autoClose: 5000,
            });
            
            setIsLoading(false);
        }
    };

    const handleDeleteEvent = (event) => {
        if (window.confirm(`Sei sicuro di voler spostare l'evento "${event.title}" nel cestino?`)) {
            router.delete(`/admin/events/${event.id}`, {
                onStart: () => setIsLoading(true),
                onFinish: () => setIsLoading(false),
                preserveScroll: true,
                onSuccess: () => {
                    setDeletedEvents(prev => [...prev, {
                        ...event,
                        deleted_at: new Date().toISOString()
                    }]);
                    
                    setEvents(prev => prev.filter(e => e.id !== event.id));
                    
                    toast.success("Evento spostato nel cestino", {
                        position: "top-right",
                        autoClose: 3000,
                    });
                    
                    const newActivity = {
                        id: Date.now(),
                        type: 'event_deleted',
                        title: 'Evento eliminato',
                        description: `L'evento "${event.title}" è stato spostato nel cestino`,
                        user: auth?.user?.name || 'Admin',
                        timestamp: new Date().toISOString(),
                        date: new Date().toLocaleDateString('it-IT'),
                        time: new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }),
                        icon: 'bi-trash',
                        isRecent: true
                    };
                    
                    setActivities(prev => [newActivity, ...prev]);
                },
                onError: (error) => {
                    toast.error("Errore durante l'eliminazione dell'evento", {
                        position: "top-right",
                        autoClose: 5000,
                    });
                }
            });
        }
    };

    const handleRestoreEvent = (eventId) => {
        router.put(`/admin/events/${eventId}/restore`, {}, {
            onStart: () => setIsLoading(true),
            onFinish: () => setIsLoading(false),
            preserveScroll: true,
            onSuccess: () => {
                const restoredEvent = deletedEvents.find(e => e.id === eventId);
                setDeletedEvents(prev => prev.filter(e => e.id !== eventId));
                
                if (restoredEvent) {
                    setEvents(prev => [...prev, restoredEvent]);
                    
                    router.reload({ 
                        only: ['events'],
                        preserveScroll: true 
                    });
                }
                
                setShowTrashModal(false);
                toast.success("Evento recuperato dal cestino", {
                    position: "top-right",
                    autoClose: 3000,
                });
            }
        });
    };

    const handlePermanentDelete = (eventId) => {
        if (window.confirm("Sei sicuro di voler eliminare definitivamente questo evento? Questa azione è irreversibile!")) {
            router.delete(`/admin/events/${eventId}/force`, {
                onStart: () => setIsLoading(true),
                onFinish: () => setIsLoading(false),
                preserveScroll: true,
                onSuccess: () => {
                    setDeletedEvents(prev => prev.filter(e => e.id !== eventId));
                    toast.success("Evento eliminato definitivamente", {
                        position: "top-right",
                        autoClose: 3000,
                    });
                }
            });
        }
    };

    const handleEmptyTrash = () => {
        if (window.confirm("Sei sicuro di voler svuotare tutto il cestino? Questa azione è irreversibile!")) {
            router.post('/admin/events/empty-trash', {}, {
                onStart: () => setIsLoading(true),
                onFinish: () => setIsLoading(false),
                preserveScroll: true,
                onSuccess: () => {
                    setDeletedEvents([]);
                    toast.success("Cestino svuotato completamente", {
                        position: "top-right",
                        autoClose: 3000,
                    });
                }
            });
        }
    };
    
    // Altre funzioni di utility
    const regularUsers = users.filter(user => !user.is_admin);
    const adminUsers = users.filter(user => user.is_admin);
    
    const sortedRegularUsers = [...regularUsers].sort((a, b) => {
        return new Date(b.created_at) - new Date(a.created_at);
    });
    
    const recentRegularUsers = sortedRegularUsers.slice(0, 5);
    const recentActivities = activities.filter(activity => activity.isRecent && !activity.deleted);
    const pastActivities = activities.filter(activity => !activity.isRecent && !activity.deleted);
    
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
    
    const toggleDarkMode = () => {
        const newMode = !isDarkMode;
        setIsDarkMode(newMode);
        document.body.classList.toggle('dark-mode', newMode);
        document.documentElement.setAttribute('data-theme', newMode ? 'dark' : 'light');
        localStorage.setItem('darkMode', newMode.toString());
    };
    
    const toggleSidebarMobile = () => {
        setIsSidebarMobileOpen(!isSidebarMobileOpen);
    };
    
    const toggleSidebarCollapse = () => {
        setSidebarCollapsed(!sidebarCollapsed);
        if (isSidebarMobileOpen) {
            setIsSidebarMobileOpen(false);
        }
    };
    
    const filteredUsers = sortedRegularUsers.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    const handleDeleteUser = (userId) => {
        if (window.confirm("Sei sicuro di voler eliminare questo utente?")) {
            const userToDelete = regularUsers.find(user => user.id === userId);
            
            router.delete(`/admin/users/${userId}`, {
                onStart: () => setIsLoading(true),
                onFinish: () => setIsLoading(false),
                preserveScroll: true,
                onSuccess: () => {
                    const userToDeleteObj = regularUsers.find(u => u.id === userId);
                    if (userToDeleteObj) {
                        const userIdentifier = `${userToDeleteObj.name}_${userToDeleteObj.email}`;
                        processedUsersRef.current.delete(userIdentifier);
                    }
                    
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
    
    const handleSettingChange = (key, value) => {
        setSettings(prev => ({
            ...prev,
            [key]: value
        }));
    };
    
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
    
    const handleProfileChange = (key, value) => {
        setProfileForm(prev => ({
            ...prev,
            [key]: value
        }));
    };
    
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
            if (document.body.classList.contains('dark-mode')) {
                document.body.classList.remove('dark-mode');
                document.documentElement.setAttribute('data-theme', 'light');
            }
        };
    }, []);
    
    const stats = {
        totalUsers: users.length,
        adminUsers: admins.length,
        activeUsers: users.length,
        onlineAdmins: onlineAdmins.length, 
        activeAdmins: admins.filter(admin => admin.is_active).length,
        inactiveAdmins: admins.filter(admin => !admin.is_active).length
    };
    
    const showHamburger = windowWidth < 768;
    const showSidebarToggle = windowWidth >= 768;
    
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
    
    const avatarColors = useMemo(() => {
        const colors = {};
        [...regularUsers, ...adminUsers].forEach(user => {
            colors[user.id] = getAvatarColor(user.id, user.name);
        });
        return colors;
    }, [regularUsers, adminUsers]);
    
    const handleLogout = (e) => {
        e?.preventDefault();
        
        if (isLoading) return;
        
        toast.info("Disconnessione in corso...", {
            position: "top-right",
            autoClose: 2000,
        });
        
        document.body.classList.remove('dark-mode');
        document.documentElement.setAttribute('data-theme', 'light');
        
        router.post('/admin/logout', {}, {
            onStart: () => setIsLoading(true),
            onFinish: () => {
                setIsLoading(false);
                toast.success("✅ Logout completato. Stato: Disconnesso", {
                    position: "top-right",
                    autoClose: 3000,
                });
                window.location.href = '/admin/login-admin';
            },
            replace: true,
            onError: () => {
                toast.error("❌ Errore durante il logout", {
                    position: "top-right",
                    autoClose: 3000,
                });
            }
        });
    };

    const formatEventDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('it-IT', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };

    const formatEventTime = (timeString) => {
        if (!timeString) return '--:--';
        
        if (timeString.match(/^\d{2}:\d{2}$/)) {
            return timeString;
        }
        
        if (timeString.match(/^\d{2}:\d{2}:\d{2}$/)) {
            return timeString.substring(0, 5);
        }
        
        return '20:00';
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

            {/* Modal Dettaglio Richiesta */}
            {showInquiryModal && selectedInquiry && (
                <div className="modal-overlay show" onClick={(e) => e.target === e.currentTarget && setShowInquiryModal(false)}>
                    <div className="modal-wrapper">
                        <div className="modal-dialog modal-lg modal-dialog-centered">
                            <div className="modal-content border-0 shadow-lg rounded-4">
                                <div className="modal-header position-sticky top-0 bg-white z-3 border-bottom rounded-top-4 px-4 py-3">
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="icon-container bg-primary bg-opacity-10 p-3 rounded-3">
                                            <i className="bi bi-envelope text-primary fs-4"></i>
                                        </div>
                                        <div>
                                            <h2 className="modal-title fs-5 fw-bold mb-0">
                                                Richiesta #{selectedInquiry.id}
                                            </h2>
                                            <p className="modal-subtitle text-muted mb-0 small">
                                                {selectedInquiry.villa_name} • {selectedInquiry.created_at ? new Date(selectedInquiry.created_at).toLocaleDateString('it-IT') : ''}
                                            </p>
                                        </div>
                                    </div>
                                    <button 
                                        type="button" 
                                        className="btn-close"
                                        onClick={() => setShowInquiryModal(false)}
                                        disabled={isLoading}
                                        aria-label="Chiudi"
                                    ></button>
                                </div>

                                <div className="modal-body px-4 py-4">
                                    <div className="row g-4">
                                        <div className="col-12 col-md-6">
                                            <div className="card h-100">
                                                <div className="card-body">
                                                    <h6 className="fw-bold mb-3">Informazioni Richiedente</h6>
                                                    <div className="mb-3">
                                                        <small className="text-muted d-block">Nome Completo</small>
                                                        <p className="fw-medium mb-0">{selectedInquiry.name} {selectedInquiry.surname}</p>
                                                    </div>
                                                    <div className="mb-3">
                                                        <small className="text-muted d-block">Email</small>
                                                        <p className="fw-medium mb-0">{selectedInquiry.email}</p>
                                                    </div>
                                                    <div className="mb-3">
                                                        <small className="text-muted d-block">Telefono</small>
                                                        <p className="fw-medium mb-0">{selectedInquiry.phone || 'Non fornito'}</p>
                                                    </div>
                                                    <div>
                                                        <small className="text-muted d-block">Lingua</small>
                                                        <span className="badge bg-light text-dark">
                                                            {selectedInquiry.language?.toUpperCase() || 'IT'}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="col-12 col-md-6">
                                            <div className="card h-100">
                                                <div className="card-body">
                                                    <h6 className="fw-bold mb-3">Dettagli Prenotazione</h6>
                                                    <div className="mb-3">
                                                        <small className="text-muted d-block">Villetta</small>
                                                        {getVillaBadge(selectedInquiry.villa_slug)}
                                                    </div>
                                                    {selectedInquiry.checkin_date && (
                                                        <div className="mb-3">
                                                            <small className="text-muted d-block">Check-in</small>
                                                            <p className="fw-medium mb-0">
                                                                {new Date(selectedInquiry.checkin_date).toLocaleDateString('it-IT')}
                                                            </p>
                                                        </div>
                                                    )}
                                                    {selectedInquiry.checkout_date && (
                                                        <div className="mb-3">
                                                            <small className="text-muted d-block">Check-out</small>
                                                            <p className="fw-medium mb-0">
                                                                {new Date(selectedInquiry.checkout_date).toLocaleDateString('it-IT')}
                                                            </p>
                                                        </div>
                                                    )}
                                                    <div>
                                                        <small className="text-muted d-block">Stato</small>
                                                        <div className="d-flex align-items-center gap-2">
                                                            {getStatusBadge(selectedInquiry.status)}
                                                            <div className="dropdown">
                                                                <button className="btn btn-sm btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown">
                                                                    Cambia
                                                                </button>
                                                                <ul className="dropdown-menu">
                                                                    <li>
                                                                        <button className="dropdown-item" onClick={() => handleInquiryStatusChange(selectedInquiry.id, 'new')}>
                                                                            Nuova
                                                                        </button>
                                                                    </li>
                                                                    <li>
                                                                        <button className="dropdown-item" onClick={() => handleInquiryStatusChange(selectedInquiry.id, 'read')}>
                                                                            Letta
                                                                        </button>
                                                                    </li>
                                                                    <li>
                                                                        <button className="dropdown-item" onClick={() => handleInquiryStatusChange(selectedInquiry.id, 'replied')}>
                                                                            Risposta Inviata
                                                                        </button>
                                                                    </li>
                                                                    <li>
                                                                        <button className="dropdown-item" onClick={() => handleInquiryStatusChange(selectedInquiry.id, 'archived')}>
                                                                            Archiviata
                                                                        </button>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="col-12">
                                            <div className="card">
                                                <div className="card-body">
                                                    <h6 className="fw-bold mb-3">Messaggio</h6>
                                                    <div className="bg-light p-3 rounded">
                                                        <p className="mb-0" style={{ whiteSpace: 'pre-wrap' }}>
                                                            {selectedInquiry.message}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="col-12">
                                            <div className="card">
                                                <div className="card-body">
                                                    <h6 className="fw-bold mb-3">Informazioni Tecniche</h6>
                                                    <div className="row g-3">
                                                        <div className="col-6 col-md-3">
                                                            <small className="text-muted d-block">ID</small>
                                                            <p className="fw-medium mb-0">#{selectedInquiry.id}</p>
                                                        </div>
                                                        <div className="col-6 col-md-3">
                                                            <small className="text-muted d-block">Data Invio</small>
                                                            <p className="fw-medium mb-0">
                                                                {selectedInquiry.created_at ? new Date(selectedInquiry.created_at).toLocaleDateString('it-IT') : ''}
                                                            </p>
                                                        </div>
                                                        <div className="col-6 col-md-3">
                                                            <small className="text-muted d-block">Privacy Accettata</small>
                                                            <p className="fw-medium mb-0">
                                                                {selectedInquiry.privacy_accepted ? '✅ Si' : '❌ No'}
                                                            </p>
                                                        </div>
                                                        <div className="col-6 col-md-3">
                                                            <small className="text-muted d-block">IP</small>
                                                            <p className="fw-medium mb-0">{selectedInquiry.source_ip || 'N/A'}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="modal-footer position-sticky bottom-0 bg-white z-3 border-top rounded-bottom-4 px-4 py-3">
                                    <div className="d-flex justify-content-between w-100">
                                        <button
                                            type="button"
                                            className="btn btn-outline-danger"
                                            onClick={() => handleInquiryDelete(selectedInquiry.id)}
                                            disabled={isLoading}
                                        >
                                            <i className="bi bi-trash me-2"></i>
                                            Elimina Richiesta
                                        </button>
                                        <div className="d-flex gap-2">
                                            <a
                                                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(selectedInquiry.email)}&su=${encodeURIComponent(`Risposta alla tua richiesta per la Villetta ${selectedInquiry.villa_name}`)}&body=${encodeURIComponent(`Ciao ${selectedInquiry.name} ${selectedInquiry.surname},\n\nGrazie per la tua richiesta di informazioni per la Villetta ${selectedInquiry.villa_name}.\n\n[Scrivi qui la tua risposta]\n\nCordiali saluti,\nIl team di ${settings.siteName}`)}`}
                                                className="btn btn-primary"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                title="Apri in Gmail"
                                            >
                                                <i className="bi bi-reply me-2"></i>
                                                Rispondi via Email
                                            </a>
                                            <button
                                                type="button"
                                                className="btn btn-secondary"
                                                onClick={() => setShowInquiryModal(false)}
                                                disabled={isLoading}
                                            >
                                                Chiudi
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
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
                    >
                        <i className={`bi bi-${isDarkMode ? "sun" : "moon"}`}></i>
                    </button>
                    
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

            {/* Sidebar */}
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
                        className={`nav-item ${activeTab === "events" ? "active" : ""}`}
                        onClick={() => handleTabChange("events")}
                        disabled={isLoading}
                    >
                        <i className="bi bi-calendar-event"></i>
                        {(!sidebarCollapsed || isSidebarMobileOpen) && <span>Eventi</span>}
                        {(!sidebarCollapsed || isSidebarMobileOpen) && events.length > 0 && (
                            <span className="badge badge-primary">{events.length}</span>
                        )}
                    </button>

                    <button
                        className={`nav-item ${activeTab === "inquiries" ? "active" : ""}`}
                        onClick={() => handleTabChange("inquiries")}
                        disabled={isLoading}
                    >
                        <i className="bi bi-envelope"></i>
                        {(!sidebarCollapsed || isSidebarMobileOpen) && <span>Richieste</span>}
                        {(!sidebarCollapsed || isSidebarMobileOpen) && inquiriesStats?.new > 0 && (
                            <span className="badge badge-danger">{inquiriesStats.new}</span>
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
                            {/* Stats Cards - 3 per riga */}
                            <div className="row g-3 mb-4">
                                {[
                                    { 
                                        label: 'Utenti Totali', 
                                        value: users.length, 
                                        icon: 'bi-people-fill', 
                                        bg: 'bg-primary',
                                        description: 'Utenti registrati',
                                        colClass: 'col-12 col-md-6 col-lg-4'
                                    },
                                    { 
                                        label: 'Amministratori', 
                                        value: admins.length, 
                                        icon: 'bi-shield-check', 
                                        bg: 'bg-warning',
                                        description: 'Admin registrati',
                                        colClass: 'col-12 col-md-6 col-lg-4'
                                    },
                                    { 
                                        label: 'Admin Online', 
                                        value: onlineAdmins.length,
                                        icon: 'bi-wifi', 
                                        bg: 'bg-success',
                                        description: 'Navigando attivamente',
                                        colClass: 'col-12 col-md-6 col-lg-4'
                                    },
                                    { 
                                        label: 'Admin Offline', 
                                        value: admins.filter(a => {
                                            if (!a.is_active) return false;
                                            const isLoggedIn = a.last_login_at && (!a.last_logout_at || new Date(a.last_login_at) > new Date(a.last_logout_at));
                                            return isLoggedIn && !onlineAdmins.includes(a.id);
                                        }).length,
                                        icon: 'bi-wifi-off', 
                                        bg: 'bg-secondary',
                                        description: 'Sessione attiva',
                                        colClass: 'col-12 col-md-6 col-lg-4'
                                    },
                                    { 
                                        label: 'Admin Disconnessi', 
                                        value: admins.filter(a => {
                                            if (!a.is_active) return true;
                                            if (!a.last_login_at) return true;
                                            if (a.last_logout_at && new Date(a.last_logout_at) >= new Date(a.last_login_at)) {
                                                return true;
                                            }
                                            return false;
                                        }).length,
                                        icon: 'bi-power', 
                                        bg: 'bg-danger',
                                        description: 'Fatto logout',
                                        colClass: 'col-12 col-md-6 col-lg-4'
                                    },
                                    { 
                                        label: 'Admin Attivi', 
                                        value: admins.filter(admin => admin.is_active).length,
                                        icon: 'bi-person-check', 
                                        bg: 'bg-info',
                                        description: 'Account abilitati',
                                        colClass: 'col-12 col-md-6 col-lg-4'
                                    },
                                ].map((stat, idx) => (
                                    <div key={idx} className={stat.colClass}>
                                        <div className="card shadow-sm border-0 h-100">
                                            <div className="card-body p-3 p-md-4 text-center">
                                                <div className={`${stat.bg} rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3`} 
                                                    style={{ width: '60px', height: '60px' }}>
                                                    <i className={`bi ${stat.icon} fs-3 text-white`}></i>
                                                </div>
                                                <h3 className="fw-bold mb-1">{stat.value}</h3>
                                                <h6 className="fw-semibold mb-1">{stat.label}</h6>
                                                <small className="text-muted">{stat.description}</small>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Tabella + Grafico */}
                            <div className="row g-3">
                                {/* Ultimi Utenti Registrati */}
                                <div className="col-12 col-lg-7">
                                    <div className="card shadow-sm h-100">
                                        <div className="card-header d-flex justify-content-between align-items-center">
                                            <h5 className="mb-0">Ultimi Utenti Registrati</h5>
                                            {users.length > 0 && (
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
                                            {users.length === 0 ? (
                                                <div className="text-center py-4">
                                                    <i className="bi bi-people display-4 text-muted mb-3"></i>
                                                    <p className="text-muted mb-0">Nessun utente registrato</p>
                                                </div>
                                            ) : (
                                                <div className="table-responsive">
                                                    <table className="table table-hover mb-0">
                                                        <thead>
                                                            <tr>
                                                                <th width="60">#</th>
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
                                            <h5 className="mb-0">Statistiche Sistema</h5>
                                        </div>
                                        <div className="card-body d-flex flex-column justify-content-center">
                                            <div className="chart-labels">
                                                <div className="d-flex align-items-center mb-2">
                                                    <span className="color-dot bg-primary rounded-circle me-2" style={{ width: '12px', height: '12px', display: 'inline-block' }}></span>
                                                    <div>
                                                        <div className="fw-medium">Utenti Normali</div>
                                                        <div className="text-muted">{users.length} utenti</div>
                                                    </div>
                                                </div>
                                                <div className="d-flex align-items-center mb-2">
                                                    <span className="color-dot bg-success rounded-circle me-2" style={{ width: '12px', height: '12px', display: 'inline-block' }}></span>
                                                    <div>
                                                        <div className="fw-medium">Admin Online</div>
                                                        <div className="text-muted">{onlineAdmins.length} attualmente connessi</div>
                                                    </div>
                                                </div>
                                                <div className="d-flex align-items-center mb-2">
                                                    <span className="color-dot bg-secondary rounded-circle me-2" style={{ width: '12px', height: '12px', display: 'inline-block' }}></span>
                                                    <div>
                                                        <div className="fw-medium">Admin Offline</div>
                                                        <div className="text-muted">{admins.filter(a => {
                                                            if (!a.is_active) return false;
                                                            const isLoggedIn = a.last_login_at && (!a.last_logout_at || new Date(a.last_login_at) > new Date(a.last_logout_at));
                                                            return isLoggedIn && !onlineAdmins.includes(a.id);
                                                        }).length} sessione attiva</div>
                                                    </div>
                                                </div>
                                                <div className="d-flex align-items-center mb-2">
                                                    <span className="color-dot bg-danger rounded-circle me-2" style={{ width: '12px', height: '12px', display: 'inline-block' }}></span>
                                                    <div>
                                                        <div className="fw-medium">Admin Disconnessi</div>
                                                        <div className="text-muted">{admins.filter(a => {
                                                            if (!a.is_active) return true;
                                                            if (!a.last_login_at) return true;
                                                            if (a.last_logout_at && new Date(a.last_logout_at) >= new Date(a.last_login_at)) {
                                                                return true;
                                                            }
                                                            return false;
                                                        }).length} fatti logout</div>
                                                    </div>
                                                </div>
                                                <div className="d-flex align-items-center">
                                                    <span className="color-dot bg-info rounded-circle me-2" style={{ width: '12px', height: '12px', display: 'inline-block' }}></span>
                                                    <div>
                                                        <div className="fw-medium">Admin Attivi</div>
                                                        <div className="text-muted">{admins.filter(admin => admin.is_active).length} account abilitati</div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="mt-4 pt-3 border-top">
                                                <div className="d-flex justify-content-between mb-2">
                                                    <small className="text-muted">Distribuzione totale:</small>
                                                    <small className="text-muted">{users.length + admins.length} account</small>
                                                </div>
                                                <div className="progress" style={{ height: '12px', borderRadius: '6px' }}>
                                                    <div 
                                                        className="progress-bar bg-primary" 
                                                        style={{ width: `${users.length > 0 ? (users.length / (users.length + admins.length)) * 100 : 0}%` }}
                                                        title={`Utenti: ${users.length}`}
                                                    ></div>
                                                    <div 
                                                        className="progress-bar bg-success" 
                                                        style={{ width: `${admins.filter(admin => admin.is_active).length > 0 ? (admins.filter(admin => admin.is_active).length / (users.length + admins.length)) * 100 : 0}%` }}
                                                        title={`Admin Attivi: ${admins.filter(admin => admin.is_active).length}`}
                                                    ></div>
                                                    <div 
                                                        className="progress-bar bg-danger" 
                                                        style={{ width: `${admins.filter(admin => !admin.is_active).length > 0 ? (admins.filter(admin => !admin.is_active).length / (users.length + admins.length)) * 100 : 0}%` }}
                                                        title={`Admin Inattivi: ${admins.filter(admin => !admin.is_active).length}`}
                                                    ></div>
                                                </div>
                                                <div className="d-flex flex-wrap justify-content-between mt-2 gap-2">
                                                    <small className="text-muted">
                                                        <span className="color-dot bg-primary d-inline-block me-1 rounded-circle" style={{ width: '10px', height: '10px' }}></span>
                                                        Utenti ({users.length})
                                                    </small>
                                                    <small className="text-muted">
                                                        <span className="color-dot bg-success d-inline-block me-1 rounded-circle" style={{ width: '10px', height: '10px' }}></span>
                                                        Admin Attivi ({admins.filter(admin => admin.is_active).length})
                                                    </small>
                                                    <small className="text-muted">
                                                        <span className="color-dot bg-danger d-inline-block me-1 rounded-circle" style={{ width: '10px', height: '10px' }}></span>
                                                        Admin Disconnessi ({admins.filter(a => {
                                                            if (!a.is_active) return true;
                                                            if (!a.last_login_at) return true;
                                                            if (a.last_logout_at && new Date(a.last_logout_at) >= new Date(a.last_login_at)) {
                                                                return true;
                                                            }
                                                            return false;
                                                        }).length})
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
                            <div className="card-header py-3">
                                <div className="container-fluid">
                                    <div className="row align-items-center">
                                        <div className="col-12 col-md-6">
                                            <h5 className="fw-bold mb-0">
                                                Gestione Utenti ({sortedRegularUsers.length})
                                            </h5>
                                        </div>
                                        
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
                        <div className="card border-0 shadow-sm">
                            <div className="card-header">
                                <h5 className="mb-0">Amministratori ({admins.length})</h5>
                                <small className="text-muted">
                                    <i className="bi bi-info-circle me-1"></i>
                                    Stati aggiornati in tempo reale
                                </small>
                            </div>
                            <div className="card-body p-0">
                                {admins.length === 0 ? (
                                    <div className="text-center py-5">
                                        <i className="bi bi-shield-slash display-4 text-muted mb-3"></i>
                                        <p className="text-muted mb-0">Nessun amministratore registrato</p>
                                        <small className="text-muted">Il sistema richiede almeno un amministratore</small>
                                    </div>
                                ) : (
                                    <div className="table-responsive">
                                        <table className="table table-hover mb-0">
                                            <thead className="table-light">
                                                <tr>
                                                    <th width="60">#</th>
                                                    <th>Nome</th>
                                                    <th>Email</th>
                                                    <th width="200">Stato Account</th>
                                                    <th width="150">Registrato il</th>
                                                    <th width="120">Ultimo Accesso</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {admins.map((admin, index) => {
                                                    const isOnline = onlineAdmins.includes(admin.id);
                                                    const isCurrentUser = admin.id === auth?.user?.id;
                                                    const isActive = admin.is_active;
                                                    const isLoggedIn = admin.last_login_at && (!admin.last_logout_at || new Date(admin.last_login_at) > new Date(admin.last_logout_at));
                                                    
                                                    return (
                                                        <tr key={admin.id} className={isCurrentUser ? 'table-active' : ''}>
                                                            <td className="text-muted">{index + 1}</td>
                                                            <td>
                                                                <div className="d-flex align-items-center">
                                                                    <div 
                                                                        className="avatar-sm me-2 rounded-circle d-flex align-items-center justify-content-center text-white fw-bold position-relative"
                                                                        style={{ 
                                                                            background: isCurrentUser ? '#0d6efd' : getAvatarColor(admin.id, admin.name),
                                                                            width: '36px',
                                                                            height: '36px',
                                                                            opacity: isActive ? 1 : 0.6
                                                                        }}
                                                                    >
                                                                        {admin.name.charAt(0).toUpperCase()}
                                                                        {isOnline && isActive && isLoggedIn && (
                                                                            <span className="position-absolute bottom-0 end-0 translate-middle badge border border-white bg-success p-0" 
                                                                                style={{ width: '10px', height: '10px' }}>
                                                                                <span className="visually-hidden">Online</span>
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                    <div>
                                                                        <div className="fw-medium">{admin.name}</div>
                                                                        {isCurrentUser && (
                                                                            <small className="text-primary fw-bold">(Tu)</small>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="text-truncate" style={{ maxWidth: '200px' }} title={admin.email}>
                                                                {admin.email}
                                                            </td>
                                                            <td>
                                                                <div className="d-flex flex-column">
                                                                    <span className={`badge ${isActive ? 'bg-success' : 'bg-secondary'}`}>
                                                                        {isActive ? (
                                                                            <>
                                                                                <i className="bi bi-check-circle me-1"></i>
                                                                                Account Attivo
                                                                            </>
                                                                        ) : (
                                                                            <>
                                                                                <i className="bi bi-x-circle me-1"></i>
                                                                                Account Disattivato
                                                                            </>
                                                                        )}
                                                                    </span>
                                                                    
                                                                    {isActive && (
                                                                        <div className="mt-1">
                                                                            {isLoggedIn ? (
                                                                                <span className={`badge ${isOnline ? 'bg-success' : 'bg-secondary'}`}>
                                                                                    {isOnline ? (
                                                                                        <>
                                                                                            <i className="bi bi-wifi me-1"></i>
                                                                                            Online
                                                                                        </>
                                                                                    ) : (
                                                                                        <>
                                                                                            <i className="bi bi-power me-1"></i>
                                                                                            Offline
                                                                                        </>
                                                                                    )}
                                                                                </span>
                                                                            ) : (
                                                                                <span className="badge bg-danger">
                                                                                    <i className="bi bi-box-arrow-right me-1"></i>
                                                                                    Logout
                                                                                </span>
                                                                            )}
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            </td>
                                                            <td>
                                                                {admin.created_at ? (
                                                                    <>
                                                                        <div className="small">{new Date(admin.created_at).toLocaleDateString('it-IT')}</div>
                                                                        <small className="text-muted">
                                                                            {new Date(admin.created_at).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}
                                                                        </small>
                                                                    </>
                                                                ) : (
                                                                    <span className="text-muted">Data non disponibile</span>
                                                                )}
                                                            </td>
                                                            <td>
                                                                {isActive ? (
                                                                    admin.last_login_at ? (
                                                                        <>
                                                                            <div className="small">{new Date(admin.last_login_at).toLocaleDateString('it-IT')}</div>
                                                                            <small className="text-muted">
                                                                                {new Date(admin.last_login_at).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}
                                                                            </small>
                                                                        </>
                                                                    ) : (
                                                                        <span className="text-muted">Mai</span>
                                                                    )
                                                                ) : (
                                                                    <span className="text-muted">-</span>
                                                                )}
                                                            </td>
                                                        </tr>
                                                    );
                                                })}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Activity Tab */}
                    {activeTab === "activity" && (
                        <>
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

                    {/* Events Tab */}
                    {activeTab === "events" && (
                        <>
                            <div className="card border-0 shadow-sm">
                                <div className="card-header py-3 bg-white border-0">
                                    <div className="container-fluid">
                                        <div className="row align-items-center">
                                            <div className="col-12 col-md-6">
                                                <h5 className="fw-bold mb-0 text-dark">
                                                    <i className="bi bi-calendar-event me-2"></i>
                                                    Gestione Eventi 
                                                    <span className="badge bg-primary ms-2">{events.length}</span>
                                                </h5>
                                                {events.length > 0 && (
                                                    <div className="mt-2">
                                                        <span className="badge bg-success me-2">
                                                            <i className="bi bi-check-circle"></i> {events.filter(e => e.status === 'pubblicato').length} pubblicati
                                                        </span>
                                                        <span className="badge bg-warning text-dark">
                                                            <i className="bi bi-pencil"></i> {events.filter(e => e.status === 'bozza').length} bozze
                                                        </span>
                                                        {events.filter(e => e.is_featured).length > 0 && (
                                                            <span className="badge bg-danger ms-2">
                                                                <i className="bi bi-star"></i> {events.filter(e => e.is_featured).length} in evidenza
                                                            </span>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                            
                                            <div className="col-12 col-md-6 d-flex justify-content-md-end gap-2 mt-3 mt-md-0">
                                                <button 
                                                    className="btn btn-outline-secondary btn-hover"
                                                    onClick={() => setShowTrashModal(true)}
                                                    disabled={isLoading || deletedEvents.length === 0}
                                                    title="Cestino"
                                                >
                                                    <i className="bi bi-trash"></i>
                                                    <span className="ms-1 d-none d-xl-inline">Cestino</span>
                                                    {deletedEvents.length > 0 && (
                                                        <span className="badge bg-danger ms-1">{deletedEvents.length}</span>
                                                    )}
                                                </button>
                                                <button 
                                                    className="btn btn-primary btn-hover"
                                                    onClick={() => handleOpenEventModal()}
                                                    disabled={isLoading}
                                                >
                                                    <i className="bi bi-plus-circle me-1"></i>
                                                    <span className="d-none d-xl-inline">Nuovo Evento</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="card-body p-0">
                                    {events.length === 0 ? (
                                        <div className="text-center py-5 px-3">
                                            <div className="empty-state">
                                                <div className="empty-state-icon">
                                                    <i className="bi bi-calendar-x"></i>
                                                </div>
                                                <h3 className="empty-state-title">Nessun evento creato</h3>
                                                <p className="empty-state-text text-muted">
                                                    Inizia creando il tuo primo evento per il calendario
                                                </p>
                                                <button 
                                                    className="btn btn-primary btn-lg mt-3"
                                                    onClick={() => handleOpenEventModal()}
                                                    disabled={isLoading}
                                                >
                                                    <i className="bi bi-plus-circle me-2"></i>
                                                    Crea il tuo primo evento
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="table-responsive">
                                                <table className="table table-hover align-middle mb-0">
                                                    <thead className="table-light">
                                                        <tr>
                                                            <th width="50" className="ps-3">#</th>
                                                            <th>Titolo</th>
                                                            <th>Data/Ora</th>
                                                            <th>Location</th>
                                                            <th width="100">Stato</th>
                                                            <th width="120" className="pe-3">Azioni</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {events.map((event, index) => (
                                                            <tr key={event.id} className={event.is_featured ? 'featured-row' : ''}>
                                                                <td className="text-muted ps-3">{index + 1}</td>
                                                                <td>
                                                                    <div className="d-flex align-items-center">
                                                                        {(() => {
                                                                            const getImageUrl = (event) => {
                                                                                if (event.image_url) {
                                                                                    return event.image_url;
                                                                                }
                                                                                if (event.poster_url) {
                                                                                    return event.poster_url;
                                                                                }
                                                                                return null;
                                                                            };
                                                                            
                                                                            const imageUrl = getImageUrl(event);
                                                                            
                                                                            if (imageUrl) {
                                                                                return (
                                                                                    <div className="event-image-container me-3">
                                                                                        <img 
                                                                                            src={imageUrl}
                                                                                            alt={event.title}
                                                                                            className="event-image"
                                                                                            onError={(e) => {
                                                                                                e.target.onerror = null;
                                                                                                e.target.style.display = 'none';
                                                                                                e.target.parentElement.innerHTML = `
                                                                                                    <div class="event-image-placeholder">
                                                                                                        <i class="bi bi-calendar-event"></i>
                                                                                                    </div>
                                                                                                `;
                                                                                            }}
                                                                                        />
                                                                                    </div>
                                                                                );
                                                                            }
                                                                            
                                                                            return (
                                                                                <div className="event-image-placeholder me-3">
                                                                                    <i className="bi bi-calendar-event"></i>
                                                                                </div>
                                                                            );
                                                                        })()}
                                                                        
                                                                        <div>
                                                                            <h6 className="mb-0 fw-bold">{event.title}</h6>
                                                                            <div className="event-meta text-muted">
                                                                                <small>
                                                                                    <i className="bi bi-tag me-1"></i>
                                                                                    {event.type_label || event.type}
                                                                                </small>
                                                                                {event.is_featured && (
                                                                                    <span className="badge bg-danger ms-2">
                                                                                        <i className="bi bi-star-fill"></i> In evidenza
                                                                                    </span>
                                                                                )}
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </td>
                                                                <td>
                                                                    <div className="event-datetime">
                                                                        <div className="fw-medium">
                                                                            {formatEventDate(event.date)}
                                                                        </div>
                                                                        <small className="text-muted">
                                                                            <i className="bi bi-clock me-1"></i>
                                                                            {formatEventTime(event.time)}
                                                                        </small>
                                                                    </div>
                                                                </td>
                                                                <td>
                                                                    <div className="location">
                                                                        <small>
                                                                            <i className="bi bi-geo-alt me-1"></i>
                                                                            {event.location}
                                                                        </small>
                                                                    </div>
                                                                </td>
                                                                <td>
                                                                    <span className={`badge ${
                                                                        event.status === 'pubblicato' ? 'bg-success' :
                                                                        event.status === 'bozza' ? 'bg-warning text-dark' :
                                                                        event.status === 'cancellato' ? 'bg-danger' :
                                                                        'bg-secondary'
                                                                    }`}>
                                                                        {event.status_label || 
                                                                        (event.status === 'pubblicato' ? 'Pubblicato' :
                                                                        event.status === 'bozza' ? 'Bozza' :
                                                                        event.status === 'cancellato' ? 'Cancellato' : event.status)}
                                                                    </span>
                                                                </td>
                                                                <td className="pe-3">
                                                                    <div className="d-flex gap-1">
                                                                        <button
                                                                            className="btn btn-sm btn-outline-primary"
                                                                            onClick={() => handleOpenEventModal(event)}
                                                                            disabled={isLoading}
                                                                            title="Modifica"
                                                                        >
                                                                            <i className="bi bi-pencil"></i>
                                                                        </button>
                                                                        <button
                                                                            className="btn btn-sm btn-info"
                                                                            onClick={() => {
                                                                                toast.info(
                                                                                    <div className="p-2">
                                                                                        <h6 className="fw-bold">{event.title}</h6>
                                                                                        <p className="mb-1">{event.description}</p>
                                                                                        <small className="text-muted">
                                                                                            <i className="bi bi-geo-alt me-1"></i>
                                                                                            {event.location}
                                                                                        </small>
                                                                                        <br />
                                                                                        <small className="text-muted">
                                                                                            <i className="bi bi-calendar me-1"></i>
                                                                                            {formatEventDate(event.date)} alle {formatEventTime(event.time)}
                                                                                        </small>
                                                                                        <br />
                                                                                        <small className="text-muted">
                                                                                            <i className="bi bi-people me-1"></i>
                                                                                            {event.max_attendees} partecipanti max
                                                                                        </small>
                                                                                        {event.price > 0 && (
                                                                                            <>
                                                                                                <br />
                                                                                                <small className="text-muted">
                                                                                                    <i className="bi bi-currency-euro me-1"></i>
                                                                                                    {Number(event.price || 0).toFixed(2)} €
                                                                                                </small>
                                                                                            </>
                                                                                        )}
                                                                                    </div>,
                                                                                    { 
                                                                                        position: "top-right", 
                                                                                        autoClose: 5000,
                                                                                    }
                                                                                );
                                                                            }}
                                                                            disabled={isLoading}
                                                                            title="Vista rapida"
                                                                        >
                                                                            <i className="bi bi-eye"></i>
                                                                        </button>
                                                                        <button
                                                                            className="btn btn-sm btn-outline-danger"
                                                                            onClick={() => handleDeleteEvent(event)}
                                                                            disabled={isLoading}
                                                                            title="Elimina"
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
                                            
                                            <div className="card-footer bg-white border-0 py-3 px-4">
                                                <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
                                                    <div className="mb-2 mb-md-0">
                                                        <small className="text-muted">
                                                            <i className="bi bi-info-circle me-1"></i>
                                                            Mostrando {events.length} eventi
                                                        </small>
                                                    </div>
                                                    <div className="d-flex gap-2 flex-wrap justify-content-center">
                                                        <span className="badge bg-light text-dark border">
                                                            <i className="bi bi-calendar me-1"></i>
                                                            Totale: {events.length}
                                                        </span>
                                                        <span className="badge bg-success">
                                                            <i className="bi bi-check-circle me-1"></i>
                                                            Pubblicati: {events.filter(e => e.status === 'pubblicato').length}
                                                        </span>
                                                        <span className="badge bg-warning text-dark">
                                                            <i className="bi bi-pencil me-1"></i>
                                                            Bozze: {events.filter(e => e.status === 'bozza').length}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Modal Eventi - Creazione/Modifica */}
                            {showEventModal && (
                                <div className="modal-overlay show" onClick={(e) => e.target === e.currentTarget && setShowEventModal(false)}>
                                    <div className="modal-wrapper">
                                        <div className="modal-dialog modal-lg modal-dialog-centered">
                                            <div className="modal-content border-0 shadow-lg rounded-4">
                                                <div className="modal-header position-sticky top-0 bg-white z-3 border-bottom rounded-top-4 px-4 py-3">
                                                    <div className="d-flex align-items-center gap-3">
                                                        <div className="icon-container bg-primary bg-opacity-10 p-3 rounded-3">
                                                            <i className="bi bi-calendar-event text-primary fs-4"></i>
                                                        </div>
                                                        <div>
                                                            <h2 className="modal-title fs-5 fw-bold mb-0">
                                                                {editingEvent ? 'Modifica Evento' : 'Nuovo Evento'}
                                                            </h2>
                                                            <p className="modal-subtitle text-muted mb-0 small">
                                                                {editingEvent ? 'Modifica i dettagli dell\'evento esistente' : 'Crea un nuovo evento nel calendario'}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <button 
                                                        type="button" 
                                                        className="btn-close"
                                                        onClick={() => setShowEventModal(false)}
                                                        disabled={isLoading}
                                                        aria-label="Chiudi"
                                                    ></button>
                                                </div>

                                                <form onSubmit={handleSaveEvent}>
                                                    <div className="modal-body px-4 py-4" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
                                                        <div className="row g-4">
                                                            {/* Titolo */}
                                                            <div className="col-12">
                                                                <label className="form-label fw-medium">
                                                                    Titolo <span className="text-danger">*</span>
                                                                </label>
                                                                <input
                                                                    type="text"
                                                                    className="form-control form-control-lg"
                                                                    value={eventForm.title}
                                                                    onChange={(e) => handleEventChange('title', e.target.value)}
                                                                    placeholder="Inserisci il titolo dell'evento"
                                                                    disabled={isLoading}
                                                                    required
                                                                />
                                                            </div>

                                                            {/* Descrizione */}
                                                            <div className="col-12">
                                                                <label className="form-label fw-medium">
                                                                    Descrizione <span className="text-danger">*</span>
                                                                </label>
                                                                <textarea
                                                                    className="form-control"
                                                                    rows="4"
                                                                    value={eventForm.description}
                                                                    onChange={(e) => handleEventChange('description', e.target.value)}
                                                                    placeholder="Descrivi l'evento..."
                                                                    disabled={isLoading}
                                                                    required
                                                                ></textarea>
                                                            </div>

                                                            {/* Data e Ora */}
                                                            <div className="col-md-6">
                                                                <label className="form-label fw-medium">
                                                                    Data <span className="text-danger">*</span>
                                                                </label>
                                                                <input
                                                                    type="date"
                                                                    className="form-control"
                                                                    value={eventForm.date}
                                                                    onChange={(e) => handleEventChange('date', e.target.value)}
                                                                    disabled={isLoading}
                                                                    required
                                                                />
                                                            </div>

                                                            <div className="col-md-6">
                                                                <label className="form-label fw-medium">
                                                                    Ora <span className="text-danger">*</span>
                                                                </label>
                                                                <input
                                                                    type="time"
                                                                    className="form-control"
                                                                    value={eventForm.time}
                                                                    onChange={(e) => handleEventChange('time', e.target.value)}
                                                                    disabled={isLoading}
                                                                    required
                                                                />
                                                            </div>

                                                            {/* Location */}
                                                            <div className="col-12">
                                                                <label className="form-label fw-medium">
                                                                    Location <span className="text-danger">*</span>
                                                                </label>
                                                                <input
                                                                    type="text"
                                                                    className="form-control"
                                                                    value={eventForm.location}
                                                                    onChange={(e) => handleEventChange('location', e.target.value)}
                                                                    placeholder="Inserisci la location dell'evento"
                                                                    disabled={isLoading}
                                                                    required
                                                                />
                                                            </div>

                                                            {/* Tipo e Stato */}
                                                            <div className="col-md-6">
                                                                <label className="form-label fw-medium">Tipo Evento</label>
                                                                <select
                                                                    className="form-select"
                                                                    value={eventForm.type}
                                                                    onChange={(e) => handleEventChange('type', e.target.value)}
                                                                    disabled={isLoading}
                                                                >
                                                                    <option value="concerto">Concerto</option>
                                                                    <option value="aperitivo">Aperitivo</option>
                                                                    <option value="cena">Cena</option>
                                                                    <option value="osservazione_stelle">Stelle in Vigna</option>
                                                                    <option value="festa">Festa</option>
                                                                    <option value="decorazioni">Decorazioni</option>
                                                                    <option value="matrimonio">Matrimonio</option>
                                                                    <option value="altro">Altro</option>
                                                                </select>
                                                            </div>

                                                            <div className="col-md-6">
                                                                <label className="form-label fw-medium">Stato</label>
                                                                <select
                                                                    className="form-select"
                                                                    value={eventForm.status}
                                                                    onChange={(e) => handleEventChange('status', e.target.value)}
                                                                    disabled={isLoading}
                                                                >
                                                                    <option value="bozza">Bozza</option>
                                                                    <option value="pubblicato">Pubblicato</option>
                                                                    <option value="cancellato">Cancellato</option>
                                                                    <option value="in_arrivo">In Arrivo</option>
                                                                </select>
                                                            </div>

                                                            {/* Partecipanti e Prezzo */}
                                                            <div className="col-md-6">
                                                                <label className="form-label fw-medium">Max Partecipanti</label>
                                                                <input
                                                                    type="number"
                                                                    className="form-control"
                                                                    value={eventForm.max_attendees}
                                                                    onChange={(e) => handleEventChange('max_attendees', e.target.value)}
                                                                    min="1"
                                                                    step="1"
                                                                    disabled={isLoading}
                                                                />
                                                            </div>

                                                            <div className="col-md-6">
                                                                <label className="form-label fw-medium">Prezzo (€)</label>
                                                                <input
                                                                    type="number"
                                                                    className="form-control"
                                                                    value={eventForm.price}
                                                                    onChange={(e) => handleEventChange('price', e.target.value)}
                                                                    min="0"
                                                                    step="0.01"
                                                                    disabled={isLoading}
                                                                />
                                                            </div>

                                                            {/* Checkboxes */}
                                                            <div className="col-12">
                                                                <div className="d-flex gap-4">
                                                                    <div className="form-check">
                                                                        <input
                                                                            type="checkbox"
                                                                            className="form-check-input"
                                                                            id="isFeatured"
                                                                            checked={eventForm.is_featured}
                                                                            onChange={(e) => handleEventChange('is_featured', e.target.checked)}
                                                                            disabled={isLoading}
                                                                        />
                                                                        <label className="form-check-label" htmlFor="isFeatured">
                                                                            <i className="bi bi-star-fill text-warning me-1"></i>
                                                                            In Evidenza
                                                                        </label>
                                                                    </div>
                                                                    
                                                                    <div className="form-check">
                                                                        <input
                                                                            type="checkbox"
                                                                            className="form-check-input"
                                                                            id="createPoster"
                                                                            checked={eventForm.create_poster}
                                                                            onChange={(e) => handleEventChange('create_poster', e.target.checked)}
                                                                            disabled={isLoading}
                                                                        />
                                                                        <label className="form-check-label" htmlFor="createPoster">
                                                                            <i className="bi bi-image me-1"></i>
                                                                            Crea Poster Automaticamente
                                                                        </label>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {/* Upload Immagine */}
                                                            <div className="col-12">
                                                                <label className="form-label fw-medium">Immagine Evento</label>
                                                                <div className="image-upload-container">
                                                                    {imagePreview ? (
                                                                        <div className="image-preview-wrapper position-relative">
                                                                            <img 
                                                                                src={imagePreview} 
                                                                                alt="Preview"
                                                                                className="img-fluid rounded-3 mb-2"
                                                                                style={{ maxHeight: '200px', width: 'auto' }}
                                                                            />
                                                                            <button
                                                                                type="button"
                                                                                className="btn btn-sm btn-danger position-absolute top-0 end-0 m-2"
                                                                                onClick={handleRemoveImage}
                                                                                disabled={isLoading}
                                                                            >
                                                                                <i className="bi bi-x-lg"></i>
                                                                            </button>
                                                                        </div>
                                                                    ) : (
                                                                        <div 
                                                                            className="upload-area border rounded-3 p-4 text-center"
                                                                            onClick={() => document.getElementById('eventImageUpload').click()}
                                                                            style={{ cursor: 'pointer' }}
                                                                        >
                                                                            <i className="bi bi-cloud-upload display-4 text-muted"></i>
                                                                            <p className="mt-2 mb-0">Clicca per caricare un'immagine</p>
                                                                            <small className="text-muted">JPG, PNG, GIF, WebP (max 5MB)</small>
                                                                        </div>
                                                                    )}
                                                                    <input
                                                                        type="file"
                                                                        id="eventImageUpload"
                                                                        accept="image/jpeg,image/png,image/gif,image/webp"
                                                                        onChange={handleImageChange}
                                                                        style={{ display: 'none' }}
                                                                        disabled={isLoading}
                                                                    />
                                                                </div>
                                                            </div>

                                                            {/* Poster esistente */}
                                                            {!editingEvent && !imagePreview && (
                                                                <div className="col-12">
                                                                    <label className="form-label fw-medium">Oppure seleziona un poster esistente</label>
                                                                    <select
                                                                        className="form-select"
                                                                        value={eventForm.poster_id || ''}
                                                                        onChange={(e) => handleEventChange('poster_id', e.target.value)}
                                                                        disabled={isLoading}
                                                                    >
                                                                        <option value="">Nessun poster</option>
                                                                        {/* Qui puoi aggiungere la lista dei poster disponibili */}
                                                                    </select>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="modal-footer position-sticky bottom-0 bg-white z-3 border-top rounded-bottom-4 px-4 py-3">
                                                        <div className="d-flex justify-content-end gap-2 w-100">
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-secondary px-4"
                                                                onClick={() => setShowEventModal(false)}
                                                                disabled={isLoading}
                                                            >
                                                                Annulla
                                                            </button>
                                                            <button
                                                                type="submit"
                                                                className="btn btn-primary px-4"
                                                                disabled={isLoading}
                                                            >
                                                                {isLoading ? (
                                                                    <>
                                                                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                                        {editingEvent ? 'Aggiornamento...' : 'Creazione...'}
                                                                    </>
                                                                ) : (
                                                                    <>
                                                                        <i className={`bi ${editingEvent ? 'bi-check-lg' : 'bi-plus-circle'} me-2`}></i>
                                                                        {editingEvent ? 'Aggiorna Evento' : 'Crea Evento'}
                                                                    </>
                                                                )}
                                                            </button>
                                                        </div>
                                                    </div>
                                                </form>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Modal Cestino Eventi */}
                            {showTrashModal && (
                                <div className="modal-overlay show" onClick={(e) => e.target === e.currentTarget && setShowTrashModal(false)}>
                                    <div className="modal-wrapper">
                                        <div className="modal-dialog modal-lg modal-dialog-centered">
                                            <div className="modal-content border-0 shadow-lg rounded-4">
                                                <div className="modal-header position-sticky top-0 bg-white z-3 border-bottom rounded-top-4 px-4 py-3">
                                                    <div className="d-flex align-items-center gap-3">
                                                        <div className="icon-container bg-danger bg-opacity-10 p-3 rounded-3">
                                                            <i className="bi bi-trash text-danger fs-4"></i>
                                                        </div>
                                                        <div>
                                                            <h2 className="modal-title fs-5 fw-bold mb-0">
                                                                Cestino Eventi
                                                            </h2>
                                                            <p className="modal-subtitle text-muted mb-0 small">
                                                                {deletedEvents.length} {deletedEvents.length === 1 ? 'evento eliminato' : 'eventi eliminati'}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <button 
                                                        type="button" 
                                                        className="btn-close"
                                                        onClick={() => setShowTrashModal(false)}
                                                        disabled={isLoading}
                                                        aria-label="Chiudi"
                                                    ></button>
                                                </div>

                                                <div className="modal-body p-0">
                                                    {deletedEvents.length === 0 ? (
                                                        <div className="text-center py-5">
                                                            <i className="bi bi-trash display-4 text-muted mb-3"></i>
                                                            <p className="text-muted mb-0">Il cestino è vuoto</p>
                                                        </div>
                                                    ) : (
                                                        <>
                                                            <div className="table-responsive">
                                                                <table className="table table-hover mb-0">
                                                                    <thead className="table-light">
                                                                        <tr>
                                                                            <th className="ps-4">Evento</th>
                                                                            <th>Data</th>
                                                                            <th>Eliminato il</th>
                                                                            <th className="pe-4 text-end">Azioni</th>
                                                                        </tr>
                                                                    </thead>
                                                                    <tbody>
                                                                        {deletedEvents.map((event) => (
                                                                            <tr key={event.id}>
                                                                                <td className="ps-4">
                                                                                    <div className="d-flex align-items-center">
                                                                                        {event.image_url || event.poster_url ? (
                                                                                            <img 
                                                                                                src={event.image_url || event.poster_url}
                                                                                                alt={event.title}
                                                                                                className="rounded me-3"
                                                                                                style={{ width: '40px', height: '40px', objectFit: 'cover' }}
                                                                                                onError={(e) => {
                                                                                                    e.target.onerror = null;
                                                                                                    e.target.style.display = 'none';
                                                                                                    e.target.parentElement.innerHTML += `
                                                                                                        <div class="bg-light rounded me-3 d-flex align-items-center justify-content-center" 
                                                                                                            style="width: 40px; height: 40px;">
                                                                                                            <i class="bi bi-calendar-event text-muted"></i>
                                                                                                        </div>
                                                                                                    `;
                                                                                                }}
                                                                                            />
                                                                                        ) : (
                                                                                            <div className="bg-light rounded me-3 d-flex align-items-center justify-content-center" 
                                                                                                style={{ width: '40px', height: '40px' }}>
                                                                                                <i className="bi bi-calendar-event text-muted"></i>
                                                                                            </div>
                                                                                        )}
                                                                                        <div>
                                                                                            <div className="fw-medium">{event.title}</div>
                                                                                            <small className="text-muted">{event.type_label || event.type}</small>
                                                                                        </div>
                                                                                    </div>
                                                                                </td>
                                                                                <td>
                                                                                    {event.date && (
                                                                                        <>
                                                                                            <div>{new Date(event.date).toLocaleDateString('it-IT')}</div>
                                                                                            <small className="text-muted">{event.time}</small>
                                                                                        </>
                                                                                    )}
                                                                                </td>
                                                                                <td>
                                                                                    {event.deleted_at && (
                                                                                        <>
                                                                                            <div>{new Date(event.deleted_at).toLocaleDateString('it-IT')}</div>
                                                                                            <small className="text-muted">
                                                                                                {new Date(event.deleted_at).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}
                                                                                            </small>
                                                                                        </>
                                                                                    )}
                                                                                </td>
                                                                                <td className="pe-4 text-end">
                                                                                    <div className="d-flex gap-2 justify-content-end">
                                                                                        <button
                                                                                            className="btn btn-sm btn-success"
                                                                                            onClick={() => handleRestoreEvent(event.id)}
                                                                                            disabled={isLoading}
                                                                                            title="Ripristina evento"
                                                                                        >
                                                                                            <i className="bi bi-arrow-counterclockwise"></i>
                                                                                            <span className="d-none d-md-inline ms-1">Ripristina</span>
                                                                                        </button>
                                                                                        <button
                                                                                            className="btn btn-sm btn-outline-danger"
                                                                                            onClick={() => handlePermanentDelete(event.id)}
                                                                                            disabled={isLoading}
                                                                                            title="Elimina definitivamente"
                                                                                        >
                                                                                            <i className="bi bi-trash"></i>
                                                                                            <span className="d-none d-md-inline ms-1">Elimina</span>
                                                                                        </button>
                                                                                    </div>
                                                                                </td>
                                                                            </tr>
                                                                        ))}
                                                                    </tbody>
                                                                </table>
                                                            </div>

                                                            <div className="card-footer bg-white border-top px-4 py-3">
                                                                <div className="d-flex justify-content-between align-items-center">
                                                                    <div className="text-muted small">
                                                                        <i className="bi bi-info-circle me-1"></i>
                                                                        Gli eventi nel cestino verranno eliminati definitivamente dopo 30 giorni
                                                                    </div>
                                                                    {deletedEvents.length > 0 && (
                                                                        <button
                                                                            className="btn btn-sm btn-outline-danger"
                                                                            onClick={handleEmptyTrash}
                                                                            disabled={isLoading}
                                                                        >
                                                                            <i className="bi bi-trash3 me-2"></i>
                                                                            Svuota Cestino
                                                                        </button>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </>
                                                    )}
                                                </div>

                                                <div className="modal-footer border-top px-4 py-3">
                                                    <button
                                                        type="button"
                                                        className="btn btn-secondary"
                                                        onClick={() => setShowTrashModal(false)}
                                                        disabled={isLoading}
                                                    >
                                                        Chiudi
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </>
                    )}

                    {/* Inquiries Tab - RICHIESTE VILLETTE */}
                    {activeTab === "inquiries" && (
                        <div className="villa-inquiries-tab">
                            {/* Statistiche */}
                            <div className="row mb-4">
                                <div className="col-md-3 col-6 mb-3">
                                    <div className="card bg-primary text-white">
                                        <div className="card-body">
                                            <h5 className="card-title">Totale Richieste</h5>
                                            <h2 className="mb-0">{inquiriesStats.total || 0}</h2>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3 col-6 mb-3">
                                    <div className="card bg-warning text-dark">
                                        <div className="card-body">
                                            <h5 className="card-title">Nuove</h5>
                                            <h2 className="mb-0">{inquiriesStats.new || 0}</h2>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3 col-6 mb-3">
                                    <div className="card bg-success text-white">
                                        <div className="card-body">
                                            <h5 className="card-title">Risposte</h5>
                                            <h2 className="mb-0">{inquiriesStats.replied || 0}</h2>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3 col-6 mb-3">
                                    <div className="card bg-info text-white">
                                        <div className="card-body">
                                            <h5 className="card-title">Lette</h5>
                                            <h2 className="mb-0">{inquiriesStats.read || 0}</h2>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Filtri */}
                            <div className="card mb-4">
                                <div className="card-body">
                                    <div className="row g-3">
                                        <div className="col-md-3">
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Cerca nome, email..."
                                                value={inquiryFilters.search}
                                                onChange={(e) => handleInquiryFilterChange('search', e.target.value)}
                                            />
                                        </div>
                                        <div className="col-md-2">
                                            <select
                                                className="form-select"
                                                value={inquiryFilters.status}
                                                onChange={(e) => handleInquiryFilterChange('status', e.target.value)}
                                            >
                                                <option value="">Tutti gli stati</option>
                                                <option value="new">Nuove</option>
                                                <option value="read">Lette</option>
                                                <option value="replied">Risposte</option>
                                                <option value="archived">Archiviate</option>
                                            </select>
                                        </div>
                                        <div className="col-md-2">
                                            <select
                                                className="form-select"
                                                value={inquiryFilters.villa}
                                                onChange={(e) => handleInquiryFilterChange('villa', e.target.value)}
                                            >
                                                <option value="">Tutte le villette</option>
                                                <option value="malvasia">Malvasia</option>
                                                <option value="negroamaro">Negroamaro</option>
                                                <option value="primitivo">Primitivo</option>
                                                <option value="minutolo">Minutolo</option>
                                                <option value="verdeca">Verdeca</option>
                                            </select>
                                        </div>
                                        <div className="col-md-2">
                                            <input
                                                type="date"
                                                className="form-control"
                                                value={inquiryFilters.date_from}
                                                onChange={(e) => handleInquiryFilterChange('date_from', e.target.value)}
                                                placeholder="Da data"
                                            />
                                        </div>
                                        <div className="col-md-2">
                                            <input
                                                type="date"
                                                className="form-control"
                                                value={inquiryFilters.date_to}
                                                onChange={(e) => handleInquiryFilterChange('date_to', e.target.value)}
                                                placeholder="A data"
                                            />
                                        </div>
                                        <div className="col-md-1">
                                            <button
                                                className="btn btn-outline-secondary w-100"
                                                onClick={() => setInquiryFilters({
                                                    search: '',
                                                    status: '',
                                                    villa: '',
                                                    date_from: '',
                                                    date_to: ''
                                                })}
                                                title="Reset filtri"
                                            >
                                                <i className="bi bi-arrow-clockwise"></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Tabella Richieste */}
                            <div className="card">
                                <div className="card-header d-flex justify-content-between align-items-center">
                                    <h5 className="mb-0">
                                        Richieste Villette ({inquiriesPagination.total || 0})
                                    </h5>
                                    <div className="d-flex gap-2">
                                        <button
                                            className="btn btn-success btn-sm"
                                            onClick={exportInquiriesCSV}
                                            disabled={inquiriesLoading}
                                        >
                                            <i className="bi bi-download me-1"></i>
                                            Esporta CSV
                                        </button>
                                        {inquiriesLoading && (
                                            <div className="spinner-border spinner-border-sm text-primary" role="status">
                                                <span className="visually-hidden">Caricamento...</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="card-body p-0">
                                    {villaInquiries.length === 0 ? (
                                        <div className="text-center py-5">
                                            <i className="bi bi-envelope display-4 text-muted mb-3"></i>
                                            <p className="text-muted mb-0">
                                                {inquiryFilters.search || inquiryFilters.status || inquiryFilters.villa 
                                                    ? "Nessuna richiesta trovata con i filtri selezionati" 
                                                    : "Nessuna richiesta ricevuta"}
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="table-responsive">
                                            <table className="table table-hover align-middle mb-0">
                                                <thead className="table-light">
                                                    <tr>
                                                        <th width="50">#</th>
                                                        <th>Richiedente</th>
                                                        <th>Villetta</th>
                                                        <th>Periodo</th>
                                                        <th>Data Richiesta</th>
                                                        <th>Stato</th>
                                                        <th width="120">Azioni</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {villaInquiries.map((inquiry, index) => (
                                                        <tr key={inquiry.id} className={inquiry.status === 'new' ? 'table-warning' : ''}>
                                                            <td className="text-muted">#{inquiry.id}</td>
                                                            <td>
                                                                <div>
                                                                    <div className="fw-medium">{inquiry.name} {inquiry.surname}</div>
                                                                    <small className="text-muted">{inquiry.email}</small>
                                                                </div>
                                                            </td>
                                                            <td>
                                                                {getVillaBadge(inquiry.villa_slug)}
                                                            </td>
                                                            <td>
                                                                {inquiry.checkin_date ? (
                                                                    <div>
                                                                        <small className="d-block">
                                                                            {new Date(inquiry.checkin_date).toLocaleDateString('it-IT')}
                                                                        </small>
                                                                        {inquiry.checkout_date && (
                                                                            <small className="text-muted">
                                                                                → {new Date(inquiry.checkout_date).toLocaleDateString('it-IT')}
                                                                            </small>
                                                                        )}
                                                                    </div>
                                                                ) : (
                                                                    <span className="text-muted">Non specificato</span>
                                                                )}
                                                            </td>
                                                            <td>
                                                                <div>
                                                                    <small className="d-block">
                                                                        {inquiry.created_at ? new Date(inquiry.created_at).toLocaleDateString('it-IT') : ''}
                                                                    </small>
                                                                    <small className="text-muted">
                                                                        {inquiry.created_at ? new Date(inquiry.created_at).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }) : ''}
                                                                    </small>
                                                                </div>
                                                            </td>
                                                            <td>
                                                                {getStatusBadge(inquiry.status)}
                                                            </td>
                                                            <td>
                                                                <div className="d-flex gap-1">
                                                                    <button
                                                                        className="btn btn-sm btn-outline-primary"
                                                                        onClick={() => viewInquiryDetails(inquiry.id)}
                                                                        disabled={inquiriesLoading}
                                                                        title="Dettagli"
                                                                    >
                                                                        <i className="bi bi-eye"></i>
                                                                    </button>
                                                                    <a
                                                                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(selectedInquiry.email)}&su=${encodeURIComponent(`Risposta alla tua richiesta per la Villetta ${selectedInquiry.villa_name}`)}&body=${encodeURIComponent(`Ciao ${selectedInquiry.name} ${selectedInquiry.surname},\n\nGrazie per la tua richiesta di informazioni per la Villetta ${selectedInquiry.villa_name}.\n\n[Scrivi qui la tua risposta]\n\nCordiali saluti,\nIl team di ${settings.siteName}`)}`}
                                                                        className="btn btn-sm btn-success"
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        title="Rispondi"
                                                                    >
                                                                        <i className="bi bi-reply"></i>
                                                                    </a>
                                                                    <button
                                                                        className="btn btn-sm btn-outline-danger"
                                                                        onClick={() => handleInquiryDelete(inquiry.id)}
                                                                        disabled={inquiriesLoading}
                                                                        title="Elimina"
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
                                
                                {/* Paginazione */}
                                {inquiriesPagination.last_page > 1 && (
                                    <div className="card-footer">
                                        <nav aria-label="Paginazione richieste">
                                            <ul className="pagination justify-content-center mb-0">
                                                <li className={`page-item ${inquiriesPagination.current_page === 1 ? 'disabled' : ''}`}>
                                                    <button
                                                        className="page-link"
                                                        onClick={() => loadVillaInquiries(inquiriesPagination.current_page - 1)}
                                                        disabled={inquiriesLoading || inquiriesPagination.current_page === 1}
                                                    >
                                                        <i className="bi bi-chevron-left"></i>
                                                    </button>
                                                </li>
                                                
                                                {[...Array(inquiriesPagination.last_page)].map((_, i) => {
                                                    const page = i + 1;
                                                    if (
                                                        page === 1 ||
                                                        page === inquiriesPagination.last_page ||
                                                        (page >= inquiriesPagination.current_page - 2 && page <= inquiriesPagination.current_page + 2)
                                                    ) {
                                                        return (
                                                            <li key={page} className={`page-item ${inquiriesPagination.current_page === page ? 'active' : ''}`}>
                                                                <button
                                                                    className="page-link"
                                                                    onClick={() => loadVillaInquiries(page)}
                                                                    disabled={inquiriesLoading}
                                                                >
                                                                    {page}
                                                                </button>
                                                            </li>
                                                        );
                                                    } else if (
                                                        page === inquiriesPagination.current_page - 3 ||
                                                        page === inquiriesPagination.current_page + 3
                                                    ) {
                                                        return (
                                                            <li key={page} className="page-item disabled">
                                                                <span className="page-link">...</span>
                                                            </li>
                                                        );
                                                    }
                                                    return null;
                                                })}
                                                
                                                <li className={`page-item ${inquiriesPagination.current_page === inquiriesPagination.last_page ? 'disabled' : ''}`}>
                                                    <button
                                                        className="page-link"
                                                        onClick={() => loadVillaInquiries(inquiriesPagination.current_page + 1)}
                                                        disabled={inquiriesLoading || inquiriesPagination.current_page === inquiriesPagination.last_page}
                                                    >
                                                        <i className="bi bi-chevron-right"></i>
                                                    </button>
                                                </li>
                                            </ul>
                                        </nav>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Settings Tab */}
                    {activeTab === "settings" && (
                        <div className="container-fluid px-0 px-md-2 px-lg-3">
                            <div className="row g-3 g-md-4">
                                <div className="col-12">
                                    <div className="card border-0 shadow-sm">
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
                                                <div className="row g-3 g-md-4">
                                                    <div className="col-12 col-md-6">
                                                        <label className="form-label fw-medium">Nome del Sito</label>
                                                        <input
                                                            type="text"
                                                            className="form-control"
                                                            value={settings.siteName}
                                                            onChange={(e) => handleSettingChange('siteName', e.target.value)}
                                                            disabled={isLoading}
                                                            placeholder="Inserisci il nome del sito"
                                                        />
                                                        <small className="text-muted">Questo nome apparirà nell'header della dashboard</small>
                                                    </div>
                                                    
                                                    <div className="col-12 col-md-6">
                                                        <label className="form-label fw-medium">Email Amministratore</label>
                                                        <input
                                                            type="email"
                                                            className="form-control"
                                                            value={settings.adminEmail}
                                                            onChange={(e) => handleSettingChange('adminEmail', e.target.value)}
                                                            disabled={isLoading}
                                                            placeholder="admin@esempio.com"
                                                        />
                                                        <small className="text-muted">Email principale per le notifiche di sistema</small>
                                                    </div>
                                                    
                                                    <div className="col-12 col-md-6">
                                                        <label className="form-label fw-medium">Fuso Orario</label>
                                                        <select
                                                            className="form-select"
                                                            value={settings.timezone}
                                                            onChange={(e) => handleSettingChange('timezone', e.target.value)}
                                                            disabled={isLoading}
                                                        >
                                                            <option value="Europe/Rome">Europa/Roma (UTC+1)</option>
                                                            <option value="Europe/London">Europa/Londra (UTC+0)</option>
                                                            <option value="Europe/Paris">Europa/Parigi (UTC+1)</option>
                                                            <option value="America/New_York">America/New York (UTC-5)</option>
                                                            <option value="America/Chicago">America/Chicago (UTC-6)</option>
                                                            <option value="America/Denver">America/Denver (UTC-7)</option>
                                                            <option value="America/Los_Angeles">America/Los Angeles (UTC-8)</option>
                                                            <option value="Asia/Tokyo">Asia/Tokyo (UTC+9)</option>
                                                        </select>
                                                        <small className="text-muted">Imposta il fuso orario per le date degli eventi</small>
                                                    </div>
                                                    
                                                    <div className="col-12 col-md-6">
                                                        <label className="form-label fw-medium">Elementi per Pagina</label>
                                                        <select
                                                            className="form-select"
                                                            value={settings.itemsPerPage}
                                                            onChange={(e) => handleSettingChange('itemsPerPage', parseInt(e.target.value))}
                                                            disabled={isLoading}
                                                        >
                                                            <option value="10">10 elementi</option>
                                                            <option value="20">20 elementi</option>
                                                            <option value="50">50 elementi</option>
                                                            <option value="100">100 elementi</option>
                                                        </select>
                                                        <small className="text-muted">Numero di elementi da mostrare nelle tabelle</small>
                                                    </div>
                                                </div>
                                                
                                                <div className="d-flex justify-content-end mt-4 pt-3 border-top">
                                                    <button
                                                        type="submit"
                                                        className="btn btn-primary px-4 py-2"
                                                        disabled={isLoading}
                                                    >
                                                        {isLoading ? (
                                                            <>
                                                                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                                Salvataggio...
                                                            </>
                                                        ) : (
                                                            <>
                                                                <i className="bi bi-check2-circle me-2"></i>
                                                                Salva Impostazioni
                                                            </>
                                                        )}
                                                    </button>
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

const getTabName = (tab) => {
    const names = {
        dashboard: "Dashboard",
        users: "Utenti",
        admins: "Amministratori",
        activity: "Attività",
        events: "Eventi",
        inquiries: "Richieste",
        settings: "Impostazioni"
    };
    return names[tab] || tab;
};

export default DashboardAdmin;