<!doctype html>
<html lang="<?php echo e(str_replace('_', '-', app()->getLocale())); ?>">

<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="shortcut icon" href="<?php echo e(asset('images/favicon.png')); ?>" type="image/x-icon">

    <!-- Bootstrap -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">

    <title><?php echo $__env->yieldContent('title', 'Methe Resort'); ?></title>
</head>

<body>

    
    <?php echo $__env->make('partials.Navbar', array_diff_key(get_defined_vars(), ['__data' => 1, '__path' => 1]))->render(); ?>

    
    <main>
        <?php echo $__env->yieldContent('content'); ?>
    </main>

    
    <?php echo $__env->make('partials.Footer', array_diff_key(get_defined_vars(), ['__data' => 1, '__path' => 1]))->render(); ?>


    
    
    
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

    
    <?php echo app('Illuminate\Foundation\Vite')('resources/js/app.js'); ?>

    
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>

</body>

</html>
<?php /**PATH /test.metheresort.it/resources/views/layouts/app.blade.php ENDPATH**/ ?>