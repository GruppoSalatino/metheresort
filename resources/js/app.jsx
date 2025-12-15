// // CSS globali
// import '../css/app.css';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';
// import 'bootstrap-icons/font/bootstrap-icons.css';

// import { createRoot } from 'react-dom/client';
// import { createInertiaApp, router } from '@inertiajs/react';

// // 🔴 FIX DEFINITIVO per iOS Safari + Inertia + Bootstrap
// router.on('finish', () => {
//     // 1. Ripristina overflow del body
//     document.body.style.overflow = '';
//     document.body.style.paddingRight = '';
    
//     // 2. Rimuovi tutte le classi di Bootstrap che bloccano lo scroll
//     document.body.classList.remove('modal-open', 'offcanvas-open');
    
//     // 3. Rimuovi tutti i backdrop
//     const backdrops = document.querySelectorAll('.modal-backdrop, .offcanvas-backdrop');
//     backdrops.forEach(backdrop => backdrop.remove());
    
//     // 4. Chiudi tutti gli offcanvas aperti
//     const offcanvases = document.querySelectorAll('.offcanvas');
//     offcanvases.forEach(offcanvas => {
//         offcanvas.classList.remove('show');
//         offcanvas.style.visibility = 'hidden';
//     });
    
//     // 5. Chiudi tutti i dropdown aperti
//     const dropdowns = document.querySelectorAll('.dropdown-menu.show');
//     dropdowns.forEach(dropdown => dropdown.classList.remove('show'));
// });

// // Import dinamico di tutte le pagine
// const pages = import.meta.glob('./Pages/**/*.jsx');

// const resolvePage = async (name) => {
//     const path = Object.keys(pages).find((key) =>
//         key.endsWith(`${name}.jsx`)
//     );
//     if (!path) throw new Error(`Pagina "${name}" non trovata!`);
//     const module = await pages[path]();
//     return module.default;
// };

// createInertiaApp({
//     title: (title) => (title ? `${title}` : 'Methe Resort'),
//     resolve: (name) => resolvePage(name),
//     setup({ el, App, props }) {
//         createRoot(el).render(<App {...props} />);
//     },
//     progress: { color: '#4B5563' },
// });

// CSS globali
import '../css/app.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';

import { createRoot } from 'react-dom/client';
import { createInertiaApp, router } from '@inertiajs/react';

// 🔴 IMPORTANTE: Configura CSRF per Laravel
window.csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;

// Se non esiste, crealo dinamicamente
if (!window.csrfToken) {
  console.warn('⚠️  CSRF Token non trovato, creo uno dinamico');
  const meta = document.createElement('meta');
  meta.name = 'csrf-token';
  meta.content = window.Laravel?.csrfToken || 'csrf-token-missing';
  document.head.appendChild(meta);
  window.csrfToken = meta.content;
}

// 🔴 Configura Axios/Inertia per usare il CSRF token
if (window.axios) {
  window.axios.defaults.headers.common['X-CSRF-TOKEN'] = window.csrfToken;
  window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
}

// 🔴 FIX DEFINITIVO per iOS Safari + Inertia + Bootstrap
router.on('finish', () => {
    console.log('🔄 Router finish - pulizia Bootstrap');
    
    // 1. Ripristina overflow del body
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
    
    // 2. Rimuovi tutte le classi di Bootstrap che bloccano lo scroll
    document.body.classList.remove('modal-open', 'offcanvas-open');
    
    // 3. Rimuovi tutti i backdrop
    const backdrops = document.querySelectorAll('.modal-backdrop, .offcanvas-backdrop');
    backdrops.forEach(backdrop => backdrop.remove());
    
    // 4. Chiudi tutti gli offcanvas aperti
    const offcanvases = document.querySelectorAll('.offcanvas');
    offcanvases.forEach(offcanvas => {
        offcanvas.classList.remove('show');
        offcanvas.style.visibility = 'hidden';
    });
    
    // 5. Chiudi tutti i dropdown aperti
    const dropdowns = document.querySelectorAll('.dropdown-menu.show');
    dropdowns.forEach(dropdown => dropdown.classList.remove('show'));
});

// Import dinamico di tutte le pagine
const pages = import.meta.glob('./Pages/**/*.jsx');

const resolvePage = async (name) => {
    console.log('🔍 Resolving page:', name);
    
    const path = Object.keys(pages).find((key) =>
        key.endsWith(`${name}.jsx`)
    );
    
    if (!path) {
        console.error(`❌ Pagina "${name}" non trovata!`);
        // Fallback a pagina di errore
        const module = await pages['./Pages/Error/404.jsx']();
        return module.default;
    }
    
    try {
        const module = await pages[path]();
        console.log(`✅ Pagina "${name}" caricata`);
        return module.default;
    } catch (error) {
        console.error(`❌ Errore caricamento pagina "${name}":`, error);
        // Fallback
        const module = await pages['./Pages/Auth/Login.jsx']();
        return module.default;
    }
};

createInertiaApp({
    title: (title) => {
        const fullTitle = title ? `${title} - Methe Resort` : 'Methe Resort';
        return fullTitle;
    },
    resolve: (name) => resolvePage(name),
    setup({ el, App, props }) {
        console.log('🎬 Setup Inertia App con props:', {
            component: props.component,
            url: props.url,
            version: props.version,
            props: props.props ? Object.keys(props.props) : 'no props'
        });
        
        // 🔴 FORZA il CSRF token nei props se mancante
        if (!props.props) {
            props.props = {};
        }
        
        if (!props.props.csrfToken) {
            props.props.csrfToken = window.csrfToken;
        }
        
        // 🔴 Aggiungi dati di debug
        props.props._debug = {
            url: window.location.href,
            csrfFound: !!window.csrfToken,
            timestamp: new Date().toISOString()
        };
        
        createRoot(el).render(<App {...props} />);
    },
    progress: { 
        color: '#4B5563',
        showSpinner: true,
    },
});

// Log iniziale per debug
console.log('🟢 Inertia App inizializzata con CSRF:', window.csrfToken?.substring(0, 20) + '...');

// Utility per debug in console
window.debugAuth = () => {
    fetch('/api/user')
        .then(res => res.json())
        .then(data => {
            console.log('🔍 Auth debug:', data);
            return data;
        })
        .catch(err => {
            console.log('🔍 Auth debug - Error:', err);
            return { error: err.message };
        });
};

window.debugCSRF = () => {
    const token = document.querySelector('meta[name="csrf-token"]')?.content;
    console.log('🔐 CSRF Debug:', {
        metaTag: token ? 'Presente' : 'Mancante',
        tokenLength: token?.length || 0,
        windowCsrf: window.csrfToken || 'Mancante',
        laravelCsrf: window.Laravel?.csrfToken || 'Mancante',
        axiosHeader: window.axios?.defaults?.headers?.common['X-CSRF-TOKEN'] || 'Non impostato'
    });
    return token;
};