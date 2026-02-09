<!DOCTYPE html>
<html lang="<?php echo e(str_replace('_', '-', app()->getLocale())); ?>">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        
        <!-- 🔴 SEO META TAGS -->
        <!-- Title già presente - importante per SEO -->
        <title inertia><?php echo e(config('app.name', 'Methe Resort')); ?></title>
        
        <!-- Meta Description (sostituisci con la descrizione del tuo resort) -->
        <meta name="description" content="Scopri il Methe Resort, un'esperienza di lusso unica nel cuore della natura. Prenota la tua vacanza da sogno con spa, ristoranti gourmet e attività esclusive.">
        
        <!-- Keywords (opzionale ma utile) -->
        <meta name="keywords" content="resort di lusso, vacanze, spa, hotel 5 stelle, luna di miele, weekend romantico, methe resort">
        
        <!-- Open Graph per social media -->
        <meta property="og:title" content="<?php echo e(config('app.name', 'Methe Resort')); ?>">
        <meta property="og:description" content="Scopri il Methe Resort, un'esperienza di lusso unica nel cuore della natura.">
        <meta property="og:type" content="website">
        <meta property="og:url" content="<?php echo e(url()->current()); ?>">
        <meta property="og:image" content="<?php echo e(asset('images/og-image.jpg')); ?>">
        <meta property="og:site_name" content="<?php echo e(config('app.name', 'Methe Resort')); ?>">
        <meta property="og:locale" content="<?php echo e(str_replace('_', '-', app()->getLocale())); ?>">
        
        <!-- Twitter Card -->
        <meta name="twitter:card" content="summary_large_image">
        <meta name="twitter:title" content="<?php echo e(config('app.name', 'Methe Resort')); ?>">
        <meta name="twitter:description" content="Scopri il Methe Resort, un'esperienza di lusso unica nel cuore della natura.">
        <meta name="twitter:image" content="<?php echo e(asset('images/twitter-image.jpg')); ?>">
        
        <!-- Canonical URL (importante per evitare contenuti duplicati) -->
        <link rel="canonical" href="<?php echo e(url()->current()); ?>">
        
        <!-- Robots -->
        <meta name="robots" content="index, follow">
        
        <!-- Author -->
        <meta name="author" content="<?php echo e(config('app.name', 'Methe Resort')); ?>">
        
        <!-- Geo Tags (se applicabile per hotel/resort) -->
        <meta name="geo.region" content="IT-XX"> <!-- Sostituisci con la tua regione -->
        <meta name="geo.placename" content="Nome Città">
        <meta name="geo.position" content="latitudine;longitudine">
        <meta name="ICBM" content="latitudine, longitudine">
        
        <!-- 🔴 CSRF TOKEN OBBLIGATORIO -->
        <meta name="csrf-token" content="<?php echo e(csrf_token()); ?>">
        <meta http-equiv="Cache-Control" content="no-store, no-cache, must-revalidate">
        <meta http-equiv="Pragma" content="no-cache">
        <meta http-equiv="Expires" content="0">
        
        <!-- Favicon -->
        <link rel="shortcut icon" href="<?php echo e(asset('images/favicon.png')); ?>" type="image/x-icon">
        
        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />

        <!-- Scripts -->
        <!-- Laravel CSRF per JavaScript -->
        <script>
            window.Laravel = <?php echo json_encode([
                'csrfToken' => csrf_token(),
            ]); ?>;
        </script>
        
        <?php echo app('Tighten\Ziggy\BladeRouteGenerator')->generate(); ?>
        <?php echo app('Illuminate\Foundation\Vite')->reactRefresh(); ?>
        <?php echo app('Illuminate\Foundation\Vite')(['resources/js/app.jsx', 'resources/css/app.css']); ?>
        <?php if (!isset($__inertiaSsrDispatched)) { $__inertiaSsrDispatched = true; $__inertiaSsrResponse = app(\Inertia\Ssr\Gateway::class)->dispatch($page); }  if ($__inertiaSsrResponse) { echo $__inertiaSsrResponse->head; } ?>
    </head>
    <body class="font-sans antialiased">
        <?php if (!isset($__inertiaSsrDispatched)) { $__inertiaSsrDispatched = true; $__inertiaSsrResponse = app(\Inertia\Ssr\Gateway::class)->dispatch($page); }  if ($__inertiaSsrResponse) { echo $__inertiaSsrResponse->body; } else { ?><div id="app" data-page="<?php echo e(json_encode($page)); ?>"></div><?php } ?>
    </body>
</html><?php /**PATH C:\Methe\test.metheresort.it\resources\views/app.blade.php ENDPATH**/ ?>