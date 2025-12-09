import { defineConfig } from "vite";
import laravel from "laravel-vite-plugin";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
    plugins: [
        laravel({
            input: ["resources/js/app.jsx"],
            refresh: true,
            manifest: true,
            publicDirectory: "public",
            // ✅ Specifica il manifest
            manifestFileName: "manifest.json",
        }),
        react(),
    ],
    build: {
        outDir: "public/build",
        emptyOutDir: true,
        manifest: true,
    },
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "resources/js"),
        },
    },
});
