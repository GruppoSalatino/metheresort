<!doctype html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="shortcut icon" href="{{ asset('images/favicon.png') }}" type="image/x-icon">

    <!-- Bootstrap CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">

    <!-- CSS personalizzato -->
    <link href="{{ asset('css/app.css') }}" rel="stylesheet">

    <title>@yield('title', 'Methe Resort')</title>
</head>

<body>

    {{-- NAVBAR --}}
    @include('partials.Navbar')

    {{-- CONTENUTO PRINCIPALE --}}
    <main>
        @yield('content')
    </main>

    {{-- FOOTER --}}
    @include('partials.Footer')

    {{-- MODAL PRENOTAZIONE --}}
    <div class="modal fade" id="prenotaModal" tabindex="-1" aria-labelledby="prenotaModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-lg">
            <div class="modal-content">

                <div class="modal-header">
                    <h5 class="modal-title" id="prenotaModalLabel" data-i18n="PRENOTA_TITOLO">
                        Prenota il tuo soggiorno
                    </h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Chiudi"></button>
                </div>

                <div class="modal-body">
                    {{-- WIDGET OCTORATE --}}
                    <section id="cta" class="octorate-form">
                        <div class="container">
                            <div class="row justify-content-center">
                                <div class="col-12 col-lg-8" id="octorate-form-container">
                                    {{-- Container del widget Octorate --}}
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

            </div>
        </div>
    </div>

    {{-- SCRIPT JS --}}
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
    @vite('resources/js/app.js')

    <script>
        // --- HEADER SCROLL EFFECT ---
        window.addEventListener("scroll", function () {
            const header = document.getElementById("header");
            if (window.scrollY > 50) {
                header.classList.add("header-scrolled");
            } else {
                header.classList.remove("header-scrolled");
            }
        });

        // --- CARICAMENTO WIDGET OCTORATE ---
        document.addEventListener("DOMContentLoaded", function () {
            // Inserisci lo script solo una volta
            const container = document.getElementById("octorate-form-container");
            const script = document.createElement("script");
            script.src = "https://resx.octorate.com/octobook/resources/widget/js/form.js";
            script.type = "text/javascript";
            script.setAttribute("data-sitekey", "eb5e0deecc06fa3dcb9b5ea487af2ebd");
            container.appendChild(script);
        });
    </script>

</body>
</html>
