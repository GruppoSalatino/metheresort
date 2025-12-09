import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [
        laravel({
            input: [
                'resources/js/app.jsx',
                'resources/js/Pages/Welcome.jsx', // aggiungi tutte le pagine principali
                // oppure usa glob import se Vite lo supporta
            ],
            refresh: true,
        }),
        react(),
    ],
});
