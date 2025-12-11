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


// app.jsx
// CSS personalizzato
import '../css/app.css';

// CSS Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';

// JS Bootstrap (bundle con Popper incluso)
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// Bootstrap Icons
import 'bootstrap-icons/font/bootstrap-icons.css';

import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';

// ----------------------------------------------------
// Import dinamico di tutte le pagine usando import.meta.glob
// ----------------------------------------------------
const pages = import.meta.glob('./Pages/**/*.jsx'); // prende tutte le pagine

async function resolvePage(name) {
    const path = `./Pages/${name}.jsx`;
    const loader = pages[path];

    if (!loader) {
        throw new Error(`Pagina ${name} non trovata. Controlla il percorso e il nome.`);
    }

    const module = await loader();
    return module.default;
}

// ----------------------------------------------------
// Creazione dell'app Inertia
// ----------------------------------------------------
createInertiaApp({
    title: (title) => (title ? `${title}` : 'Methe Resort'),
    resolve: resolvePage,
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
    progress: { color: '#4B5563' },
});


