{{-- resources/views/home.blade.php --}}
<!doctype html>
<html lang="{{ session('app_locale', app()->getLocale()) }}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Methe Resort</title>
  {{-- CSS --}}
  <link rel="stylesheet" href="{{ asset('css/Navbar.css') }}">
  <link rel="stylesheet" href="{{ asset('css/Hero.css') }}">
  <link rel="stylesheet" href="{{ asset('css/About.css') }}">


</head>
<body>
  {{-- Barra lingua Desktop (fissa in alto) --}}
  <div id="language-bar" class="language-bar d-none d-lg-flex fixed-top justify-content-end px-3 py-1 text-white header-transparent">
    @foreach (['it','en','de','fr'] as $l)
      <a href="{{ route('locale.switch', $l) }}" class="mx-2 text-white language-link {{ session('app_locale', app()->getLocale()) === $l ? 'active' : '' }}">
        {{ strtoupper($l) }}
      </a>
    @endforeach
  </div>

  {{-- Navbar principale --}}
  <nav id="header" class="navbar navbar-expand-lg fixed-top navbar-dark header-transparent pt-lg-4 device-fix">
    <div class="container d-flex align-items-center justify-content-between">
      {{-- Logo --}}
      <a class="navbar-brand" href="{{ url('/') }}">
        <img src="images/logo-methe-resort.png" alt="Methe Resort" class="img-fluid logo-main" style="max-height:50px;" />
      </a>

      {{-- Hamburger mobile --}}
      <button id="hamburger-open" class="navbar-toggler border-0 d-lg-none" type="button" aria-label="Apri menu">
        <svg class="icon-hamburger" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <rect y="4" width="24" height="2" />
          <rect y="11" width="24" height="2" />
          <rect y="18" width="24" height="2" />
        </svg>
      </button>

      {{-- Menu Desktop --}}
      <div class="collapse navbar-collapse d-none d-lg-flex justify-content-end">
        <ul class="navbar-nav ms-auto fw-bold">
          <li class="nav-item"><a class="nav-link" href="{{ url('/') }}">{{ __('HOME') }}</a></li>

          <li class="nav-item dropdown" id="desktop-villette">
            <span class="nav-link dropdown-toggle" role="button">{{ __('LE VILLETTE') }}</span>
            <div class="dropdown-menu">
              <a class="dropdown-item" href="{{ url('/malvasia') }}">{{ __('MALVASIA') }}</a>
              <a class="dropdown-item" href="{{ url('/minutolo') }}">{{ __('MINUTOLO') }}</a>
              <a class="dropdown-item" href="{{ url('/verdeca') }}">{{ __('VERDECA') }}</a>
              <a class="dropdown-item" href="{{ url('/negroamaro') }}">{{ __('NEGROAMARO') }}</a>
              <a class="dropdown-item" href="{{ url('/primitivo') }}">{{ __('PRIMITIVO') }}</a>
            </div>
          </li>

          <li class="nav-item"><a class="nav-link" href="{{ url('/faq') }}">{{ __('F.A.Q.') }}</a></li>
        </ul>
      </div>

      {{-- Menu Mobile Offcanvas-like --}}
      <div id="navbar-mobile" class="navbar-mobile d-lg-none" aria-hidden="true">
        <button id="hamburger-close" class="close-offcanvas" aria-label="Chiudi menu">
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <line x1="4" y1="4" x2="20" y2="20" stroke="#fff" stroke-width="2" />
            <line x1="20" y1="4" x2="4" y2="20" stroke="#fff" stroke-width="2" />
          </svg>
        </button>

        {{-- Lingua Mobile --}}
        <div class="language-bar-mobile d-flex justify-content-start px-3 py-2 text-white mb-2 header-transparent">
          @foreach (['it','en','de','fr'] as $l)
            <a href="{{ route('locale.switch', $l) }}" class="mx-2 text-white language-link {{ session('app_locale', app()->getLocale()) === $l ? 'active' : '' }}">
              {{ strtoupper($l) }}
            </a>
          @endforeach
        </div>

        <ul class="navbar-nav fw-bold text-start px-3">
          <li class="nav-item"><a class="nav-link" href="{{ url('/') }}">{{ __('HOME') }}</a></li>

          <li class="nav-item">
            <button id="mobile-villette-toggle" class="nav-link btn btn-link p-0">{{ __('LE VILLETTE') }}</button>
            <div id="mobile-villette-menu" class="dropdown-menu">
              <a class="dropdown-item" href="{{ url('/malvasia') }}">{{ __('MALVASIA') }}</a>
              <a class="dropdown-item" href="{{ url('/minutolo') }}">{{ __('MINUTOLO') }}</a>
              <a class="dropdown-item" href="{{ url('/verdeca') }}">{{ __('VERDECA') }}</a>
              <a class="dropdown-item" href="{{ url('/negroamaro') }}">{{ __('NEGROAMARO') }}</a>
              <a class="dropdown-item" href="{{ url('/primitivo') }}">{{ __('PRIMITIVO') }}</a>
            </div>
          </li>

          <li class="nav-item"><a class="nav-link" href="{{ url('/faq') }}">{{ __('F.A.Q.') }}</a></li>
        </ul>
      </div>
    </div>
  </nav>

  {{-- HERO --}}
  <section id="hero" class="position-relative">
    <video class="w-100" autoplay muted loop playsinline>
      <source src="images/Methe-website-2024.mp4" type="video/mp4" />
      <source src="/video/342125205.ogg" type="video/ogg" />
      {{ __('Your browser does not support the video tag.') }}
    </video>
  </section>

  {{-- ABOUT --}}
  <section class="about-section py-5">
    <div class="container">
      <div class="about-row d-flex flex-wrap align-items-center">
        <div class="about-image position-relative col-12 col-lg-6 mb-3 mb-lg-0">
          <img src="images/gallery-8-thb.jpg" alt="{{ __('ABOUT_IMAGE_ALT') }}" class="img-fluid w-100" />
          <div class="image-overlay"></div>
        </div>

        <div class="about-text col-12 col-lg-6 ps-lg-4">
          <span class="subheading">{{ __('welcome') }}</span>
          <h2 class="about-title">{{ __('luxury_housing') }}</h2>
          <p>{{ __('description_about') }}</p>
          <a href="#villas" class="btn btn-primary">{{ __('discover_more') }}</a>
        </div>
      </div>
    </div>
  </section>

  {{-- Footer minimo --}}
  <footer class="bg-dark text-white py-4">
    <div class="container text-center">
      <small>© {{ date('Y') }} {{ config('app.name', 'Methe Resort') }}</small>
    </div>
  </footer>

  {{-- JS --}}
  @vite(['resources/js/app.js'])
  <script src="{{ asset('js/app.js') }}"></script>
</body>
</html>
