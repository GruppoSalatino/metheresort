<!doctype html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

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
        // --- HEADER SCROLL EFFECT ---
        window.addEventListener("scroll", function() {
            const header = document.getElementById("header");
            if (window.scrollY > 50) {
                header.classList.add("header-scrolled");
            } else {
                header.classList.remove("header-scrolled");
            }
        });

        document.addEventListener('DOMContentLoaded', function() {
            document.querySelectorAll('.language-bar a').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const langUrl = this.href;

                    fetch(langUrl)
                        .then(response => response.json())
                        .then(data => {
                            // Aggiorna navbar
                            const navbarIds = ['nav-home', 'nav-villette', 'nav-faq',
                                'mobile-home', 'mobile-villette', 'mobile-faq'
                            ];
                            navbarIds.forEach(id => {
                                const el = document.getElementById(id);
                                if (el) {
                                    if (id.includes('home')) el.textContent = data.HOME;
                                    else if (id.includes('villette')) el.textContent =
                                        data.LE_VILLETTE;
                                    else if (id.includes('faq')) el.textContent = data
                                        .FAQ;
                                }
                            });

                            // Aggiorna About
                            const aboutIds = ['about-welcome', 'about-luxury', 'about-desc',
                                'about-discover'
                            ];
                            aboutIds.forEach(id => {
                                const el = document.getElementById(id);
                                if (el && data[id.replace('about-', '')]) el
                                    .textContent = data[id.replace('about-', '')];
                            });

                            // Aggiorna classe 'active'
                            document.querySelectorAll('.language-bar a').forEach(a => a
                                .classList.remove('active'));
                            this.classList.add('active');
                        });
                });
            });
        });
    </script>

    @vite('resources/js/app.js')

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>

</body>

</html>
