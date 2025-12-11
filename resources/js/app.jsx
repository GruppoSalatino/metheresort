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
// Pagine Villette
import Malvasia from './Pages/Villette/Malvasia';
import Minutolo from './Pages/Villette/Minutolo';
import Verdeca from './Pages/Villette/Verdeca';
import Negroamaro from './Pages/Villette/Negroamaro';
import Primitivo from './Pages/Villette/Primitivo';
// Pagine Servizi
import Ristorante from './Pages/Servizi/Ristorante';
import Eventi from './Pages/Servizi/Eventi';
import ResortSpa from './Pages/Servizi/ResortSpa';
// Altre pagine
import Contatti from './Pages/Contatti';
import FAQ from './Pages/FAQ';

// Mappatura di tutte le pagine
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
    'FAQ': FAQ
};

createInertiaApp({
    title: (title) => (title ? `${title}` : 'Methe Resort'),
    resolve: (name) => pages[name],
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
    progress: { color: '#4B5563' },
});