<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pagina Blade con Tailwind CSS</title>
    @if (file_exists(public_path('build/manifest.json')) || file_exists(public_path('hot')))
        @vite(['resources/css/app.css', 'resources/js/app.js'])
    @endif
</head>
<body class="bg-gray-100 text-gray-800">

    <!-- Header -->
    <header class="bg-white shadow">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
            <h1 class="text-2xl font-bold text-blue-600">Il Mio Sito</h1>
            <nav class="space-x-4">
                <a href="#" class="text-gray-700 hover:text-blue-600">Home</a>
                <a href="#" class="text-gray-700 hover:text-blue-600">Chi siamo</a>
                <a href="#" class="text-gray-700 hover:text-blue-600">Contatti</a>
            </nav>
        </div>
    </header>

    <!-- Sezione principale -->
    <main class="py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="bg-white rounded-lg shadow p-8">
                <h2 class="text-3xl font-bold mb-4">Benvenuto nella mia pagina!</h2>
                <p class="text-gray-600 mb-6">
                    Questo è un esempio di pagina Laravel Blade con Tailwind CSS. Puoi aggiungere qui contenuti dinamici, come post, prodotti o qualsiasi altra cosa.
                </p>
                <a href="#"
                   class="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                    Scopri di più
                </a>
            </div>
        </div>
    </main>

    <!-- Footer -->
    <footer class="bg-gray-800 text-white mt-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
            &copy; {{ date('Y') }} Il Mio Sito. Tutti i diritti riservati.
        </div>
    </footer>

</body>
</html>
