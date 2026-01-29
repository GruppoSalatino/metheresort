<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <!-- 🔴 CSRF TOKEN -->
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <!-- 🔒 NO CACHE (ok per test) -->
    <meta http-equiv="Cache-Control" content="no-store, no-cache, must-revalidate">
    <meta http-equiv="Pragma" content="no-cache">
    <meta http-equiv="Expires" content="0">

    <!-- 🚫 BLOCCO INDICIZZAZIONE (SITO DI TEST) -->
    <meta name="robots" content="noindex, nofollow">
    <meta name="googlebot" content="noindex, nofollow">

    <!-- 🏷️ SEO BASE -->
    <title inertia>Methe Resort – Test Environment</title>
    <meta name="description" content="Ambiente di test del sito Methe Resort. Contenuti non destinati all’indicizzazione sui motori di ricerca.">

    <!-- 🌍 CANONICAL -->
    <link rel="canonical" href="http://metheresort.it">

    <!-- 🖼️ FAVICON -->
    <link rel="shortcut icon" href="{{ asset('images/favicon.png') }}" type="image/x-icon">

    <!-- 📱 OPEN GRAPH (Facebook, WhatsApp, LinkedIn) -->
    <meta property="og:title" content="Methe Resort">
    <meta property="og:description" content="Luxury Resort – ambiente di test del sito ufficiale.">
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://metheresort.it">
    <meta property="og:image" content="{{ asset('images/og-image.jpg') }}">

    <!-- 🐦 TWITTER CARD -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="Methe Resort">
    <meta name="twitter:description" content="Luxury Resort – ambiente di test.">
    <meta name="twitter:image" content="{{ asset('images/og-image.jpg') }}">

    <!-- 🔤 FONTS -->
    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />

    <!-- ⚙️ LARAVEL GLOBALS -->
    <script>
        window.Laravel = {!! json_encode([
            'csrfToken' => csrf_token(),
        ]) !!};
    </script>

    <!-- ⚡ INERTIA + VITE -->
    @routes
    @viteReactRefresh
    @vite(['resources/js/app.jsx', 'resources/css/app.css'])
    @inertiaHead
</head>
