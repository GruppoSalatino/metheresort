import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/js/app.jsx', 'resources/css/app.css'],
            refresh: true,
            buildDirectory: 'build', // tutti i build vanno in public/build
        }),
        react(),
    ],
    build: {
        outDir: 'public/build',  
        emptyOutDir: true,       
    },
    server: {
        host: '127.0.0.1', 
        port: 5173,
    }
});
