<!doctype html>
<html lang="<?php echo e(session('app_locale', app()->getLocale())); ?>">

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


    
    <script>
        document.addEventListener('DOMContentLoaded', function() {

            // --- HEADER SCROLL EFFECT ---
            const header = document.getElementById("header");
            window.addEventListener("scroll", function() {
                if (window.scrollY > 50) {
                    header.classList.add("header-scrolled");
                } else {
                    header.classList.remove("header-scrolled");
                }
            });

            // --- DYNAMIC TRANSLATION ---
            function loadLang(lang) {
                const path = `${window.location.origin}/lang/${lang}.json`;
                fetch(path)
                    .then(res => res.json())
                    .then(translations => {
                        document.querySelectorAll('[data-key]').forEach(el => {
                            const key = el.getAttribute('data-key');
                            if (translations[key]) {
                                el.textContent = translations[key];
                            }
                        });
                    })
                    .catch(err => console.error("Errore caricamento lingua:", err));
            }


            // Lingua iniziale dal server
            const currentLang = '<?php echo e(app()->getLocale()); ?>';
            loadLang(currentLang);

            // Event listener per i link lingua
            document.querySelectorAll('.language-bar a').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const lang = this.textContent.toLowerCase();

                    // Cambia active sui link
                    document.querySelectorAll('.language-bar a').forEach(l => l.classList.remove(
                        'active'));
                    this.classList.add('active');

                    // Carica le traduzioni
                    loadLang(lang);
                });
            });

        });
    </script>


    <?php echo app('Illuminate\Foundation\Vite')('resources/js/app.js'); ?>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>

</body>

</html>
<?php /**PATH /test.metheresort.it/resources/views/layouts/app.blade.php ENDPATH**/ ?>