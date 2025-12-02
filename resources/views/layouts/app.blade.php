<!doctype html>
<html lang="{{ session('app_locale', app()->getLocale()) }}">

<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="shortcut icon" href="{{ asset('images/favicon.png') }}" type="image/x-icon">

    <!-- Bootstrap -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">

    <title>@yield('title', 'Methe Resort')</title>
</head>

<body>

    {{-- NAVBAR --}}
    @include('partials.Navbar')

    {{-- CONTENT --}}
    <main>
        @yield('content')
    </main>

    {{-- FOOTER --}}
    @include('partials.Footer')


    {{-- JS --}}
    <script>
        document.addEventListener('DOMContentLoaded', function() {

            // --- HEADER SCROLL EFFECT ---
            window.addEventListener("scroll", function() {
                const header = document.getElementById("header");
                if (window.scrollY > 50) {
                    header.classList.add("header-scrolled");
                } else {
                    header.classList.remove("header-scrolled");
                }
            });

            // --- DROPDOWN MOBILE ---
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
                        setTimeout(() => container.style.height = '0px', 10);
                        setTimeout(() => {
                            container.classList.remove('open');
                            container.style.display = 'none';
                            container.style.height = '';
                            container.style.overflow = '';
                        }, 350);
                    } else {
                        container.style.display = 'block';
                        container.classList.add('open');
                        const contentHeight = dropdown.offsetHeight;
                        container.style.height = '0px';
                        container.style.overflow = 'hidden';
                        if (arrow) arrow.style.transform = 'rotate(180deg)';
                        setTimeout(() => container.style.height = contentHeight + 'px', 10);
                        setTimeout(() => {
                            container.style.height = 'auto';
                            container.style.overflow = 'visible';
                        }, 350);
                    }
                });
            }

            // Chiudi dropdown se clicchi fuori
            document.addEventListener('click', function(e) {
                if (container && container.classList.contains('open')) {
                    if (!container.contains(e.target) && !dropdownTrigger.contains(e.target)) {
                        container.style.height = container.offsetHeight + 'px';
                        container.style.overflow = 'hidden';
                        if (arrow) arrow.style.transform = 'rotate(0deg)';
                        setTimeout(() => container.style.height = '0px', 10);
                        setTimeout(() => {
                            container.classList.remove('open');
                            container.style.display = 'none';
                            container.style.height = '';
                            container.style.overflow = '';
                        }, 350);
                    }
                }
            });

            // Chiudi dropdown quando si chiude l'offcanvas
            const offcanvas = document.getElementById('mobileMenu');
            if (offcanvas) {
                offcanvas.addEventListener('hidden.bs.offcanvas', function() {
                    if (container && container.classList.contains('open')) {
                        container.classList.remove('open');
                        container.style.display = 'none';
                        container.style.height = '';
                        container.style.overflow = '';
                        if (arrow) arrow.style.transform = 'rotate(0deg)';
                    }
                });
            }

            // --- CAMBIO LINGUA FRONTEND ---
            const langSwitches = document.querySelectorAll('.lang-switch');

            langSwitches.forEach(el => {
                el.addEventListener('click', function() {
                    const lang = this.dataset.lang;

                    // Aggiorna active
                    langSwitches.forEach(s => s.classList.remove('active'));
                    this.classList.add('active');

                    // Carica il file JSON corretto
                    fetch(`../../../public/lang/${lang}.json`)
                        .then(res => {
                            if (!res.ok) throw new Error("File lingua non trovato");
                            return res.json();
                        })
                        .then(translations => {
                            // Aggiorna tutti gli elementi con data-key
                            document.querySelectorAll('[data-key]').forEach(el => {
                                const key = el.getAttribute('data-key');
                                if (translations[key]) el.textContent = translations[
                                    key];
                            });
                        })
                        .catch(err => console.error("Errore caricamento lingua:", err));
                });
            });

        });
    </script>



    @vite('resources/js/app.js')

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>

</body>

</html>
