<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        
        <!-- 🔴 CSRF TOKEN OBBLIGATORIO -->
        <meta name="csrf-token" content="{{ csrf_token() }}">
        
        <!-- 🔵 META TAG SEO PROFESSIONALI -->
        <title>{{ config('app.name', 'Methe Resort') }}</title>
        
        <!-- Meta Description -->
        <meta name="description" content="Scopri il Methe Resort, un esclusivo luxury resort in Italia. Camere di design, spa benessere, ristorante gourmet e piscine panoramiche per una vacanza indimenticabile.">
        
        <!-- Meta Keywords -->
        <meta name="keywords" content="resort lusso Italia, hotel 5 stelle, vacanze benessere, spa luxury, ristorante gourmet, piscina panoramica, wedding resort, Methe Resort">
        
        <!-- Author -->
        <meta name="author" content="Methe Resort">
        
        <!-- Robots -->
        <meta name="robots" content="index, follow">
        <meta name="googlebot" content="index, follow">
        
        <!-- Language -->
        <meta name="language" content="Italian">
        <meta name="geo.region" content="IT">
        <meta name="geo.placename" content="{{ config('app.city', 'Località') }}">
        
        <!-- 🔵 OPEN GRAPH / FACEBOOK -->
        <meta property="og:type" content="website">
        <meta property="og:url" content="{{ url()->current() }}">
        <meta property="og:title" content="{{ config('app.name', 'Methe Resort') }} - Luxury Resort in Italia">
        <meta property="og:description" content="Scopri il lusso e il relax del Methe Resort. Camere esclusive, spa, piscine e ristorante gourmet in una location da sogno.">
        <meta property="og:image" content="{{ asset('images/og-image-resort.jpg') }}">
        <meta property="og:image:width" content="1200">
        <meta property="og:image:height" content="630">
        <meta property="og:site_name" content="{{ config('app.name', 'Methe Resort') }}">
        <meta property="og:locale" content="it_IT">
        
        <!-- 🔵 TWITTER CARD -->
        <meta name="twitter:card" content="summary_large_image">
        <meta name="twitter:site" content="@metheresort">
        <meta name="twitter:creator" content="@metheresort">
        <meta name="twitter:title" content="{{ config('app.name', 'Methe Resort') }} - Luxury Resort">
        <meta name="twitter:description" content="Il massimo del lusso e del relax in Italia. Scopri il Methe Resort.">
        <meta name="twitter:image" content="{{ asset('images/twitter-card-resort.jpg') }}">
        
        <!-- 🔵 VERIFICA PROPRIETÀ -->
        {{-- <meta name="google-site-verification" content="YOUR_GOOGLE_VERIFICATION_CODE"> --}}
        {{-- <meta name="msvalidate.01" content="YOUR_BING_VERIFICATION_CODE"> --}}
        
        <!-- 🔵 CANONICAL URL -->
        <link rel="canonical" href="{{ url()->current() }}">
        
        <!-- 🔵 HREFLANG - Versioni linguistiche -->
        @if(config('app.multilingual', false))
            <link rel="alternate" href="{{ url('/it') }}" hreflang="it">
            <link rel="alternate" href="{{ url('/en') }}" hreflang="en">
            <link rel="alternate" href="{{ url('/de') }}" hreflang="de">
            <link rel="alternate" href="{{ url('/fr') }}" hreflang="fr">
            <link rel="alternate" href="{{ url('/') }}" hreflang="x-default">
        @endif
        
        <!-- Favicon -->
        <link rel="shortcut icon" href="{{ asset('images/favicon.png') }}" type="image/x-icon">
        <link rel="apple-touch-icon" sizes="180x180" href="{{ asset('images/apple-touch-icon.png') }}">
        <link rel="icon" type="image/png" sizes="32x32" href="{{ asset('images/favicon-32x32.png') }}">
        <link rel="icon" type="image/png" sizes="16x16" href="{{ asset('images/favicon-16x16.png') }}">
        
        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,500,600,700|playfair-display:400,500,600,700&display=swap" rel="stylesheet" />

        <!-- Scripts -->
        <script>
            window.Laravel = {!! json_encode([
                'csrfToken' => csrf_token(),
                'url' => url('/'),
                'locale' => app()->getLocale(),
            ]) !!};
        </script>
        
        <!-- JSON-LD Structured Data per Resort -->
        <script type="application/ld+json">
        {
            "@context": "https://schema.org",
            "@type": "Resort",
            "name": "{{ config('app.name', 'Methe Resort') }}",
            "description": "Luxury resort in Italia con spa, piscine e ristorante gourmet.",
            "url": "{{ url('/') }}",
            "telephone": "{{ config('app.phone', '+39 0123 456789') }}",
            "email": "{{ config('app.email', 'info@metheresort.com') }}",
            "address": {
                "@type": "PostalAddress",
                "streetAddress": "{{ config('app.address', 'Via del Resort, 1') }}",
                "addressLocality": "{{ config('app.city', 'Località') }}",
                "addressRegion": "{{ config('app.region', 'Regione') }}",
                "postalCode": "{{ config('app.postal_code', '00000') }}",
                "addressCountry": "IT"
            },
            "geo": {
                "@type": "GeoCoordinates",
                "latitude": "{{ config('app.latitude', '41.9028') }}",
                "longitude": "{{ config('app.longitude', '12.4964') }}"
            },
            "priceRange": "€€€",
            "image": "{{ asset('images/og-image-resort.jpg') }}",
            "sameAs": [
                "{{ config('app.facebook', 'https://www.facebook.com/metheresort') }}",
                "{{ config('app.instagram', 'https://www.instagram.com/metheresort') }}"
            ],
            "hasMap": "https://goo.gl/maps/..."
        }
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