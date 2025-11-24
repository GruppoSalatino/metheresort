<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>Resort Booking</title>

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />

    @if (file_exists(public_path('build/manifest.json')) || file_exists(public_path('hot')))
        @vite(['resources/css/app.css', 'resources/js/app.js'])
    @endif
</head>
<body class="font-sans antialiased bg-gradient-to-br from-blue-50 to-white dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-white min-h-screen flex items-center justify-center p-6">
    <div class="w-full max-w-md bg-white dark:bg-gray-900 rounded-xl shadow-xl p-8">
        <!-- Header -->
        <h1 class="text-3xl font-bold text-center text-blue-800 dark:text-white mb-2">Benvenuto al Resort</h1>
        <p class="text-center text-gray-600 dark:text-gray-300 mb-6">Accedi per prenotare il tuo soggiorno in pochi secondi</p>

        <!-- Form -->
        <form action="#" class="space-y-5">
            <div>
                <label for="user" class="block text-gray-700 dark:text-gray-300 mb-1 font-medium">Username</label>
                <input type="text" name="user" id="user" placeholder="Inserisci il tuo username"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white" />
            </div>

            <div>
                <label for="pwd" class="block text-gray-700 dark:text-gray-300 mb-1 font-medium">Password</label>
                <input type="password" name="pwd" id="pwd" placeholder="Inserisci la password"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-white" />
            </div>

            <button type="submit" 
                class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition duration-200">
                Accedi
            </button>
        </form>

        <hr class="my-6 border-gray-300 dark:border-gray-700">
        <hr class="my-6 border-gray-300 dark:border-gray-700">

        <!-- Sezione prova -->
        <h2 class="text-2xl font-semibold text-center text-blue-800 dark:text-white">Sito di prova Resort</h2>
        <p class="text-center text-gray-600 dark:text-gray-400 mt-2">Scopri le nostre camere e servizi esclusivi</p>
    </div>

    <h1>Prova</h1>
</body>
</html>
