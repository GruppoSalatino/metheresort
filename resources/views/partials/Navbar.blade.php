<nav id="header" class="navbar navbar-expand-lg navbar-dark header-transparent fixed-top">
    <div class="container-fluid">

        <!-- Logo -->
        <a class="navbar-brand" href="/it/home">
            <img src="{{ asset('images/logo-methe-resort.png') }}" alt="Methe Resort" style="height: 40px;">
        </a>

        <!-- Barra lingua desktop -->
        @php
            $locales = ['it' => 'IT', 'en' => 'EN', 'de' => 'DE', 'fr' => 'FR'];
            $currentLocale = App::getLocale();
        @endphp

        <div class="language-bar d-none d-lg-flex ms-3">
            @foreach ($locales as $code => $label)
                <a href="{{ url($code . '/') }}" class="{{ $currentLocale === $code ? 'active' : '' }}">
                    {{ $label }}
                </a>
            @endforeach
        </div>

        <!-- Hamburger mobile -->
        <button class="navbar-toggler border-0" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileMenu"
            aria-controls="mobileMenu" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>

        <!-- Menu desktop -->
        <div class="collapse navbar-collapse justify-content-end">
            <ul class="navbar-nav mb-2 mb-lg-0">
                <li class="nav-item">
                    <a class="nav-link active" href="/it/home">{{ __('welcome.HOME') }}</a>
                </li>
                <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle" id="nav-villette" href="#" role="button"
                        data-bs-toggle="dropdown">
                        {{ __('welcome.LE_VILLETTE') }}
                    </a>
                    <ul class="dropdown-menu dropdown-menu-end">
                        <li><a class="dropdown-item" href="/it/malvasia">MALVASIA</a></li>
                        <li><a class="dropdown-item" href="/it/minutolo">MINUTOLO</a></li>
                        <li><a class="dropdown-item" href="/it/verdeca">VERDECA</a></li>
                        <li><a class="dropdown-item" href="/it/negroamaro">NEGROAMARO</a></li>
                        <li><a class="dropdown-item" href="/it/primitivo">PRIMITIVO</a></li>
                    </ul>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="/it/faq">{{ __('welcome.F.A.Q.') }}</a>
                </li>
            </ul>
        </div>
    </div>
</nav>

<!-- Offcanvas mobile menu -->
<div class="offcanvas offcanvas-end" tabindex="-1" id="mobileMenu" aria-labelledby="mobileMenuLabel">
    <div class="offcanvas-header">
        <h5 class="offcanvas-title" id="mobileMenuLabel">
            <img src="{{ asset('images/logo-methe-resort.png') }}" alt="Methe Resort" style="height: 50px;">
        </h5>
        <button type="button" class="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
    </div>
    <div class="offcanvas-body">

        <!-- Lingua mobile -->
        <div class="language-bar mb-3">
            <a href="/it/home" class="active">IT</a>
            <a href="/en/home">EN</a>
            <a href="/de/home">DE</a>
            <a href="/fr/home">FR</a>
        </div>

        <!-- Menu mobile -->
        <ul class="navbar-nav">
            <li class="nav-item">
                <a class="nav-link active" href="/it/home">{{ __('welcome.HOME') }}</a>
            </li>
            <li class="nav-item">
                <a class="nav-link dropdown-toggle mobile-dropdown-trigger" href="javascript:void(0);">
                    <span>{{ __('welcome.LE_VILLETTE') }}</span>
                    <span class="dropdown-arrow">▼</span>
                </a>
                <div class="mobile-dropdown-container">
                    <ul class="mobile-dropdown-menu">
                        <li><a class="dropdown-item" href="/it/malvasia">MALVASIA</a></li>
                        <li><a class="dropdown-item" href="/it/minutolo">MINUTOLO</a></li>
                        <li><a class="dropdown-item" href="/it/verdeca">VERDECA</a></li>
                        <li><a class="dropdown-item" href="/it/negroamaro">NEGROAMARO</a></li>
                        <li><a class="dropdown-item" href="/it/primitivo">PRIMITIVO</a></li>
                    </ul>
                </div>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="/it/faq">{{ __('welcome.F.A.Q.') }}</a>
            </li>
        </ul>
    </div>
</div>

<!-- Script dropdown mobile (uguale al tuo originale) -->
<script>
    document.addEventListener('DOMContentLoaded', function() {
        const dropdownTrigger = document.querySelector('.mobile-dropdown-trigger');
        const container = document.querySelector('.mobile-dropdown-container');
        const dropdown = document.querySelector('.mobile-dropdown-menu');
        const arrow = document.querySelector('.dropdown-arrow');

        if (dropdownTrigger) {
            dropdownTrigger.addEventListener('click', function(e) {
                e.preventDefault();
                if (container.classList.contains('open')) {
                    container.style.height = container.offsetHeight + 'px';
                    container.style.overflow = 'hidden';
                    if (arrow) arrow.style.transform = 'rotate(0deg)';
                    setTimeout(() => {
                        container.style.transition = 'height 0.3s ease';
                        container.style.height = '0px';
                    }, 10);
                    setTimeout(() => {
                        container.classList.remove('open');
                        container.style.display = 'none';
                        container.style.height = '';
                        container.style.transition = '';
                        container.style.overflow = '';
                    }, 350);
                } else {
                    container.style.display = 'block';
                    container.classList.add('open');
                    const contentHeight = dropdown.offsetHeight;
                    container.style.height = '0px';
                    container.style.overflow = 'hidden';
                    if (arrow) arrow.style.transform = 'rotate(180deg)';
                    setTimeout(() => {
                        container.style.transition = 'height 0.3s ease';
                        container.style.height = contentHeight + 'px';
                    }, 10);
                    setTimeout(() => {
                        container.style.height = 'auto';
                        container.style.overflow = 'visible';
                    }, 350);
                }
            });
        }

        // Chiudi dropdown se clic fuori
        document.addEventListener('click', function(e) {
            if (container.classList.contains('open')) {
                if (!container.contains(e.target) && !dropdownTrigger.contains(e.target)) {
                    container.style.height = container.offsetHeight + 'px';
                    container.style.overflow = 'hidden';
                    if (arrow) arrow.style.transform = 'rotate(0deg)';
                    setTimeout(() => {
                        container.style.transition = 'height 0.3s ease';
                        container.style.height = '0px';
                    }, 10);
                    setTimeout(() => {
                        container.classList.remove('open');
                        container.style.display = 'none';
                        container.style.height = '';
                        container.style.transition = '';
                        container.style.overflow = '';
                    }, 350);
                }
            }
        });
    });
</script>
