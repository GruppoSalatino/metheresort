import './bootstrap';
import '../css/app.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';

import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';

// Importa TUTTE le pagine
import Welcome from './Pages/Welcome';
import Malvasia from './Pages/Villette/Malvasia';
import Minutolo from './Pages/Villette/Minutolo';
import Verdeca from './Pages/Villette/Verdeca';
import Negroamaro from './Pages/Villette/Negroamaro';
import Primitivo from './Pages/Villette/Primitivo';
import Ristorante from './Pages/Servizi/Ristorante';
import Eventi from './Pages/Servizi/Eventi';
import ResortSpa from './Pages/Servizi/ResortSpa';
import Contatti from './Pages/Contatti';
import FAQ from './Pages/FAQ';

const pages = {
    'Welcome': Welcome,
    'Villette/Malvasia': Malvasia,
    'Villette/Minutolo': Minutolo,
    'Villette/Verdeca': Verdeca,
    'Villette/Negroamaro': Negroamaro,
    'Villette/Primitivo': Primitivo,
    'Servizi/Ristorante': Ristorante,
    'Servizi/Eventi': Eventi,
    'Servizi/ResortSpa': ResortSpa,
    'Contatti': Contatti,
    'FAQ': FAQ,
};

createInertiaApp({
    title: (title) => (title ? `${title} - Methe Resort` : 'Methe Resort'),
    resolve: (name) => {
        const page = pages[name];
        if (!page) {
            throw new Error(`Page ${name} not found. Available: ${Object.keys(pages).join(', ')}`);
        }
        return page;
    },
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
    progress: { color: '#4B5563' },
});