import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/js/app.jsx', 'resources/css/app.css'],
            refresh: true,
            buildDirectory: 'build', // <- forza il manifest in public/build
        }),
        react(),
    ],
    build: {
        outDir: 'public/build',  // <- qui metti tutto in public/build
        emptyOutDir: true,       // <- pulisce la cartella prima di build
    },
});
