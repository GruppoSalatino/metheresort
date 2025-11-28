import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';

export default defineConfig({
    plugins: [
        laravel({
            input: [
                'resources/css/Navbar.css',
                'resources/css/Hero.css',
                'resources/css/About.css',
                'resources/js/app.js'
            ],
            refresh: true,
        }),
    ],
});
