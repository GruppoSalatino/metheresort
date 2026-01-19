import '../css/app.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'react-toastify/dist/ReactToastify.css';
import '@fortawesome/fontawesome-free/css/all.min.css'

import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';
import ReactGA from 'react-ga4';
import { useEffect } from 'react'; // Importa useEffect

// Import dinamico di tutte le pagine
const pages = import.meta.glob('./Pages/**/*.jsx');

const resolvePage = async (name) => {
    const path = Object.keys(pages).find((key) => key.endsWith(`${name}.jsx`));
    if (!path) throw new Error(`Pagina "${name}" non trovata!`);
    const module = await pages[path]();
    return module.default;
};

// ID GA4
const GA_ID = "G-78FL2822XF";

// Funzione per resettare gli stili CSS
const resetCssOnPageChange = () => {
    // Reset delle proprietà CSS problematiche
    document.body.style.overflow = '';
    document.body.style.position = '';
    document.body.style.height = '';
    document.documentElement.style.overflow = '';
    
    // Rimuovi classi problematiche
    document.body.classList.remove('modal-open', 'scroll-lock', 'overflow-hidden', 'no-scroll');
    
    // Reset delle animazioni e transizioni
    document.body.classList.add('page-transition-reset');
    setTimeout(() => {
        document.body.classList.remove('page-transition-reset');
    }, 10);
    
    // Scrolla in cima alla pagina
    window.scrollTo(0, 0);
    
    // Reset event listeners se necessario
    window.removeEventListener('scroll', () => {});
    
    // Log per debug (opzionale)
    console.log('CSS reset on page change');
};

// Componente wrapper per il reset CSS
const AppWithReset = ({ Component, props }) => {
    useEffect(() => {
        // Esegui il reset quando il componente si monta (cambio pagina)
        resetCssOnPageChange();
        
        // Gestione cambio route in Inertia
        const handleInertiaNavigate = () => {
            resetCssOnPageChange();
        };
        
        // Aggiungi listener per gli eventi Inertia
        window.addEventListener('inertia:navigate', handleInertiaNavigate);
        window.addEventListener('popstate', resetCssOnPageChange);
        
        return () => {
            // Cleanup
            window.removeEventListener('inertia:navigate', handleInertiaNavigate);
            window.removeEventListener('popstate', resetCssOnPageChange);
        };
    }, [props.url]); // Esegui ogni volta che cambia l'URL
    
    return <Component {...props} />;
};

createInertiaApp({
    title: (title) => (title ? `${title}` : 'Methe Resort'),
    resolve: (name) => resolvePage(name),
    setup({ el, App, props }) {
        // Aggiungi classe CSS per il reset delle transizioni
        const style = document.createElement('style');
        style.textContent = `
            .page-transition-reset * {
                animation: none !important;
                transition: none !important;
                transform: none !important;
            }
            
            body.reset-overflow {
                overflow: auto !important;
                position: static !important;
            }
            
            /* Rimuovi eventuali effetti residue */
            .modal-backdrop {
                display: none !important;
            }
            
            .fade {
                opacity: 1 !important;
            }
        `;
        document.head.appendChild(style);
        
        // Inizializza GA
        if (!window.gaInitialized) {
            ReactGA.initialize(GA_ID, { gaOptions: { anonymize_ip: true } });
            window.gaInitialized = true;
        }
        
        // Traccia la prima pagina
        ReactGA.send({ hitType: "pageview", page: window.location.pathname });
        
        // Reset CSS iniziale
        setTimeout(() => {
            resetCssOnPageChange();
        }, 100);
        
        // Ogni volta che cambia pagina con Inertia
        props.initialPage && props.initialPage.url && window.addEventListener('popstate', () => {
            ReactGA.send({ hitType: "pageview", page: window.location.pathname });
            resetCssOnPageChange();
        });
        
        // Hook per gli eventi Inertia
        if (window.addEventListener) {
            window.addEventListener('inertia:navigate', resetCssOnPageChange);
            window.addEventListener('inertia:success', resetCssOnPageChange);
        }
        
        createRoot(el).render(
            <AppWithReset 
                Component={App} 
                props={props} 
            />
        );
    },
    progress: { color: '#4B5563' },
});