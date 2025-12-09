<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Percorso del Vite Manifest
    |--------------------------------------------------------------------------
    |
    | Laravel userà questo percorso per trovare il manifest Vite. Di default
    | Laravel cerca in "public/build/manifest.json", ma con le versioni recenti
    | di laravel-vite-plugin, il manifest viene generato in ".vite/manifest.json".
    |
    */
    'manifest_path' => public_path('build/.vite/manifest.json'),
];
