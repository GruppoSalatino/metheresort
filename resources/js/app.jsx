// // CSS globali prima di tutto
// import '../css/app.css';
// import 'bootstrap/dist/css/bootstrap.min.css';
// // JS Bootstrap (Popper incluso)
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';
// import 'bootstrap-icons/font/bootstrap-icons.css';

// import { createRoot } from 'react-dom/client';
// import { createInertiaApp } from '@inertiajs/react';

// // Import dinamico di tutte le pagine
// const pages = import.meta.glob('./Pages/**/*.jsx');

// // Resolver dinamico
// const resolvePage = async (name) => {
//   const path = Object.keys(pages).find((key) =>
//     key.endsWith(`${name}.jsx`)
//   );
//   if (!path) throw new Error(`Pagina "${name}" non trovata!`);
//   const module = await pages[path]();
//   return module.default;
// };

// createInertiaApp({
//   title: (title) => (title ? `${title}` : 'Methe Resort'),
//   resolve: (name) => resolvePage(name),
//   setup({ el, App, props }) {
//     createRoot(el).render(<App {...props} />);
//   },
//   progress: { color: '#4B5563' },
// });

// CSS globali prima di tutto
import '../css/app.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';

import { createRoot } from 'react-dom/client';
import { createInertiaApp, router } from '@inertiajs/react';

// 🔴 FIX iOS Safari + Inertia + Bootstrap
router.on('finish', () => {
    document.body.style.overflow = '';
    document.body.classList.remove('offcanvas-open');

    document
        .querySelectorAll('.modal-backdrop, .offcanvas-backdrop')
        .forEach(el => el.remove());

    document
        .querySelectorAll('.offcanvas.show')
        .forEach(el => el.classList.remove('show'));
});

// Import dinamico di tutte le pagine
const pages = import.meta.glob('./Pages/**/*.jsx');

// Resolver dinamico
const resolvePage = async (name) => {
    const path = Object.keys(pages).find((key) =>
        key.endsWith(`${name}.jsx`)
    );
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
