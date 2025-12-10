import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import ziggy from 'ziggy';

export default defineConfig({
    plugins: [
        laravel({
            input: 'resources/js/app.jsx', // basta il singolo entrypoint
            refresh: true,
        }),
        react(),
        ziggy(),
    ],
});
