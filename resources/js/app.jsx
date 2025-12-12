// ! VECCHIA VERSIONE (NON FUNZIONANTE)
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
// import Minutolo from './Pages/Villette/Minutolo';
// import Verdeca from './Pages/Villette/Verdeca';
// import Negroamaro from './Pages/Villette/Negroamaro';
// import Primitivo from './Pages/Villette/Primitivo';

// const pages = {
//     Welcome,
//     Malvasia,
//     Minutolo,
//     Verdeca,
//     Negroamaro,
//     Primitivo,
// };

// createInertiaApp({
//     title: (title) => (title ? `${title}` : 'Methe Resort'),
//     resolve: (name) => pages[name],
//     setup({ el, App, props }) {
//         createRoot(el).render(<App {...props} />);
//     },
//     progress: { color: '#4B5563' },
// });

// CSS globali prima di tutto
import '../css/app.css';
import 'bootstrap/dist/css/bootstrap.min.css';
// JS Bootstrap (Popper incluso)
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';

import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';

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
