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


    {{-- ========================= --}}
    {{-- MODAL PRENOTAZIONE       --}}
    {{-- ========================= --}}
    <div class="modal fade" id="prenotaModal" tabindex="-1" aria-labelledby="prenotaModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-lg">
            <div class="modal-content">

                <div class="modal-header">
                    <h5 class="modal-title" id="prenotaModalLabel" data-i18n="PRENOTA_TITOLO">
                        Prenota il tuo soggiorno
                    </h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>

                <div class="modal-body">

                    {{-- WIDGET OCTORATE --}}
                    <section id="cta" class="octorate-form">
                        <div class="container">
                            <div class="row justify-content-center">

                                <div class="col-12 col-lg-8" id="octorate-form-container">
                                    <div class="widget-loading text-center py-4">
                                        Caricamento modulo...
                                    </div>
                                </div>

                            </div>
                        </div>
                    </section>

                </div>

            </div>
        </div>
    </div>


    {{-- ========================= --}}
    {{-- JAVASCRIPT               --}}
    {{-- ========================= --}}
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


        // ==========================
        // WIDGET OCTORATE NEL MODAL
        // ==========================
        document.addEventListener("DOMContentLoaded", function() {
            const modal = document.getElementById('prenotaModal');
            let scriptLoaded = false;

            modal.addEventListener('shown.bs.modal', function() {
                const container = document.getElementById("octorate-form-container");

                if (!scriptLoaded) {
                    const script = document.createElement("script");
                    script.src = "https://resx.octorate.com/octobook/resources/widget/js/form.js";
                    script.type = "text/javascript";
                    script.setAttribute("data-sitekey", "eb5e0deecc06fa3dcb9b5ea487af2ebd");
                    script.onload = function() {
                        // Dopo il caricamento script, inizializza il widget se necessario
                    };
                    container.appendChild(script);
                    scriptLoaded = true;
                }
            });
        });
    </script>

    {{-- Laravel Vite --}}
    @vite('resources/js/app.js')

    {{-- Bootstrap --}}
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>

</body>

</html>
