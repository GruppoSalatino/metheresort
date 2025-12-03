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

    {{-- MODAL BOOKING --}}
    <div class="modal fade" id="prenotaModal" tabindex="-1" aria-labelledby="prenotaModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">

                <div class="modal-header">
                    <h5 class="modal-title" id="prenotaModalLabel" data-i18n="PRENOTA_TITOLO">Prenota il tuo soggiorno
                    </h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>

                <div class="modal-body">
                    <p data-i18n="PRENOTA_TESTO">
                        Scegli la tua villetta e verifica la disponibilità.
                    </p>

                    <a href="{{ url('/booking') }}" class="btn btn-primary w-100" data-i18n="VAI_ALLA_PRENOTAZIONE">
                        Vai alla prenotazione
                    </a>
                </div>

            </div>
        </div>
    </div>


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
    </script>

    @vite('resources/js/app.js')

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>

</body>

</html>
