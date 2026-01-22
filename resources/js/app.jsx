// import '../css/app.css';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';
// import 'bootstrap-icons/font/bootstrap-icons.css';
// import 'react-toastify/dist/ReactToastify.css';
// import '@fortawesome/fontawesome-free/css/all.min.css'

// import { createRoot } from 'react-dom/client';
// import { createInertiaApp } from '@inertiajs/react';
// import ReactGA from 'react-ga4';

// // Import dinamico di tutte le pagine
// const pages = import.meta.glob('./Pages/**/*.jsx');

// const resolvePage = async (name) => {
//     const path = Object.keys(pages).find((key) => key.endsWith(`${name}.jsx`));
//     if (!path) throw new Error(`Pagina "${name}" non trovata!`);
//     const module = await pages[path]();
//     return module.default;
// };


// // ID GA4
// const GA_ID = "G-78FL2822XF"; // sostituisci con la tua chiave GA4

// createInertiaApp({
//     title: (title) => (title ? `${title}` : 'Methe Resort'),
//     resolve: (name) => resolvePage(name),
//     setup({ el, App, props }) {
//         // Inizializza GA
//         if (!window.gaInitialized) {
//             ReactGA.initialize(GA_ID, { gaOptions: { anonymize_ip: true } });
//             window.gaInitialized = true;
//         }

//         // Traccia la prima pagina
//         ReactGA.send({ hitType: "pageview", page: window.location.pathname });

//         // Ogni volta che cambia pagina con Inertia
//         props.initialPage && props.initialPage.url && window.addEventListener('popstate', () => {
//             ReactGA.send({ hitType: "pageview", page: window.location.pathname });
//         });

//         createRoot(el).render(<App {...props} />);
//     },
//     progress: { color: '#4B5563' },
// });


import '../css/app.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'react-toastify/dist/ReactToastify.css';
import '@fortawesome/fontawesome-free/css/all.min.css'

import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';
import ReactGA from 'react-ga4';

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

createInertiaApp({
    title: (title) => (title ? `${title}` : 'Methe Resort'),
    resolve: (name) => resolvePage(name),
    setup({ el, App, props }) {
        // Inizializza GA
        if (!window.gaInitialized) {
            ReactGA.initialize(GA_ID, { gaOptions: { anonymize_ip: true } });
            window.gaInitialized = true;
        }

        // Traccia la prima pagina
        ReactGA.send({ hitType: "pageview", page: window.location.pathname });

        // Traccia cambi di pagina con Inertia
        const history = window.history;
        const originalPushState = history.pushState;
        const originalReplaceState = history.replaceState;

        history.pushState = function(...args) {
            originalPushState.apply(this, args);
            ReactGA.send({ hitType: "pageview", page: window.location.pathname });
        };

        history.replaceState = function(...args) {
            originalReplaceState.apply(this, args);
            ReactGA.send({ hitType: "pageview", page: window.location.pathname });
        };

        createRoot(el).render(<App {...props} />);
    },
    progress: { color: '#4B5563' },
});