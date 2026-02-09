<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <!-- Title gestito da Inertia -->
    <title inertia>{{ config('app.name', 'Methe Resort') }}</title>

    <!-- Meta BASE (globali) -->
    <meta name="description" content="Methe Resort, resort di lusso immerso nella natura.">
    <meta name="robots" content="index, follow">
    <meta name="author" content="{{ config('app.name') }}">

    <!-- Favicon -->
    <link rel="icon" href="{{ asset('images/favicon.png') }}">

    <!-- CSRF -->
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <!-- Scripts -->
    @routes
    @viteReactRefresh
    @vite(['resources/js/app.jsx', 'resources/css/app.css'])

    <!-- 🔴 QUESTO È FONDAMENTALE -->
    @inertiaHead
</head>

<body class="font-sans antialiased">
    @inertia
</body>
</html>
