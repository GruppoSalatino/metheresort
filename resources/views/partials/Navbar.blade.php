<nav id="header" class="navbar navbar-expand-lg navbar-dark header-transparent fixed-top">
    <div class="container-fluid">

        <!-- Logo -->
        <a class="navbar-brand" href="{{ url('/') }}">
            <img src="{{ asset('images/logo-methe-resort.png') }}" alt="Methe Resort" style="height: 40px;">
        </a>

        <!-- Barra lingua desktop -->
        <div class="language-bar d-none d-lg-flex">
            <a href="/locale/it" class="{{ session('locale', app()->getLocale()) === 'it' ? 'active' : '' }}">IT</a>
            <a href="/locale/en" class="{{ session('locale', app()->getLocale()) === 'en' ? 'active' : '' }}">EN</a>
            <a href="/locale/de" class="{{ session('locale', app()->getLocale()) === 'de' ? 'active' : '' }}">DE</a>
            <a href="/locale/fr" class="{{ session('locale', app()->getLocale()) === 'fr' ? 'active' : '' }}">FR</a>
        </div>



        <!-- Hamburger mobile -->
        <button class="navbar-toggler border-0" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileMenu"
            aria-controls="mobileMenu" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>

        <!-- Menu desktop -->
        <div class="collapse navbar-collapse justify-content-end">
            <ul class="navbar-nav mb-2 mb-lg-0">
                <li class="nav-item"><a class="nav-link active" id="nav-home"
                        href="{{ url('/') }}">@lang('messages.HOME')</a></li>
                <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle" id="nav-villette" href="#" role="button"
                        data-bs-toggle="dropdown">
                        @lang('messages.LE_VILLETTE')
                    </a>
                    <ul class="dropdown-menu dropdown-menu-end">
                        <li><a class="dropdown-item" href="{{ url('/malvasia') }}">MALVASIA</a></li>
                        <li><a class="dropdown-item" href="{{ url('/minutolo') }}">MINUTOLO</a></li>
                        <li><a class="dropdown-item" href="{{ url('/verdeca') }}">VERDECA</a></li>
                        <li><a class="dropdown-item" href="{{ url('/negroamaro') }}">NEGROAMARO</a></li>
                        <li><a class="dropdown-item" href="{{ url('/primitivo') }}">PRIMITIVO</a></li>
                    </ul>
                </li>
                <li class="nav-item"><a class="nav-link" id="nav-faq"
                        href="{{ url('/faq') }}">@lang('messages.F.A.Q.')</a></li>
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
        <!-- Lingua inside offcanvas -->
        <div class="language-bar d-none d-lg-flex">
            <a href="/locale/it" class="{{ session('locale', app()->getLocale()) === 'it' ? 'active' : '' }}">IT</a>
            <a href="/locale/en" class="{{ session('locale', app()->getLocale()) === 'en' ? 'active' : '' }}">EN</a>
            <a href="/locale/de" class="{{ session('locale', app()->getLocale()) === 'de' ? 'active' : '' }}">DE</a>
            <a href="/locale/fr" class="{{ session('locale', app()->getLocale()) === 'fr' ? 'active' : '' }}">FR</a>
        </div>


        <!-- Menu mobile -->
        <ul class="navbar-nav">
            <li class="nav-item"><a class="nav-link" id="mobile-home" href="{{ url('/') }}">@lang('messages.HOME')</a>
            </li>
            <li class="nav-item">
                <a class="nav-link dropdown-toggle mobile-dropdown-trigger" href="javascript:void(0);">
                    <span id="mobile-villette">@lang('messages.LE_VILLETTE')</span>
                    <span class="dropdown-arrow">▼</span>
                </a>
                <div class="mobile-dropdown-container" id="mobileDropdownContainer">
                    <ul class="mobile-dropdown-menu" id="mobileDropdown1">
                        <li><a class="dropdown-item" href="{{ url('/malvasia') }}">MALVASIA</a></li>
                        <li><a class="dropdown-item" href="{{ url('/minutolo') }}">MINUTOLO</a></li>
                        <li><a class="dropdown-item" href="{{ url('/verdeca') }}">VERDECA</a></li>
                        <li><a class="dropdown-item" href="{{ url('/negroamaro') }}">NEGROAMARO</a></li>
                        <li><a class="dropdown-item" href="{{ url('/primitivo') }}">PRIMITIVO</a></li>
                    </ul>
                </div>
            </li>
            <li class="nav-item">
                <a class="nav-link" id="mobile-faq" href="{{ url('/faq') }}">@lang('messages.F.A.Q.')</a>
            </li>
        </ul>
    </div>
</div>

<script>
    document.addEventListener('DOMContentLoaded', function() {
        // ===========================
        // Dropdown mobile toggle
        // ===========================
        const dropdownTrigger = document.querySelector('.mobile-dropdown-trigger');
        const container = document.getElementById('mobileDropdownContainer');
        const dropdown = document.getElementById('mobileDropdown1');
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
            if (container && container.classList.contains('open')) {
                const clickedInsideDropdown = container.contains(e.target);
                const clickedOnTrigger = dropdownTrigger && dropdownTrigger.contains(e.target);
                if (!clickedInsideDropdown && !clickedOnTrigger) {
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

        // Chiudi dropdown quando offcanvas si chiude
        const offcanvas = document.getElementById('mobileMenu');
        if (offcanvas) {
            offcanvas.addEventListener('hidden.bs.offcanvas', function() {
                if (container && container.classList.contains('open')) {
                    container.classList.remove('open');
                    container.style.display = 'none';
                    container.style.height = '';
                    container.style.transition = '';
                    container.style.overflow = '';
                    if (arrow) arrow.style.transform = 'rotate(0deg)';
                }
            });
        }

        // ===========================
        // Switch lingua dinamico
        // ===========================
        document.querySelectorAll('.language-bar a').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const langUrl = this.href;

                fetch(langUrl)
                    .then(response => response.json())
                    .then(data => {
                        // Desktop navbar
                        document.getElementById('nav-home').textContent = data.HOME;
                        document.getElementById('nav-villette').textContent = data
                            .LE_VILLETTE;
                        document.getElementById('nav-faq').textContent = data.FAQ;

                        // Mobile navbar
                        document.getElementById('mobile-home').textContent = data.HOME;
                        document.getElementById('mobile-villette').textContent = data
                            .LE_VILLETTE;
                        document.getElementById('mobile-faq').textContent = data.FAQ;

                        // About
                        if (document.getElementById('about-welcome')) document
                            .getElementById('about-welcome').textContent = data.welcome;
                        if (document.getElementById('about-luxury')) document
                            .getElementById('about-luxury').textContent = data
                            .luxury_housing;
                        if (document.getElementById('about-desc')) document.getElementById(
                            'about-desc').textContent = data.description_about;
                        if (document.getElementById('about-discover')) document
                            .getElementById('about-discover').textContent = data
                            .discover_more;

                        // Aggiorna active
                        document.querySelectorAll('.language-bar a').forEach(a => a
                            .classList.remove('active'));
                        this.classList.add('active');
                    });
            });
        });
    });
</script>
