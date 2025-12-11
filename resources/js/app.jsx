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


// =========================
//  IMPORT CSS & BOOTSTRAP
// =========================

// CSS personalizzato
import '../css/app.css';

// CSS Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';

// JS Bootstrap (bundle con Popper incluso)
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// Bootstrap Icons
import 'bootstrap-icons/font/bootstrap-icons.css';


// =========================
//  INERTIA + REACT
// =========================

import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';

// Utility per import dinamico
const pages = import.meta.glob('./Pages/**/*.jsx', {
    eager: true,
});

// =========================
//  CREATE INERTIA APP
// =========================

createInertiaApp({
    title: (title) => (title ? `${title} | Methe Resort` : 'Methe Resort'),

    resolve: (name) => {
        // Cerca la pagina nella cartella Pages
        return pages[`./Pages/${name}.jsx`];
    },

    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },

    progress: {
        color: '#4B5563', // grigio elegante
        showSpinner: true,
    },
});
