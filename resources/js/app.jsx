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
// Funzione di risoluzione dinamica sicura
// ----------------------------------------------------
// NOTA: importa solo il componente React, senza toccare
// i file hashati generati da Vite. Vite gestisce la build.
async function resolvePage(name) {
    try {
        const page = await import(`./Pages/${name}.jsx`);
        if (!page || !page.default) {
            throw new Error(`Il componente ${name} non ha un default export!`);
        }
        return page.default;
    } catch (e) {
        console.error(`Errore caricando la pagina ${name}:`, e);
        throw e;
    }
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
    progress: {
        color: '#4B5563',
    },
});

