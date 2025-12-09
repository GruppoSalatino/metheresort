import '../css/app.css';

import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';

// importa tutte le pagine React qui
import Welcome from './Pages/Welcome';
import Malvasia from './Pages/Villette/Malvasia';
// ... altre pagine

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';

const pages = { Welcome, Malvasia /* ... */ };

createInertiaApp({
    title: (title) => (title ? `${title}` : 'Methe Resort'),
    resolve: (name) => pages[name],
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
    progress: { color: '#4B5563' },
});
