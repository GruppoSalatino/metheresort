{{-- resources/views/home.blade.php --}}
<!doctype html>
<html lang="{{ session('app_locale', app()->getLocale()) }}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <link rel="shortcut icon" href="{{ asset('images/favicon.png') }}" type="image/x-icon">
  <title>Methe Resort</title>
  @vite('resources/js/app.js')
</head>
<body class="bg-white text-gray-900">

  {{-- Barra lingua Desktop (fissa in alto) --}}
  <div id="language-bar" class="hidden lg:flex fixed top-0 right-0 px-3 py-1 text-white bg-transparent justify-end z-50">
    @foreach (['it','en','de','fr'] as $l)
      <a href="{{ route('locale.switch', $l) }}"
         class="mx-2 text-white hover:underline {{ session('app_locale', app()->getLocale()) === $l ? 'font-bold' : '' }}">
        {{ strtoupper($l) }}
      </a>
    @endforeach
  </div>

  {{-- Navbar principale --}}
  <nav id="header" class="fixed w-full top-0 z-40 transition-all duration-300">
    <div class="container mx-auto flex items-center justify-between py-4 px-4 lg:px-0">
      {{-- Logo --}}
      <a href="{{ url('/') }}" class="flex items-center">
        <img src="{{ asset('images/logo-methe-resort.png') }}" alt="Methe Resort" class="h-12 object-contain" />
      </a>

      {{-- Hamburger mobile --}}
      <button id="hamburger-open" class="lg:hidden p-2" aria-label="Apri menu">
        <svg class="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
      </button>

      {{-- Menu Desktop --}}
      <div class="hidden lg:flex space-x-6 font-semibold">
        <a href="{{ url('/') }}" class="hover:underline">{{ __('HOME') }}</a>
        <div class="relative group">
          <span class="cursor-pointer">{{ __('LE VILLETTE') }}</span>
          <div class="absolute hidden group-hover:block bg-white shadow-lg mt-2 rounded">
            <a href="{{ url('/malvasia') }}" class="block px-4 py-2 hover:bg-gray-100">{{ __('MALVASIA') }}</a>
            <a href="{{ url('/minutolo') }}" class="block px-4 py-2 hover:bg-gray-100">{{ __('MINUTOLO') }}</a>
            <a href="{{ url('/verdeca') }}" class="block px-4 py-2 hover:bg-gray-100">{{ __('VERDECA') }}</a>
            <a href="{{ url('/negroamaro') }}" class="block px-4 py-2 hover:bg-gray-100">{{ __('NEGROAMARO') }}</a>
            <a href="{{ url('/primitivo') }}" class="block px-4 py-2 hover:bg-gray-100">{{ __('PRIMITIVO') }}</a>
          </div>
        </div>
        <a href="{{ url('/faq') }}" class="hover:underline">{{ __('F.A.Q.') }}</a>
      </div>
    </div>

    {{-- Menu Mobile --}}
    <div id="navbar-mobile" class="fixed inset-0 bg-black bg-opacity-70 hidden z-50 flex flex-col p-6 space-y-4 text-white lg:hidden">
      <button id="hamburger-close" class="self-end">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>

      {{-- Lingua Mobile --}}
      <div class="flex space-x-3">
        @foreach (['it','en','de','fr'] as $l)
          <a href="{{ route('locale.switch', $l) }}"
             class="text-white hover:underline {{ session('app_locale', app()->getLocale()) === $l ? 'font-bold' : '' }}">
            {{ strtoupper($l) }}
          </a>
        @endforeach
      </div>

      <a href="{{ url('/') }}" class="hover:underline">{{ __('HOME') }}</a>
      <button id="mobile-villette-toggle" class="text-left hover:underline">{{ __('LE VILLETTE') }}</button>
      <div id="mobile-villette-menu" class="hidden flex flex-col space-y-1 ml-4 mt-2">
        <a href="{{ url('/malvasia') }}" class="hover:underline">{{ __('MALVASIA') }}</a>
        <a href="{{ url('/minutolo') }}" class="hover:underline">{{ __('MINUTOLO') }}</a>
        <a href="{{ url('/verdeca') }}" class="hover:underline">{{ __('VERDECA') }}</a>
        <a href="{{ url('/negroamaro') }}" class="hover:underline">{{ __('NEGROAMARO') }}</a>
        <a href="{{ url('/primitivo') }}" class="hover:underline">{{ __('PRIMITIVO') }}</a>
      </div>
      <a href="{{ url('/faq') }}" class="hover:underline">{{ __('F.A.Q.') }}</a>
    </div>
  </nav>

  {{-- HERO --}}
  <section id="hero" class="relative mt-20 lg:mt-24">
    <video class="w-full h-auto" autoplay muted loop playsinline>
      <source src="{{ asset('images/Methe-website-2024.mp4') }}" type="video/mp4" />
      <source src="{{ asset('video/342125205.ogg') }}" type="video/ogg" />
      {{ __('Your browser does not support the video tag.') }}
    </video>
  </section>

  {{-- ABOUT --}}
  <section class="about-section py-16 bg-gray-50">
    <div class="container mx-auto flex flex-col lg:flex-row items-center gap-8 px-4">
      <div class="w-full lg:w-1/2 relative">
        <img src="{{ asset('images/gallery-8-thb.jpg') }}" alt="{{ __('ABOUT_IMAGE_ALT') }}" class="w-full h-auto rounded shadow-md" />
        <div class="absolute inset-0 bg-black opacity-20 rounded"></div>
      </div>

      <div class="w-full lg:w-1/2">
        <span class="text-sm text-gray-500">{{ __('welcome') }}</span>
        <h2 class="text-3xl font-bold my-2">{{ __('luxury_housing') }}</h2>
        <p class="text-gray-700 mb-4">{{ __('description_about') }}</p>
        <a href="#villas" class="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded">{{ __('discover_more') }}</a>
      </div>
    </div>
  </section>

  {{-- Footer --}}
  <footer class="bg-gray-900 text-white py-6 mt-12">
    <div class="container mx-auto text-center">
      <small>© {{ date('Y') }} {{ config('app.name', 'Methe Resort') }}</small>
    </div>
  </footer>

  {{-- JS --}}
  @vite('resources/js/app.js')
  <script>
    document.addEventListener('DOMContentLoaded', function () {
      const openBtn = document.getElementById('hamburger-open');
      const closeBtn = document.getElementById('hamburger-close');
      const mobile = document.getElementById('navbar-mobile');
      const mobileVilletteToggle = document.getElementById('mobile-villette-toggle');
      const mobileVilletteMenu = document.getElementById('mobile-villette-menu');
      const header = document.getElementById('header');

      if(openBtn && mobile) openBtn.addEventListener('click', ()=> mobile.classList.remove('hidden'));
      if(closeBtn && mobile) closeBtn.addEventListener('click', ()=> mobile.classList.add('hidden'));

      if(mobileVilletteToggle && mobileVilletteMenu) mobileVilletteToggle.addEventListener('click', ()=> mobileVilletteMenu.classList.toggle('hidden'));

      const handleScroll = () => {
        if(!header) return;
        if(window.scrollY > 50) header.classList.add('shadow-md', 'bg-white');
        else header.classList.remove('shadow-md', 'bg-white');
      };
      window.addEventListener('scroll', handleScroll);
      handleScroll();
    });
  </script>

</body>
</html>
