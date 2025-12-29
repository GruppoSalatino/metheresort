// import '../css/app.css';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';
// import 'bootstrap-icons/font/bootstrap-icons.css';
// import 'react-toastify/dist/ReactToastify.css';
// import '@fortawesome/fontawesome-free/css/all.min.css'

// import { createRoot } from 'react-dom/client';
// import { createInertiaApp, router } from '@inertiajs/react';

// // Import dinamico di tutte le pagine
// const pages = import.meta.glob('./Pages/**/*.jsx');

// const resolvePage = async (name) => {
//     const path = Object.keys(pages).find((key) => key.endsWith(`${name}.jsx`));
//     if (!path) throw new Error(`Pagina "${name}" non trovata!`);
//     const module = await pages[path]();
//     return module.default;
// };

// createInertiaApp({
//     title: (title) => (title ? `${title}` : 'Methe Resort'),
//     resolve: (name) => resolvePage(name),
//     setup({ el, App, props }) {
//         createRoot(el).render(<App {...props} />);
//     },
//     progress: { color: '#4B5563' },
// });


import '../css/app.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'react-toastify/dist/ReactToastify.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

import { createRoot } from 'react-dom/client';
import { createInertiaApp, router } from '@inertiajs/react';

// Import dinamico di tutte le pagine
const pages = import.meta.glob('./Pages/**/*.jsx');

// Cache per stili già caricati
const loadedCSS = new Set();

// Funzione per rimuovere CSS specifici delle pagine
const cleanupPageCSS = () => {
  // Rimuovi tutti i tag <style> che iniziano con vite
  document.querySelectorAll('style').forEach(style => {
    if (style.getAttribute('data-vite-dev-id')?.includes('Pages/')) {
      style.remove();
    }
  });
  
  // Rimuovi i link CSS importati dalle pagine
  document.querySelectorAll('link[rel="stylesheet"]').forEach(link => {
    if (link.href.includes('Pages/') || link.href.includes('.css?')) {
      link.remove();
    }
  });
};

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
    // Cleanup CSS prima di ogni navigazione
    router.on('navigate', cleanupPageCSS);
    
    createRoot(el).render(<App {...props} />);
  },
  progress: { color: '#4B5563' },
});