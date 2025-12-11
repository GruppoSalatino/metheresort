// CSS globali prima di tutto
import "../css/app.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";

import { createInertiaApp } from "@inertiajs/react";
import { createRoot } from "react-dom/client";

// Glob per importare tutti i componenti
const pagesGlob = import.meta.glob("./Pages/**/*.jsx", { eager: true });

// Mappa finale dei componenti
const pages = {};

// Import statico dei componenti principali (per sicurezza, stile Bootstrap)
import Welcome from './Pages/Welcome';
import Malvasia from './Pages/Villette/Malvasia';
pages.Welcome = Welcome;
pages.Malvasia = Malvasia;

// Aggiunge tutti gli altri componenti dinamicamente dal glob
for (const path in pagesGlob) {
  const name = path.match(/\.\/Pages\/(.+)\.jsx$/)[1]; // estrae il nome del componente
  pages[name] = pagesGlob[path].default; // prende la default export
}

createInertiaApp({
  title: (title) => (title ? `${title}` : "Methe Resort"),
  resolve: (name) => pages[name], // usa la mappa combinata
  setup({ el, App, props }) {
    createRoot(el).render(<App {...props} />);
  },
  progress: { color: "#4B5563" },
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

