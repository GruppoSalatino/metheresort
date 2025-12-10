// // CSS custom
// import '../css/app.css';
// // CSS Bootstrap
// import 'bootstrap/dist/css/bootstrap.min.css';
// // JS Bootstrap (bundle con Popper incluso)
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';
// // Bootstrap Icons
// import 'bootstrap-icons/font/bootstrap-icons.css';

// import { createInertiaApp } from '@inertiajs/react';
// import { createRoot } from 'react-dom/client';

// // importa tutte le pagine React qui
// import Welcome from './Pages/Welcome';
// import Malvasia from './Pages/Villette/Malvasia';
// // ... altre pagine

// const pages = { Welcome, Malvasia /* ... */ };

// createInertiaApp({
//     title: (title) => (title ? `${title}` : 'Methe Resort'),
//     resolve: (name) => pages[name],
//     setup({ el, App, props }) {
//         createRoot(el).render(<App {...props} />);
//     },
//     progress: { color: '#4B5563' },
// });

// resources/js/app.jsx
import '../css/app.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';

import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';

createInertiaApp({
    title: (title) => `${title} - Methe Resort`,
    resolve: (name) => {
        const pages = import.meta.glob('./Pages/**/*.jsx', { eager: true });
        const path = `./Pages/${name}.jsx`;
        
        if (pages[path]) {
            return pages[path];
        }
        
        // Fallback per nomi con slash
        const alternativePath = `./Pages/${name.replace('.', '/')}.jsx`;
        if (pages[alternativePath]) {
            return pages[alternativePath];
        }
        
        console.error(`Pagina non trovata: ${name}`);
        return pages['./Pages/Welcome.jsx'];
    },
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
    progress: { color: '#4B5563' },
});