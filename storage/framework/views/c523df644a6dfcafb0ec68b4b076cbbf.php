
<footer class="footer-section">
    <div class="container">

        
        <div class="footer-top d-flex flex-wrap justify-content-center gap-4">

            
            <div class="footer-col footer-card text-center">
                <img src="<?php echo e(asset('images/logo-methe-resort-footer.png')); ?>" alt="Methe Resort"
                    class="logo-footer img-fluid" />
                <p class="footer-description" data-i18n="footer_reception_hours">
                    <?php echo e(__('welcome.footer_reception_hours')); ?>

                </p>
            </div>

            
            <div class="footer-col">
                <h3 data-i18n="footer_links_title"><?php echo e(__('welcome.footer_links_title')); ?></h3>
                <ul class="list-unstyled">
                    <li><a href="<?php echo e(url('/')); ?>" data-i18n="footer_home"><?php echo e(__('welcome.footer_home')); ?></a></li>
                    <li><a href="<?php echo e(url('/faq')); ?>" data-i18n="footer_faq"><?php echo e(__('welcome.footer_faq')); ?></a></li>
                    <li><a href="<?php echo e(url('/terms')); ?>" data-i18n="footer_terms"><?php echo e(__('welcome.footer_terms')); ?></a></li>
                    <li><a href="<?php echo e(url('/privacy')); ?>" data-i18n="footer_privacy"><?php echo e(__('welcome.footer_privacy')); ?></a></li>
                </ul>
            </div>

            
            <div class="footer-col">
                <h3 data-i18n="footer_villette_title"><?php echo e(__('welcome.footer_villette_title')); ?></h3>
                <ul class="list-unstyled">
                    <li><a href="<?php echo e(url('/verdeca')); ?>" data-i18n="villas.verdeca">Verdeca</a></li>
                    <li><a href="<?php echo e(url('/minutolo')); ?>" data-i18n="villas.minutolo">Minutolo</a></li>
                    <li><a href="<?php echo e(url('/malvasia')); ?>" data-i18n="villas.malvasia">Malvasia</a></li>
                    <li><a href="<?php echo e(url('/negroamaro')); ?>" data-i18n="villas.negroamaro">Negroamaro</a></li>
                    <li><a href="<?php echo e(url('/primitivo')); ?>" data-i18n="villas.primitivo">Primitivo</a></li>
                </ul>
            </div>

            
            <div class="footer-col">
                <h3 data-i18n="footer_contact_title"><?php echo e(__('welcome.footer_contact_title')); ?></h3>
                <ul class="contact-list list-unstyled">

                    <li class="d-flex align-items-center gap-2">
                        <i class="bi bi-geo-alt-fill"></i>
                        <span>
                            Via Enrico Galvaligi, 74020 Lizzano (TA)
                        </span>
                    </li>

                    <li class="d-flex align-items-center gap-2">
                        <i class="bi bi-telephone-fill"></i>
                        <a href="tel:+393273752236">+39 327 375 2236</a>
                    </li>

                    <li class="d-flex align-items-center gap-2">
                        <i class="bi bi-envelope-fill"></i>
                        <a href="mailto:info@metheresort.it" data-i18n="email">
                            info@metheresort.it
                        </a>
                    </li>
                </ul>
            </div>

        </div>

        <hr class="footer-divider">

        
        <div class="footer-bottom d-flex justify-content-between flex-wrap gap-2">
            <div data-i18n="footer_copyright">
                <?php echo e(__('welcome.footer_copyright')); ?>

            </div>

            <div data-i18n="footer_designed_by">
                <?php echo e(__('welcome.footer_designed_by')); ?>

            </div>
        </div>

    </div>
</footer>
<?php /**PATH /test.metheresort.it/resources/views/partials/Footer.blade.php ENDPATH**/ ?>