import '../css/app.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'react-toastify/dist/ReactToastify.css';
import '@fortawesome/fontawesome-free/css/all.min.css'

import { createRoot } from 'react-dom/client';
import { createInertiaApp, router } from '@inertiajs/react';

// Import dinamico di tutte le pagine
const pages = import.meta.glob('./Pages/**/*.jsx');

const resolvePage = async (name) => {
    const path = Object.keys(pages).find((key) => key.endsWith(`${name}.jsx`));
    if (!path) throw new Error(`Pagina "${name}" non trovata!`);
    const module = await pages[path]();
    return module.default;
};

createInertiaApp({
    title: (title) => (title ? `${title}` : 'Methe Resort'),
    resolve: (name) => resolvePage(name),
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
    progress: { color: '#4B5563' },
});
