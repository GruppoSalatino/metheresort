
<!doctype html>
<html lang="<?php echo e(session('app_locale', app()->getLocale())); ?>">

<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="shortcut icon" href="images/favicon.png" type="image/x-icon">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <title>Methe Resort</title>
</head>

<body>
    <nav id="header" class="navbar navbar-expand-lg navbar-dark header-transparent fixed-top">
        <div class="container-fluid">

            <!-- Logo -->
            <a class="navbar-brand mx-3" href="<?php echo e(url('/')); ?>">
                <img src="<?php echo e(asset('images/logo-methe-resort.png')); ?>" alt="Methe Resort" style="height: 50px;">
            </a>

            <!-- Barra lingua desktop -->
            <div class="language-bar d-none d-lg-flex">
                <?php $__currentLoopData = ['it', 'en', 'de', 'fr']; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $l): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
                    <a href="<?php echo e(route('locale.switch', $l)); ?>"
                        class="<?php echo e(session('app_locale', app()->getLocale()) === $l ? 'active' : ''); ?>">
                        <?php echo e(strtoupper($l)); ?>

                    </a>
                <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
            </div>

            <!-- Hamburger mobile -->
            <button class="navbar-toggler border-0" type="button" data-bs-toggle="offcanvas"
                data-bs-target="#mobileMenu" aria-controls="mobileMenu" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>

            <!-- Menu desktop -->
            <div class="collapse navbar-collapse justify-content-end">
                <ul class="navbar-nav mb-2 mb-lg-0">
                    <li class="nav-item"><a class="nav-link active" href="<?php echo e(url('/')); ?>">HOME</a></li>
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">LE
                            VILLETTE</a>
                        <ul class="dropdown-menu dropdown-menu-end">
                            <li><a class="dropdown-item" href="<?php echo e(url('/malvasia')); ?>">MALVASIA</a></li>
                            <li><a class="dropdown-item" href="<?php echo e(url('/minutolo')); ?>">MINUTOLO</a></li>
                            <li><a class="dropdown-item" href="<?php echo e(url('/verdeca')); ?>">VERDECA</a></li>
                            <li><a class="dropdown-item" href="<?php echo e(url('/negroamaro')); ?>">NEGROAMARO</a></li>
                            <li><a class="dropdown-item" href="<?php echo e(url('/primitivo')); ?>">PRIMITIVO</a></li>
                        </ul>
                    </li>
                    <li class="nav-item"><a class="nav-link" href="<?php echo e(url('/faq')); ?>">F.A.Q.</a></li>
                </ul>
            </div>
        </div>
    </nav>

    <!-- Offcanvas mobile menu -->
    <div class="offcanvas offcanvas-end" tabindex="-1" id="mobileMenu" aria-labelledby="mobileMenuLabel">
        <div class="offcanvas-header">
            <h5 class="offcanvas-title" id="mobileMenuLabel">
                <img src="<?php echo e(asset('images/logo-methe-resort.png')); ?>" alt="Methe Resort" style="height: 50px;">
            </h5>
            <button type="button" class="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div class="offcanvas-body">
            <!-- Lingua inside offcanvas -->
            <div class="language-bar mb-3 d-flex justify-content-start">
                <?php $__currentLoopData = ['it', 'en', 'de', 'fr']; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $l): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
                    <a href="<?php echo e(route('locale.switch', $l)); ?>"
                        class="<?php echo e(session('app_locale', app()->getLocale()) === $l ? 'active' : ''); ?>">
                        <?php echo e(strtoupper($l)); ?>

                    </a>
                <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
            </div>

            <!-- Menu mobile -->
            <ul class="navbar-nav">
                <li class="nav-item"><a class="nav-link" href="<?php echo e(url('/')); ?>">HOME</a></li>
                <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle" href="#mobileDropdown1" data-bs-toggle="collapse" role="button"
                        aria-expanded="false">
                        LE VILLETTE
                    </a>
                    <ul class="collapse list-unstyled ps-3" id="mobileDropdown1">
                        <li><a class="dropdown-item" href="<?php echo e(url('/malvasia')); ?>">MALVASIA</a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/minutolo')); ?>">MINUTOLO</a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/verdeca')); ?>">VERDECA</a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/negroamaro')); ?>">NEGROAMARO</a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/primitivo')); ?>">PRIMITIVO</a></li>
                    </ul>
                </li>
                <li class="nav-item"><a class="nav-link" href="<?php echo e(url('/faq')); ?>">F.A.Q.</a></li>
            </ul>
        </div>
    </div>


    
    <section id="hero">
        <video autoplay muted loop playsinline>
            <source src="images/Methe-website-2024.mp4" type="video/mp4" />
            <source src="/video/342125205.ogg" type="video/ogg" />
            Your browser does not support the video tag.
        </video>
    </section>


    
    <section class="about-section py-5">
        <div class="container">
            <div class="about-row d-flex flex-wrap align-items-center">
                <div class="about-image position-relative col-12 col-lg-6 mb-3 mb-lg-0">
                    <img src="images/gallery-8-thb.jpg" alt="about_image" class="img-fluid w-100" />
                    <div class="image-overlay"></div>
                </div>

                <div class="about-text col-12 col-lg-6 ps-lg-4">
                    <span class="subheading">Benvenuti a Methe Resort</span>
                    <h2 class="about-title">Alloggi di lusso</h2>
                    <p>4 case singole con ampio bagno, giardino privato con jacuzzi, aria condizionata, Wi-Fi
                        superveloce e colazione in camera. Vi sentirete piacevolmente coccolati.</p>
                    <a href="#" class="btn-primary">Scopri di più</a>
                </div>
            </div>
        </div>
    </section>

    
    <footer class="footer-section">
        <div class="container">

            
            <div class="footer-top d-flex flex-wrap justify-content-center gap-4">

                
                <div class="footer-col footer-card text-center">
                    <img src="<?php echo e(asset('images/logo-methe-resort-footer.png')); ?>" alt="Methe Resort"
                        class="logo-footer img-fluid" />
                    <p class="footer-description">
                        Orario reception: Dalle 08:00 alle 20:00 (Estivo), dalle 08:00 alle 18:00 (Invernale). Check-out
                        entro le ore 11:00, check-in dalle 15:00 alle 18:00.
                    </p>
                </div>

                
                <div class="footer-col">
                    <h3>Link Utili</h3>
                    <ul class="list-unstyled">
                        <li><a href="/">HOME</a></li>
                        <li><a href="/faq">F.A.Q.</a></li>
                        <li><a href="/terms">Termini e Condizioni</a></li>
                        <li><a href="/privacy">Privacy Policy</a></li>
                    </ul>
                </div>

                
                <div class="footer-col">
                    <h3>Villette</h3>
                    <ul class="list-unstyled">
                        <li><a href="/verdeca">Verdeca</a></li>
                        <li><a href="/minutolo">Minutolo</a></li>
                        <li><a href="/malvasia">Malvasia</a></li>
                        <li><a href="/negroamaro">Negroamaro</a></li>
                        <li><a href="/primitivo">Primitivo</a></li>
                    </ul>
                </div>

                
                <div class="footer-col">
                    <h3>Contatti</h3>
                    <ul class="contact-list list-unstyled">
                        <li class="d-flex align-items-center gap-2">
                            <span class="icon">📍</span>
                            <span>Via Enrico Galvaligi, 74020 Lizzano (TA)</span>
                        </li>
                        <li class="d-flex align-items-center gap-2">
                            <span class="icon">📞</span>
                            <a href="tel:+39 327 375 2236">+39 327 375 2236</a>
                        </li>
                        <li class="d-flex align-items-center gap-2">
                            <span class="icon">✉️</span>
                            <a href="mailto:info@metheresort.it">info@metheresort.it</a>
                        </li>
                    </ul>
                </div>

            </div>

            <hr class="footer-divider">

            
            <div class="footer-bottom d-flex justify-content-between flex-wrap gap-2">
                <div>© 2025 Methe Resort. All Rights Reserved.</div>
                <div>Designed by Alessandro Rigido</div>
            </div>

        </div>
    </footer>



    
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

        // --- MOBILE DROPDOWN TOGGLE ---
        document.querySelectorAll('#mobileMenu .dropdown-toggle').forEach(function(toggle) {
            toggle.addEventListener('click', function(e) {
                e.preventDefault();

                const targetId = this.getAttribute('data-bs-target') || this.getAttribute('href');
                const currentMenu = document.querySelector(targetId);

                // Chiudi altri collapse
                document.querySelectorAll('#mobileMenu .collapse.show').forEach(function(openMenu) {
                    if (openMenu !== currentMenu) {
                        bootstrap.Collapse.getInstance(openMenu)?.hide();
                    }
                });

                // Toggle collapse corrente
                const bsCollapse = bootstrap.Collapse.getOrCreateInstance(currentMenu);
                bsCollapse.toggle();
            });
        });

        // --- CHIUDI OFFCANVAS QUANDO CLICCHI UN LINK VERO (NON dropdown-toggle) ---
        document.querySelectorAll('#mobileMenu a').forEach(link => {
            link.addEventListener('click', (e) => {

                // Se è un dropdown-toggle → NON chiudere
                if (link.classList.contains('dropdown-toggle')) return;

                const offcanvas = document.getElementById('mobileMenu');
                const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvas);
                if (bsOffcanvas) bsOffcanvas.hide();
            });
        });

        // --- CHIUDI OFFCANVAS QUANDO CLICCHI FUORI ---
        document.addEventListener('click', function(event) {
            const offcanvas = document.getElementById('mobileMenu');
            const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvas);

            if (
                bsOffcanvas &&
                !offcanvas.contains(event.target) &&
                offcanvas.classList.contains('show')
            ) {
                bsOffcanvas.hide();
            }
        });
    </script>


    <?php echo app('Illuminate\Foundation\Vite')('resources/js/app.js'); ?>
    <!-- Scripts -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
</body>

</html>
<?php /**PATH /test.metheresort.it/resources/views/home.blade.php ENDPATH**/ ?>