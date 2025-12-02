<?php $__env->startSection('title', 'Villetta Malvasia'); ?>

<?php $__env->startSection('content'); ?>

    
    <section id="malvasia-hero"
        class="hero-section d-flex align-items-center justify-content-center text-center text-white">
        <div class="container">
            <h1 class="display-4 fw-bold"><?php echo e(__('MALVASIA')); ?></h1>
            <p class="lead">
                <?php echo e(__('Scopri la nostra villa Malvasia, un\'oasi di comfort e stile immersa nella natura.')); ?>

            </p>
        </div>
    </section>

    
    <section id="malvasia-info" class="info-section py-5">
        <div class="container">
            <div class="row">
                <div class="col-md-6">
                    <h2 class="fw-bold">Benvenuti a Malvasia</h2>
                    <p>La villa Malvasia offre un'esperienza unica con i suoi spazi eleganti e servizi moderni.
                        Godetevi il relax in un ambiente accogliente e raffinato, ideale per famiglie e gruppi di amici.</p>
                </div>
                <div class="col-md-6">
                    <img src="<?php echo e(asset('images/malvasia.jpg')); ?>" alt="<?php echo e(__('Villa Malvasia')); ?>"
                        class="img-fluid rounded">
                </div>
            </div>
        </div>
    </section>

<?php $__env->stopSection(); ?>

<?php echo $__env->make('layouts.app', array_diff_key(get_defined_vars(), ['__data' => 1, '__path' => 1]))->render(); ?><?php /**PATH /test.metheresort.it/resources/views/pages/malvasia.blade.php ENDPATH**/ ?>