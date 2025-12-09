import { defineConfig } from "vite";
import laravel from "laravel-vite-plugin";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
    plugins: [
        laravel({
            input: ["resources/js/app.jsx"],
            refresh: true,
            manifest: true, // crea il manifest
            publicDirectory: "public", // assicura che sia nella cartella giusta
        }),
        react(),
    ],
    build: {
        outDir: "public/build",
        emptyOutDir: true,
        manifest: true, // essenziale!
    },
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "resources/js"),
        },
    },
});
