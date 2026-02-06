<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        
        <!-- 🔴 SEO META TAGS -->
        <!-- Title già presente - importante per SEO -->
        <title inertia>{{ config('app.name', 'Methe Resort') }}</title>
        
        <!-- Meta Description (sostituisci con la descrizione del tuo resort) -->
        <meta name="description" content="Scopri il Methe Resort, un'esperienza di lusso unica nel cuore della natura. Prenota la tua vacanza da sogno con spa, ristoranti gourmet e attività esclusive.">
        
        <!-- Keywords (opzionale ma utile) -->
        <meta name="keywords" content="resort di lusso, vacanze, spa, hotel 5 stelle, luna di miele, weekend romantico, methe resort">
        
        <!-- Open Graph per social media -->
        <meta property="og:title" content="{{ config('app.name', 'Methe Resort') }}">
        <meta property="og:description" content="Scopri il Methe Resort, un'esperienza di lusso unica nel cuore della natura.">
        <meta property="og:type" content="website">
        <meta property="og:url" content="{{ url()->current() }}">
        <meta property="og:image" content="{{ asset('images/og-image.jpg') }}">
        <meta property="og:site_name" content="{{ config('app.name', 'Methe Resort') }}">
        <meta property="og:locale" content="{{ str_replace('_', '-', app()->getLocale()) }}">
        
        <!-- Twitter Card -->
        <meta name="twitter:card" content="summary_large_image">
        <meta name="twitter:title" content="{{ config('app.name', 'Methe Resort') }}">
        <meta name="twitter:description" content="Scopri il Methe Resort, un'esperienza di lusso unica nel cuore della natura.">
        <meta name="twitter:image" content="{{ asset('images/twitter-image.jpg') }}">
        
        <!-- Canonical URL (importante per evitare contenuti duplicati) -->
        <link rel="canonical" href="{{ url()->current() }}">
        
        <!-- Robots -->
        <meta name="robots" content="index, follow">
        
        <!-- Author -->
        <meta name="author" content="{{ config('app.name', 'Methe Resort') }}">
        
        <!-- Geo Tags (se applicabile per hotel/resort) -->
        <meta name="geo.region" content="IT-XX"> <!-- Sostituisci con la tua regione -->
        <meta name="geo.placename" content="Nome Città">
        <meta name="geo.position" content="latitudine;longitudine">
        <meta name="ICBM" content="latitudine, longitudine">
        
        <!-- 🔴 CSRF TOKEN OBBLIGATORIO -->
        <meta name="csrf-token" content="{{ csrf_token() }}">
        <meta http-equiv="Cache-Control" content="no-store, no-cache, must-revalidate">
        <meta http-equiv="Pragma" content="no-cache">
        <meta http-equiv="Expires" content="0">
        
        <!-- Favicon -->
        <link rel="shortcut icon" href="{{ asset('images/favicon.png') }}" type="image/x-icon">
        
        <!-- Schema.org JSON-LD (molto importante per hotel/resort) -->
        <script type="application/ld+json">
        {
            "@context": "https://schema.org",
            "@type": "Hotel",
            "name": "{{ config('app.name', 'Methe Resort') }}",
            "description": "Resort di lusso con spa, ristoranti gourmet e sistemazioni esclusive",
            "url": "{{ url('/') }}",
            "address": {
                "@type": "PostalAddress",
                "streetAddress": "Via Esempio, 123",
                "addressLocality": "Città",
                "postalCode": "CAP",
                "addressCountry": "IT"
            },
            "telephone": "+39-0123-456789",
            "email": "info@metheresort.com",
            "priceRange": "€€€€",
            "starRating": {
                "@type": "Rating",
                "ratingValue": "5"
            },
            "amenityFeature": [
                "Spa",
                "Piscina",
                "Ristorante",
                "WiFi gratuito",
                "Parcheggio"
            ],
            "image": "{{ asset('images/og-image.jpg') }}",
            "geo": {
                "@type": "GeoCoordinates",
                "latitude": "latitudine",
                "longitude": "longitudine"
            }
        }
        </script>
        
        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />

        <!-- Scripts -->
        <!-- Laravel CSRF per JavaScript -->
        <script>
            window.Laravel = {!! json_encode([
                'csrfToken' => csrf_token(),
            ]) !!};
        </script>
        
        @routes
        @viteReactRefresh
        @vite(['resources/js/app.jsx', 'resources/css/app.css'])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        @inertia
    </body>
</html>