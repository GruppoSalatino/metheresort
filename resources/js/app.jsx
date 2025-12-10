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

// Importa tutte le pagine React
import Welcome from './Pages/Welcome';
import Malvasia from './Pages/Villette/Malvasia';
import Minutolo from './Pages/Villette/Minutolo';
import Verdeca from './Pages/Villette/Verdeca';
import Negroamaro from './Pages/Villette/Negroamaro';
import Primitivo from './Pages/Villette/Primitivo';
// import Ristorante from './Pages/Servizi/Ristorante';
// import Eventi from './Pages/Servizi/Eventi';
// import ResortSpa from './Pages/Servizi/ResortSpa';
// import Contatti from './Pages/Contatti';
// import FAQ from './Pages/FAQ';

const pages = {
    Welcome,
    // Villette
    'Villette/Malvasia': Malvasia,
    'Villette/Minutolo': Minutolo,
    'Villette/Verdeca': Verdeca,
    'Villette/Negroamaro': Negroamaro,
    'Villette/Primitivo': Primitivo,
    // Servizi
    // 'Servizi/Ristorante': Ristorante,
    // 'Servizi/Eventi': Eventi,
    // 'Servizi/ResortSpa': ResortSpa,
    // Altre pagine
    // Contatti,
    // FAQ,
};

createInertiaApp({
    title: (title) => (title ? `${title}` : 'Methe Resort'),
    resolve: (name) => {
        // Controlla se il nome della pagina esiste nell'oggetto
        if (pages[name]) {
            return pages[name];
        }
        
        // Se non trova, prova con la struttura a path
        const parts = name.split('/');
        if (parts.length === 2 && pages[name]) {
            return pages[name];
        }
        
        // Fallback: mostra un errore o una pagina 404
        console.error(`Pagina non trovata: ${name}`);
        return pages.Welcome;
    },
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
    progress: { color: '#4B5563' },
});