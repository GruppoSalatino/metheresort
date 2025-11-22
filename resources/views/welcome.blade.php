<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>Laravel Test</title>

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />

    <!-- Styles / Scripts -->
    @if (file_exists(public_path('build/manifest.json')) || file_exists(public_path('hot')))
        @vite(['resources/css/app.css', 'resources/js/app.js'])
    @endif
</head>
<body class="font-sans antialiased bg-gray-50 dark:bg-black text-gray-900 dark:text-white/70 min-h-screen flex items-center justify-center p-6">
    <div class="w-full max-w-lg bg-white dark:bg-gray-900 rounded-lg shadow-lg p-8">
        <h1 class="text-3xl font-semibold text-center text-gray-900 dark:text-white mb-4">CIAO TEST DEPLOY</h1>
        <p class="text-center text-gray-700 dark:text-gray-300 mb-6">Hello World</p>
        <strong class="block text-center text-gray-900 dark:text-white mb-6">Paragro</strong>

        <!-- Form -->
        <form action="#" class="space-y-4">
            <div>
                <label for="user" class="block text-gray-700 dark:text-gray-300 mb-1">Username</label>
                <input type="text" name="user" id="user" placeholder="Inserisci username" 
                    class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF2D20] dark:bg-gray-800 dark:border-gray-700 dark:text-white" />
            </div>

            <div>
                <label for="pwd" class="block text-gray-700 dark:text-gray-300 mb-1">Password</label>
                <input type="password" name="pwd" id="pwd" placeholder="Inserisci Password"
                    class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF2D20] dark:bg-gray-800 dark:border-gray-700 dark:text-white" />
            </div>

            <button type="submit" 
                class="w-full bg-[#FF2D20] hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-md transition duration-200">
                Invia
            </button>
        </form>

        <hr class="my-6 border-gray-300 dark:border-gray-700">

        <h2 class="text-2xl font-medium text-center text-gray-900 dark:text-white">Sito di prova</h2>
    </div>
</body>
</html>
