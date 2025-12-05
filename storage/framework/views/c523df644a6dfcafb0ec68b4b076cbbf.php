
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
                    <li><a href="<?php echo e(url('/privacy')); ?>"
                            data-i18n="footer_privacy"><?php echo e(__('welcome.footer_privacy')); ?></a></li>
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

                    <li class="d-flex align-items-start gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor"
                            class="bi bi-geo-alt-fill" viewBox="0 0 16 16">
                            <path
                                d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6" />
                        </svg>
                        <span>
                            Via Enrico Galvaligi, 74020 Lizzano (TA)
                        </span>
                    </li>

                    <li class="d-flex align-items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor"
                            class="bi bi-telephone-fill" viewBox="0 0 16 16">
                            <path fill-rule="evenodd"
                                d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z" />
                        </svg>
                        <a href="tel:+393273752236">+39 327 375 2236</a>
                    </li>

                    <li class="d-flex align-items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor"
                            class="bi bi-envelope-fill" viewBox="0 0 16 16">
                            <path
                                d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414zM0 4.697v7.104l5.803-3.558zM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586zm3.436-.586L16 11.801V4.697z" />
                        </svg>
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
</footer><?php /**PATH /test.metheresort.it/resources/views/partials/Footer.blade.php ENDPATH**/ ?>