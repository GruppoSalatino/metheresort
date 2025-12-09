import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [
    laravel({
      input: ['resources/js/app.jsx'], // Punto d’ingresso principale
      refresh: true,                   // Hot reload automatico
      buildDirectory: 'build',         // Specifica la cartella dentro public
    }),
    react(),
  ],
  build: {
    outDir: 'public/build',            // Cartella di output finale
    emptyOutDir: true,                 // Pulizia automatica della cartella build
    assetsDir: 'assets',               // Sottocartella per js/css/img/font
    rollupOptions: {
      input: path.resolve(__dirname, 'resources/js/app.jsx'),
      output: {
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
  },
  base: '/build/',                           // Assicura che tutti i percorsi siano dalla root del dominio
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'resources/js'),
    },
  },
});
