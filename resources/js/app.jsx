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
import { createContext, useContext } from 'react';

// 🔴 CONTEXT per gestire usePage() in modo sicuro
const PageContext = createContext();

// Hook personalizzato sicuro per usePage
export function useSafePage() {
  const context = useContext(PageContext);
  if (!context) {
    console.warn('useSafePage chiamato fuori da PageContext');
    return { props: { errors: {}, auth: {} } };
  }
  return context;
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

// Debug router
router.on('start', (event) => {
  console.log('🚀 Inertia start:', event.detail.visit.url);
});

router.on('progress', (event) => {
  console.log('📊 Inertia progress:', event.detail.progress.percentage + '%');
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
        throw new Error(`Pagina "${name}" non trovata!`);
    }
    
    try {
        const module = await pages[path]();
        console.log(`✅ Pagina "${name}" caricata`);
        return module.default;
    } catch (error) {
        console.error(`❌ Errore caricamento pagina "${name}":`, error);
        throw error;
    }
};

createInertiaApp({
    title: (title) => {
        const fullTitle = title ? `${title} - Methe Resort` : 'Methe Resort';
        console.log('📝 Title update:', fullTitle);
        return fullTitle;
    },
    resolve: (name) => resolvePage(name),
    setup({ el, App, props }) {
        console.log('🎬 Setup Inertia App:', {
            component: props.component,
            url: props.url,
            version: props.version,
            props: Object.keys(props.props || {})
        });
        
        // Verifica se ci sono errori nei props
        if (props.props && props.props.errors) {
            console.log('⚠️  Errors in initial props:', props.props.errors);
        }
        
        // Wrapper per il componente App per fornire il context
        const AppWrapper = (appProps) => (
            <PageContext.Provider value={appProps}>
                <App {...appProps} />
            </PageContext.Provider>
        );
        
        createRoot(el).render(<AppWrapper {...props} />);
    },
    progress: { 
        color: '#4B5563',
        showSpinner: true,
        includeCSS: true,
    },
});

// Log iniziale per debug
console.log('🟢 Inertia App inizializzata');
console.log('🌐 URL corrente:', window.location.href);
console.log('🔐 CSRF Token:', document.querySelector('meta[name="csrf-token"]')?.content || 'Non trovato');
console.log('🍪 Cookies:', document.cookie || 'Nessun cookie');

// Utility per debug in console
window.debugAuth = () => {
    fetch('/api/user')
        .then(res => res.json())
        .then(data => console.log('🔍 Auth debug:', data))
        .catch(err => console.log('🔍 Auth debug - Not logged:', err));
};

window.debugSession = () => {
    console.log('🔍 Session debug:', {
        pathname: window.location.pathname,
        cookies: document.cookie,
        inertiaProps: window.inertiaProps || 'Not available'
    });
};

// Aggiungi ai componenti React (opzionale)
window.inertiaDebug = {
    getProps: () => {
        const script = document.querySelector('script[data-page]');
        if (script) {
            try {
                return JSON.parse(script.dataset.page);
            } catch (e) {
                console.error('Errore parsing data-page:', e);
                return null;
            }
        }
        return null;
    }
};