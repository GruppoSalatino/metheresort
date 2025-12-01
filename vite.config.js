import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';

export default defineConfig({
    plugins: [
        laravel({
            input: [
                'resources/js/app.js',   // qui includi tutto
                'resources/css/Navbar.css',
                'resources/css/Hero.css',
                'resources/css/About.css'
            ],
            refresh: true,
        }),
    ],
});
