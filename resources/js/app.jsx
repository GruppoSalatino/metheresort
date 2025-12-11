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

// importa tutte le pagine React qui
import Welcome from './Pages/Welcome';
import Malvasia from './Pages/Villette/Malvasia';
// ... altre pagine

const pages = { Welcome, Malvasia /* ... */ };

createInertiaApp({
    title: (title) => (title ? `${title}` : 'Methe Resort'),
    resolve: (name) => pages[name],
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
    progress: { color: '#4B5563' },
});

// // importa prima i CSS globali
// import "../css/app.css";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "bootstrap/dist/js/bootstrap.bundle.min.js";
// import "bootstrap-icons/font/bootstrap-icons.css";

// // import { createInertiaApp } from '@inertiajs/react';
// // import { createRoot } from 'react-dom/client';

// // import dinamico
// const pages = import.meta.glob("./Pages/**/*.jsx", { eager: true });

// // map per accedere facilmente
// const resolvedPages = {};
// for (const path in pages) {
//   const name = path.match(/\.\/Pages\/(.+)\.jsx$/)[1];
//   resolvedPages[name] = pages[path].default;
// }

// createInertiaApp({
//   title: (title) => (title ? `${title}` : "Methe Resort"),
//   resolve: (name) => resolvedPages[name],
//   setup({ el, App, props }) {
//     createRoot(el).render(<App {...props} />);
//   },
//   progress: { color: "#4B5563" },
// });

