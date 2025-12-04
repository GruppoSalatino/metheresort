<nav id="header" class="navbar navbar-expand-lg navbar-dark header-transparent fixed-top">
    <div class="container-fluid">

        <!-- Logo + Lingua affiancata -->
        <div class="d-flex align-items-center">
            <!-- Logo -->
            <a class="navbar-brand" href="/it/home">
                <img src="<?php echo e(asset('images/logo-methe-resort.png')); ?>" alt="Methe Resort" style="height: 40px;">
            </a>

            <?php
                $locales = [
                    'it' => ['label' => 'IT', 'emoji' => '🇮🇹'],
                    'en' => ['label' => 'EN', 'emoji' => '🇬🇧'],
                    'de' => ['label' => 'DE', 'emoji' => '🇩🇪'],
                    'fr' => ['label' => 'FR', 'emoji' => '🇫🇷'],
                ];
                $currentLocale = App::getLocale();
            ?>

            <!-- Lingua desktop accanto al logo -->
            <div class="nav-item dropdown language-dropdown d-none d-lg-block ms-2">
                <a class="nav-link dropdown-toggle d-flex align-items-center" href="#" role="button"
                    id="languageDropdown" data-bs-toggle="dropdown" aria-expanded="false">
                    <span class="me-1"><?php echo e($locales[$currentLocale]['emoji']); ?></span>
                    <?php echo e(strtoupper($currentLocale)); ?>

                </a>
                <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="languageDropdown">
                    <?php $__currentLoopData = $locales; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $code => $locale): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
                        <li>
                            <a class="dropdown-item d-flex align-items-center change-language <?php if($code == $currentLocale): ?> active <?php endif; ?>"
                                href="#" data-locale="<?php echo e($code); ?>">
                                <span class="me-2"><?php echo e($locale['emoji']); ?></span>
                                <?php echo e($locale['label']); ?>

                            </a>
                        </li>
                    <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
                </ul>
            </div>
        </div>


        <!-- Hamburger mobile -->
        <button class="navbar-toggler border-0" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileMenu"
            aria-controls="mobileMenu" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>

        <!-- Menu desktop -->
        <div class="collapse navbar-collapse justify-content-end">
            <ul class="navbar-nav mb-2 mb-lg-0">
                <li class="nav-item">
                    <a class="nav-link" href="<?php echo e(url('/')); ?>" data-i18n="HOME"><?php echo e(__('welcome.HOME')); ?></a>
                </li>
                <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle" id="nav-villette" href="#" role="button"
                        data-bs-toggle="dropdown" data-i18n="LE_VILLETTE">
                        <?php echo e(__('welcome.LE_VILLETTE')); ?>

                    </a>
                    <ul class="dropdown-menu dropdown-menu-end">
                        <li><a class="dropdown-item" href="<?php echo e(url('/malvasia')); ?>">MALVASIA</a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/minutolo')); ?>">MINUTOLO</a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/verdeca')); ?>">VERDECA</a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/negroamaro')); ?>">NEGROAMARO</a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/primitivo')); ?>">PRIMITIVO</a></li>
                    </ul>
                </li>
                <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle" id="nav-servizi" href="#" role="button"
                        data-bs-toggle="dropdown" data-i18n="SERVIZI">
                        <?php echo e(__('welcome.SERVIZI')); ?>

                    </a>
                    <ul class="dropdown-menu dropdown-menu-end">
                        <li><a class="dropdown-item" href="<?php echo e(url('/ristorante')); ?>"
                                data-i18n="RISTORANTE"><?php echo e(__('welcome.RISTORANTE')); ?></a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/eventi')); ?>"
                                data-i18n="EVENTI"><?php echo e(__('welcome.EVENTI')); ?></a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/resort&spa')); ?>"
                                data-i18n="RESORT&SPA"><?php echo e(__('welcome.RESORT&SPA')); ?></a></li>
                    </ul>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="<?php echo e(url('/contatti')); ?>"
                        data-i18n="CONTATTI"><?php echo e(__('welcome.CONTATTI')); ?></a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="<?php echo e(url('/faq')); ?>" data-i18n="F.A.Q."><?php echo e(__('welcome.F.A.Q.')); ?></a>
                </li>
            </ul>
            <!-- Bottone Prenota visibile e separato -->
            <a class="btn btn-accent ms-3" href="#" data-bs-toggle="modal" data-bs-target="#prenotaModal"
                data-i18n="PRENOTA">
                <?php echo e(__('welcome.PRENOTA')); ?>

            </a>
        </div>
    </div>
</nav>

<!-- Offcanvas mobile -->
<div class="offcanvas offcanvas-end" tabindex="-1" id="mobileMenu" aria-labelledby="mobileMenuLabel">
    <div class="offcanvas-header">
        <h5 class="offcanvas-title" id="mobileMenuLabel">
            <img src="<?php echo e(asset('images/logo-methe-resort.png')); ?>" alt="Methe Resort" style="height: 30px;">
        </h5>
        <button type="button" class="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
    </div>
    <div class="offcanvas-body">

        <!-- Lingua mobile -->
        <div class="nav-item dropdown language-dropdown-mobile mb-3">
            <a class="nav-link dropdown-toggle d-flex align-items-center" href="#" role="button"
                id="mobileLanguageDropdown">
                <span class="me-1"><?php echo e($locales[$currentLocale]['emoji']); ?></span>
                <?php echo e(strtoupper($currentLocale)); ?>

                <span class="dropdown-arrow">▼</span>
            </a>
            <ul class="dropdown-menu" aria-labelledby="mobileLanguageDropdown">
                <?php $__currentLoopData = $locales; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $code => $locale): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
                    <li>
                        <a class="dropdown-item d-flex align-items-center change-language <?php if($code == $currentLocale): ?> active <?php endif; ?>"
                            href="#" data-locale="<?php echo e($code); ?>">
                            <span class="me-2"><?php echo e($locale['emoji']); ?></span>
                            <?php echo e($locale['label']); ?>

                        </a>
                    </li>
                <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
            </ul>
        </div>

        <!-- Menu mobile -->
        <ul class="navbar-nav">
            <li class="nav-item">
                <a class="nav-link active" href="<?php echo e(url('/')); ?>" data-i18n="HOME"><?php echo e(__('welcome.HOME')); ?></a>
            </li>
            <li class="nav-item">
                <a class="nav-link dropdown-toggle mobile-dropdown-trigger" href="javascript:void(0);"
                    data-i18n="LE_VILLETTE">
                    <span><?php echo e(__('welcome.LE_VILLETTE')); ?></span>
                    <span class="dropdown-arrow" style="font-size: 0.7rem;">▼</span>
                </a>
                <div class="mobile-dropdown-container">
                    <ul class="mobile-dropdown-menu">
                        <li><a class="dropdown-item" href="<?php echo e(url('/malvasia')); ?>">MALVASIA</a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/minutolo')); ?>">MINUTOLO</a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/verdeca')); ?>">VERDECA</a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/negroamaro')); ?>">NEGROAMARO</a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/primitivo')); ?>">PRIMITIVO</a></li>
                    </ul>
                </div>
            </li>
            <li class="nav-item">
                <a class="nav-link dropdown-toggle mobile-dropdown-trigger" href="javascript:void(0);"
                    data-i18n="SERVIZI">
                    <span><?php echo e(__('welcome.SERVIZI')); ?></span>
                    <span class="dropdown-arrow" style="font-size: 0.7rem;">▼</span>
                </a>
                <div class="mobile-dropdown-container">
                    <ul class="mobile-dropdown-menu">
                        <li><a class="dropdown-item" href="<?php echo e(url('/ristorante')); ?>" data-i18n="RISTORANTE"><?php echo e(__('welcome.RISTORANTE')); ?></a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/minutolo')); ?>" data-i18n="EVENTI"><?php echo e(__('welcome.EVENTI')); ?></a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/verdeca')); ?>" data-i18n="RESORT&SPA"><?php echo e(__('welcome.RESORT&SPA')); ?></a></li>
                    </ul>
                </div>
            </li>
            <li class="nav-item">
                <a class="nav-link dropdown-toggle" id="nav-servizi" href="#" role="button"
                    data-bs-toggle="dropdown" data-i18n="SERVIZI">
                    <?php echo e(__('welcome.SERVIZI')); ?>

                </a>
                <ul class="dropdown-menu dropdown-menu-end">
                    <li><a class="dropdown-item" href="<?php echo e(url('/ristorante')); ?>"
                            data-i18n="RISTORANTE"><?php echo e(__('welcome.RISTORANTE')); ?></a></li>
                    <li><a class="dropdown-item" href="<?php echo e(url('/eventi')); ?>"
                            data-i18n="EVENTI"><?php echo e(__('welcome.EVENTI')); ?></a></li>
                    <li><a class="dropdown-item" href="<?php echo e(url('/resort&spa')); ?>"
                            data-i18n="RESORT&SPA"><?php echo e(__('welcome.RESORT&SPA')); ?></a></li>
                </ul>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="<?php echo e(url('/contatti')); ?>"
                    data-i18n="CONTATTI"><?php echo e(__('welcome.CONTATTI')); ?></a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="<?php echo e(url('/faq')); ?>" data-i18n="F.A.Q."><?php echo e(__('welcome.F.A.Q.')); ?></a>
            </li>
        </ul>
        <!-- Bottone Prenota mobile -->
        <a class="btn btn-accent mt-4" href="#" data-bs-toggle="modal" data-bs-target="#prenotaModal"
            data-i18n="PRENOTA">
            <?php echo e(__('welcome.PRENOTA')); ?>

        </a>
    </div>
</div>

<!-- Script dropdown + cambio lingua -->
<script>
    document.addEventListener('DOMContentLoaded', function() {

        const localesData = {
            it: {
                emoji: '🇮🇹',
                label: 'IT'
            },
            en: {
                emoji: '🇬🇧',
                label: 'EN'
            },
            de: {
                emoji: '🇩🇪',
                label: 'DE'
            },
            fr: {
                emoji: '🇫🇷',
                label: 'FR'
            }
        };

        const baseUrl = "<?php echo e(url('/')); ?>"; // Laravel base URL (gestisce eventuale /public)

        // --- Dropdown Villette mobile ---
        const triggers = document.querySelectorAll('.mobile-dropdown-trigger');
        triggers.forEach(trigger => {
            const container = trigger.nextElementSibling;
            const arrow = trigger.querySelector('.dropdown-arrow');
            trigger.addEventListener('click', function(e) {
                e.preventDefault();
                const isOpen = container.classList.contains('open');
                document.querySelectorAll('.mobile-dropdown-container.open').forEach(
                    openContainer => {
                        if (openContainer !== container) {
                            const openArrow = openContainer.previousElementSibling
                                .querySelector('.dropdown-arrow');
                            openContainer.style.height = openContainer.offsetHeight + 'px';
                            openContainer.style.overflow = 'hidden';
                            if (openArrow) openArrow.style.transform = 'rotate(0deg)';
                            setTimeout(() => openContainer.style.transition =
                                'height 0.3s ease', 10);
                            setTimeout(() => openContainer.style.height = '0px', 20);
                            setTimeout(() => {
                                openContainer.classList.remove('open');
                                openContainer.style.display = 'none';
                                openContainer.style.height = '';
                                openContainer.style.transition = '';
                                openContainer.style.overflow = '';
                            }, 350);
                        }
                    });

                if (isOpen) {
                    container.style.height = container.offsetHeight + 'px';
                    container.style.overflow = 'hidden';
                    if (arrow) arrow.style.transform = 'rotate(0deg)';
                    setTimeout(() => container.style.transition = 'height 0.3s ease', 10);
                    setTimeout(() => container.style.height = '0px', 20);
                    setTimeout(() => {
                        container.classList.remove('open');
                        container.style.display = 'none';
                        container.style.height = '';
                        container.style.transition = '';
                        container.style.overflow = '';
                    }, 350);
                } else {
                    container.style.display = 'block';
                    container.classList.add('open');
                    const contentHeight = container.scrollHeight;
                    container.style.height = '0px';
                    container.style.overflow = 'hidden';
                    if (arrow) arrow.style.transform = 'rotate(180deg)';
                    setTimeout(() => container.style.transition = 'height 0.3s ease', 10);
                    setTimeout(() => container.style.height = contentHeight + 'px', 20);
                    setTimeout(() => {
                        container.style.height = 'auto';
                        container.style.overflow = 'visible';
                    }, 350);
                }
            });
        });

        // --- Dropdown Lingua mobile ---
        const langTrigger = document.getElementById('mobileLanguageDropdown');
        if (langTrigger) {
            const langMenu = langTrigger.nextElementSibling;
            const arrow = langTrigger.querySelector('.dropdown-arrow');
            langTrigger.addEventListener('click', function(e) {
                e.preventDefault();
                const isOpen = langMenu.classList.contains('show');
                if (isOpen) {
                    langMenu.classList.remove('show');
                    langMenu.style.height = '0px';
                    if (arrow) arrow.style.transform = 'rotate(0deg)';
                } else {
                    langMenu.classList.add('show');
                    langMenu.style.height = langMenu.scrollHeight + 'px';
                    if (arrow) arrow.style.transform = 'rotate(180deg)';
                }
            });
        }

        // --- Chiudi dropdown cliccando fuori ---
        document.addEventListener('click', function(e) {
            // Villette mobile
            triggers.forEach(trigger => {
                const container = trigger.nextElementSibling;
                const arrow = trigger.querySelector('.dropdown-arrow');
                if (container.classList.contains('open') && !container.contains(e.target) && !
                    trigger.contains(e.target)) {
                    container.style.height = container.offsetHeight + 'px';
                    container.style.overflow = 'hidden';
                    if (arrow) arrow.style.transform = 'rotate(0deg)';
                    setTimeout(() => container.style.transition = 'height 0.3s ease', 10);
                    setTimeout(() => container.style.height = '0px', 20);
                    setTimeout(() => {
                        container.classList.remove('open');
                        container.style.display = 'none';
                        container.style.height = '';
                        container.style.transition = '';
                        container.style.overflow = '';
                    }, 350);
                }
            });

            // Lingua mobile
            if (langTrigger) {
                const langMenu = langTrigger.nextElementSibling;
                const arrow = langTrigger.querySelector('.dropdown-arrow');
                if (langMenu.classList.contains('show') && !langTrigger.contains(e.target) && !langMenu
                    .contains(e.target)) {
                    langMenu.classList.remove('show');
                    langMenu.style.height = '0px';
                    if (arrow) arrow.style.transform = 'rotate(0deg)';
                }
            }
        });

        // --- Cambio lingua + aggiornamento testi + bandiere + active ---
        document.querySelectorAll('.change-language').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const locale = this.dataset.locale;

                // Aggiorna active
                document.querySelectorAll('.change-language').forEach(l => l.classList.remove(
                    'active'));
                this.classList.add('active');

                // Aggiorna dropdown corrente (desktop e mobile)
                document.querySelector('#languageDropdown').innerHTML =
                    `<span class="me-1">${localesData[locale].emoji}</span>${localesData[locale].label}`;
                document.querySelector('#mobileLanguageDropdown').innerHTML =
                    `<span class="me-1">${localesData[locale].emoji}</span>${localesData[locale].label} <span class="dropdown-arrow">▼</span>`;

                // Aggiorna visibilità delle lingue nel dropdown
                document.querySelectorAll(
                        '.language-dropdown .dropdown-item, .language-dropdown-mobile .dropdown-item'
                    )
                    .forEach(item => {
                        item.style.display = (item.dataset.locale === locale) ? 'none' :
                            'flex';
                    });

                // Aggiorna testi della pagina
                fetch(`${baseUrl}/lang/${locale}/welcome`)
                    .then(res => res.json())
                    .then(translations => {
                        document.querySelectorAll('[data-i18n]').forEach(el => {
                            const key = el.dataset.i18n;
                            if (translations[key]) el.textContent = translations[
                                key];
                        });
                    });
            });
        });

    });
</script>
<?php /**PATH /test.metheresort.it/resources/views/partials/Navbar.blade.php ENDPATH**/ ?>