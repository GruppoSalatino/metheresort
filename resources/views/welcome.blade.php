<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Deluxe Hotel</title>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Poppins:wght@200;300;400;500;600;700&display=swap" rel="stylesheet">
    <script src="https://cdn.tailwindcss.com"></script>
	@if (file_exists(public_path('build/manifest.json')) || file_exists(public_path('hot')))
        @vite(['resources/css/app.css', 'resources/js/app.js'])
    @endif
</head>
<body class="font-poppins bg-gray-50">

    <!-- Navbar -->
    <nav class="bg-gray-900 text-white">
        <div class="container mx-auto flex justify-between items-center py-4 px-6">
            <a href="{{ url('/') }}" class="text-2xl font-bold">Deluxe</a>
            <ul class="flex space-x-6">
                <li><a href="{{ url('/') }}" class="hover:text-yellow-500">Home</a></li>
                <li><a href="{{ url('/rooms') }}" class="hover:text-yellow-500">Rooms</a></li>
                <li><a href="{{ url('/restaurant') }}" class="hover:text-yellow-500">Restaurant</a></li>
                <li><a href="{{ url('/about') }}" class="hover:text-yellow-500">About</a></li>
                <li><a href="{{ url('/blog') }}" class="hover:text-yellow-500">Blog</a></li>
                <li><a href="{{ url('/contact') }}" class="hover:text-yellow-500">Contact</a></li>
            </ul>
        </div>
    </nav>

    <!-- Hero Section -->
    <section class="relative h-screen bg-cover bg-center" style="background-image: url('{{ asset('images/bg_1.jpg') }}')">
        <div class="absolute inset-0 bg-black bg-opacity-50"></div>
        <div class="container mx-auto h-full flex items-center justify-center">
            <div class="text-center text-white">
                <h1 class="text-5xl font-bold mb-4">Welcome To Deluxe</h1>
                <h2 class="text-2xl">Hotels & Resorts</h2>
            </div>
        </div>
    </section>

    <!-- Booking Form -->
    <section class="py-12 bg-white">
        <div class="container mx-auto px-6">
            <form class="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div>
                    <label class="block mb-2 font-semibold">Check-in Date</label>
                    <input type="date" class="w-full border-gray-300 rounded p-2" />
                </div>
                <div>
                    <label class="block mb-2 font-semibold">Check-out Date</label>
                    <input type="date" class="w-full border-gray-300 rounded p-2" />
                </div>
                <div>
                    <label class="block mb-2 font-semibold">Room</label>
                    <select class="w-full border-gray-300 rounded p-2">
                        <option>Suite</option>
                        <option>Family Room</option>
                        <option>Deluxe Room</option>
                        <option>Classic Room</option>
                        <option>Superior Room</option>
                        <option>Luxury Room</option>
                    </select>
                </div>
                <div>
                    <label class="block mb-2 font-semibold">Customer</label>
                    <select class="w-full border-gray-300 rounded p-2">
                        <option>1 Adult</option>
                        <option>2 Adults</option>
                        <option>3 Adults</option>
                        <option>4 Adults</option>
                        <option>5 Adults</option>
                        <option>6 Adults</option>
                    </select>
                </div>
                <div class="flex items-end">
                    <button type="submit" class="w-full bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600 transition">Check Availability</button>
                </div>
            </form>
        </div>
    </section>

    <!-- About Section -->
    <section class="py-16">
        <div class="container mx-auto grid md:grid-cols-2 gap-8 items-center">
            <div class="relative h-96 bg-cover bg-center rounded-lg" style="background-image: url('{{ asset('images/bg_2.jpg') }}')">
                <a href="https://vimeo.com/45830194" class="absolute inset-0 flex items-center justify-center text-white text-4xl bg-black bg-opacity-40 rounded-lg">
                    ▶
                </a>
            </div>
            <div>
                <span class="text-yellow-500 uppercase text-sm font-bold">Welcome to Deluxe Hotel</span>
                <h2 class="text-4xl font-bold mb-4">Welcome To Our Hotel</h2>
                <p class="mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.</p>
                <p class="mb-4">Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris.</p>
                <div class="flex space-x-4">
                    <a href="#" class="text-blue-500">Twitter</a>
                    <a href="#" class="text-blue-700">Facebook</a>
                    <a href="#" class="text-red-500">Instagram</a>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-900 text-white py-12">
        <div class="container mx-auto grid md:grid-cols-4 gap-8">
            <div>
                <h2 class="font-bold text-xl mb-4">Deluxe Hotel</h2>
                <p>Far far away, behind the word mountains...</p>
            </div>
            <div>
                <h2 class="font-bold text-xl mb-4">Useful Links</h2>
                <ul>
                    <li><a href="#" class="hover:text-yellow-500 block py-1">Blog</a></li>
                    <li><a href="#" class="hover:text-yellow-500 block py-1">Rooms</a></li>
                    <li><a href="#" class="hover:text-yellow-500 block py-1">Amenities</a></li>
                    <li><a href="#" class="hover:text-yellow-500 block py-1">Gift Card</a></li>
                </ul>
            </div>
            <div>
                <h2 class="font-bold text-xl mb-4">Privacy</h2>
                <ul>
                    <li><a href="#" class="hover:text-yellow-500 block py-1">Career</a></li>
                    <li><a href="#" class="hover:text-yellow-500 block py-1">About Us</a></li>
                    <li><a href="#" class="hover:text-yellow-500 block py-1">Contact Us</a></li>
                    <li><a href="#" class="hover:text-yellow-500 block py-1">Services</a></li>
                </ul>
            </div>
            <div>
                <h2 class="font-bold text-xl mb-4">Contact</h2>
                <p>203 Fake St. Mountain View, San Francisco</p>
                <p>+2 392 3929 210</p>
                <p>info@yourdomain.com</p>
            </div>
        </div>
        <div class="text-center mt-8 text-gray-400">
            &copy; {{ date('Y') }} Deluxe Hotel. All rights reserved.
        </div>
    </footer>

</body>
</html>
