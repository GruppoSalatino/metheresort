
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
                    <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="collapse"
                        data-bs-target="#mobileDropdown1">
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
                    <a href="#" class="btn btn-primary">Scopri di più</a>
                </div>
            </div>
        </div>
    </section>

    
    <footer class="bg-dark text-white pt-5">
        <div class="container">

            
            <div class="row">

                
                <div class="col-md-3 mb-4">
                    <img src="/images/logo-methe-resort-footer.png" alt="Methe Resort" class="img-fluid mb-3">
                    <p>Reception: Lun-Sab 9:00-19:00</p>
                </div>

                
                <div class="col-md-3 mb-4">
                    <h5>Link Utili</h5>
                    <ul class="list-unstyled">
                        <li><a href="/" class="text-white text-decoration-none">Home</a></li>
                        <li><a href="/faq" class="text-white text-decoration-none">F.A.Q.</a></li>
                        <li><a href="/terms" class="text-white text-decoration-none">Termini e Condizioni</a></li>
                        <li><a href="/privacy" class="text-white text-decoration-none">Privacy Policy</a></li>
                    </ul>
                </div>

                
                <div class="col-md-3 mb-4">
                    <h5>Villette</h5>
                    <ul class="list-unstyled">
                        <li><a href="/verdeca" class="text-white text-decoration-none">Verdeca</a></li>
                        <li><a href="/minutolo" class="text-white text-decoration-none">Minutolo</a></li>
                        <li><a href="/malvasia" class="text-white text-decoration-none">Malvasia</a></li>
                        <li><a href="/negroamaro" class="text-white text-decoration-none">Negroamaro</a></li>
                        <li><a href="/primitivo" class="text-white text-decoration-none">Primitivo</a></li>
                    </ul>
                </div>

                
                <div class="col-md-3 mb-4">
                    <h5>Contatti</h5>
                    <ul class="list-unstyled">
                        <li><span class="me-2">📍</span>Via Roma 123, Puglia</li>
                        <li><span class="me-2">📞</span><a href="tel:+390801234567"
                                class="text-white text-decoration-none">+39 080 1234567</a></li>
                        <li><span class="me-2">✉️</span><a href="mailto:info@metheresort.it"
                                class="text-white text-decoration-none">info@metheresort.it</a></li>
                    </ul>
                </div>

            </div>

            <hr class="border-light">

            
            <div class="d-flex flex-column flex-md-row justify-content-between py-3">
                <div>&copy; <?php echo e(date('Y')); ?> Methe Resort. Tutti i diritti riservati.</div>
                <div>Designed by YourCompany</div>
            </div>

        </div>
    </footer>


    
    <script>
        window.addEventListener("scroll", function() {
            const header = document.getElementById("header");
            if (window.scrollY > 50) {
                header.classList.add("header-scrolled");
            } else {
                header.classList.remove("header-scrolled");
            }
        });
        document.querySelectorAll('.offcanvas .dropdown-toggle').forEach(function(dropToggle) {
            dropToggle.addEventListener('click', function(e) {
                e.preventDefault();
                const parent = this.parentElement;
                parent.classList.toggle('show');
            });
        });

        document.addEventListener('click', function(event) {
            const offcanvas = document.getElementById('mobileMenu');
            const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvas);

            // Se l'elemento cliccato non è dentro la offcanvas e la offcanvas è aperta
            if (bsOffcanvas && !offcanvas.contains(event.target) && offcanvas.classList.contains('show')) {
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