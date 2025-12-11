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


// CSS custom
import '../css/app.css';
// CSS Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';
// JS Bootstrap (bundle con Popper incluso)
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
// Bootstrap Icons
import 'bootstrap-icons/font/bootstrap-icons.css';

import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';

createInertiaApp({
    title: (title) => (title ? `${title}` : 'Methe Resort'),

    resolve: (name) => {
        return import(`./Pages/${name}.jsx`)
            .then(module => module.default)
            .catch((err) => {
                console.error(`❌ Pagina non trovata: ./Pages/${name}.jsx`);
                throw err;
            });
    },

    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },

    progress: { color: '#4B5563' },
});

