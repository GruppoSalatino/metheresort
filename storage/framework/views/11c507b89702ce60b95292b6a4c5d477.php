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

                    <span class="dropdown-arrow ms-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                            class="bi bi-chevron-down" viewBox="0 0 16 16">
                            <path fill-rule="evenodd"
                                d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708" />
                        </svg>
                    </span>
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

        <!-- Hamburger mobile con SVG personalizzato -->
        <button class="navbar-toggler border-0" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileMenu"
            aria-controls="mobileMenu" aria-label="Toggle navigation">

            <!-- SVG personalizzato -->
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" class="bi bi-list navbar-toggler-icon"
                viewBox="0 0 16 16">
                <path fill-rule="evenodd"
                    d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5" />
            </svg>
        </button>


        <!-- Menu desktop -->
        <div class="collapse navbar-collapse justify-content-end">
            <ul class="navbar-nav mb-2 mb-lg-0">
                <li class="nav-item">
                    <a class="nav-link" href="<?php echo e(url('/')); ?>" data-i18n="HOME">
                        <span class="dropdown-text"><?php echo e(__('welcome.HOME')); ?></span>
                    </a>
                </li>
                <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle" id="nav-villette" href="#" role="button"
                        data-bs-toggle="dropdown" data-i18n="LE_VILLETTE">
                        <span class="dropdown-text"><?php echo e(__('welcome.LE_VILLETTE')); ?></span>
                        <span class="dropdown-arrow ms-1">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                                class="bi bi-chevron-down" viewBox="0 0 16 16">
                                <path fill-rule="evenodd"
                                    d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708" />
                            </svg>
                        </span>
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
                        <span class="dropdown-text"><?php echo e(__('welcome.SERVIZI')); ?></span>
                        <span class="dropdown-arrow ms-1">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                                class="bi bi-chevron-down" viewBox="0 0 16 16">
                                <path fill-rule="evenodd"
                                    d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708" />
                            </svg>
                        </span>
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
                    <a class="nav-link" href="<?php echo e(url('/contatti')); ?>" data-i18n="CONTATTI">
                        <span class="dropdown-text"><?php echo e(__('welcome.CONTATTI')); ?></span>
                    </a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="<?php echo e(url('/faq')); ?>" data-i18n="F.A.Q.">
                        <span class="dropdown-text"><?php echo e(__('welcome.F.A.Q.')); ?></span>
                    </a>
                </li>
            </ul>
            <!-- Bottone Prenota normale per schermi grandi (>= 1200px) -->
            <a class="btn btn-accent ms-3 d-none d-xl-inline-block" href="#" data-bs-toggle="modal"
                data-bs-target="#prenotaModal" data-i18n="PRENOTA">
                <?php echo e(__('welcome.PRENOTA')); ?>

            </a>

            <!-- Bottone Prenota compatto per schermi medi (992px - 1199px) -->
            <a class="btn btn-accent btn-accent-compact ms-2 d-none d-lg-inline-block d-xl-none" href="#"
                data-bs-toggle="modal" data-bs-target="#prenotaModal" data-i18n="PRENOTA">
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

                <span class="dropdown-arrow ms-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                        class="bi bi-chevron-down" viewBox="0 0 16 16">
                        <path fill-rule="evenodd"
                            d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708" />
                    </svg>
                </span>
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
                <a class="nav-link active" href="<?php echo e(url('/')); ?>" data-i18n="HOME">
                    <span class="dropdown-text"><?php echo e(__('welcome.HOME')); ?></span>
                </a>
            </li>
            <li class="nav-item">
                <a class="nav-link dropdown-toggle mobile-dropdown-trigger" href="javascript:void(0);"
                    data-i18n="LE_VILLETTE">
                    <span class="dropdown-text"><?php echo e(__('welcome.LE_VILLETTE')); ?></span>
                    <span class="dropdown-arrow ms-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                            class="bi bi-chevron-down" viewBox="0 0 16 16">
                            <path fill-rule="evenodd"
                                d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708" />
                        </svg>
                    </span>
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
                    <span class="dropdown-text"><?php echo e(__('welcome.SERVIZI')); ?></span>
                    <span class="dropdown-arrow ms-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                            class="bi bi-chevron-down" viewBox="0 0 16 16">
                            <path fill-rule="evenodd"
                                d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708" />
                        </svg>
                    </span>
                </a>
                <div class="mobile-dropdown-container">
                    <ul class="mobile-dropdown-menu">
                        <li><a class="dropdown-item" href="<?php echo e(url('/ristorante')); ?>" data-i18n="RISTORANTE">
                                <span class="dropdown-text"><?php echo e(__('welcome.RISTORANTE')); ?></span>
                            </a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/eventi')); ?>" data-i18n="EVENTI">
                                <span class="dropdown-text"><?php echo e(__('welcome.EVENTI')); ?></span>
                            </a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/resort&spa')); ?>" data-i18n="RESORT&SPA">
                                <span class="dropdown-text"><?php echo e(__('welcome.RESORT&SPA')); ?></span>
                            </a></li>
                    </ul>
                </div>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="<?php echo e(url('/contatti')); ?>" data-i18n="CONTATTI">
                    <span class="dropdown-text"><?php echo e(__('welcome.CONTATTI')); ?></span>
                </a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="<?php echo e(url('/faq')); ?>" data-i18n="F.A.Q.">
                    <span class="dropdown-text"><?php echo e(__('welcome.F.A.Q.')); ?></span>
                </a>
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

        const baseUrl = "<?php echo e(url('/')); ?>";

        // Funzione per cambiare l'icona
        function updateDropdownIcon(arrowElement, isOpen) {
            if (arrowElement) {
                if (isOpen) {
                    arrowElement.innerHTML = `
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-up" viewBox="0 0 16 16">
                            <path fill-rule="evenodd" d="M7.646 4.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1-.708.708L8 5.707l-5.646 5.647a.5.5 0 0 1-.708-.708z"/>
                        </svg>
                    `;
                } else {
                    arrowElement.innerHTML = `
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-down" viewBox="0 0 16 16">
                            <path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"/>
                        </svg>
                    `;
                }
            }
        }

        // Funzione per ricreare le icone nei dropdown
        function recreateDropdownIcons() {
            // Ricrea icone per dropdown desktop
            const desktopDropdowns = document.querySelectorAll('#header .nav-item.dropdown .dropdown-toggle');
            desktopDropdowns.forEach(toggle => {
                if (!toggle.querySelector('.dropdown-arrow')) {
                    const arrow = document.createElement('span');
                    arrow.className = 'dropdown-arrow ms-1';
                    arrow.innerHTML = `
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-down" viewBox="0 0 16 16">
                            <path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"/>
                        </svg>
                    `;
                    toggle.appendChild(arrow);
                }
            });

            // Ricrea icone per dropdown mobile
            const mobileDropdowns = document.querySelectorAll(
                '.mobile-dropdown-trigger, .language-dropdown-mobile .dropdown-toggle');
            mobileDropdowns.forEach(toggle => {
                if (!toggle.querySelector('.dropdown-arrow')) {
                    const arrow = document.createElement('span');
                    arrow.className = 'dropdown-arrow ms-1';
                    arrow.innerHTML = `
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-down" viewBox="0 0 16 16">
                            <path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"/>
                        </svg>
                    `;
                    toggle.appendChild(arrow);
                }
            });
        }

        // --- Rimuovi frecce Bootstrap native ---
        document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
            toggle.classList.add('no-bootstrap-arrow');
        });

        // --- Gestione rotazione icone dropdown desktop ---
        const desktopDropdowns = document.querySelectorAll('#header .nav-item.dropdown, .language-dropdown');

        desktopDropdowns.forEach(dropdown => {
            const toggle = dropdown.querySelector('.dropdown-toggle');
            const arrow = dropdown.querySelector('.dropdown-arrow');

            if (toggle && arrow) {
                // Gestione eventi Bootstrap per desktop
                dropdown.addEventListener('show.bs.dropdown', function() {
                    updateDropdownIcon(arrow, true);
                });

                dropdown.addEventListener('hide.bs.dropdown', function() {
                    updateDropdownIcon(arrow, false);
                });
            }
        });

        // Gestione hover per desktop (solo per menu principale)
        if (window.innerWidth >= 992) {
            const mainMenuDropdowns = document.querySelectorAll('#header .navbar-nav .nav-item.dropdown');

            mainMenuDropdowns.forEach(dropdown => {
                const arrow = dropdown.querySelector('.dropdown-arrow');

                dropdown.addEventListener('mouseenter', function() {
                    if (arrow) {
                        updateDropdownIcon(arrow, true);
                    }
                });

                dropdown.addEventListener('mouseleave', function() {
                    if (!dropdown.classList.contains('show') && arrow) {
                        updateDropdownIcon(arrow, false);
                    }
                });
            });

            // Per il dropdown lingua (hover)
            const langDropdown = document.querySelector('.language-dropdown');
            if (langDropdown) {
                const langArrow = langDropdown.querySelector('.dropdown-arrow');

                langDropdown.addEventListener('mouseenter', function() {
                    if (langArrow) {
                        updateDropdownIcon(langArrow, true);
                    }
                });

                langDropdown.addEventListener('mouseleave', function() {
                    if (!langDropdown.classList.contains('show') && langArrow) {
                        updateDropdownIcon(langArrow, false);
                    }
                });
            }
        }

        // Gestione resize per togglare comportamento hover
        window.addEventListener('resize', function() {
            const allDropdowns = document.querySelectorAll(
                '#header .nav-item.dropdown, .language-dropdown');

            allDropdowns.forEach(dropdown => {
                const arrow = dropdown.querySelector('.dropdown-arrow');
                if (arrow) {
                    if (window.innerWidth >= 992) {
                        // Desktop: rotazione su hover per menu principale
                        if (dropdown.classList.contains('show') || dropdown.matches(':hover')) {
                            updateDropdownIcon(arrow, true);
                        } else {
                            updateDropdownIcon(arrow, false);
                        }
                    } else {
                        // Mobile: rotazione solo se show
                        if (dropdown.classList.contains('show')) {
                            updateDropdownIcon(arrow, true);
                        } else {
                            updateDropdownIcon(arrow, false);
                        }
                    }
                }
            });
        });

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
                            updateDropdownIcon(openArrow, false);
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
                    updateDropdownIcon(arrow, false);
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
                    updateDropdownIcon(arrow, true);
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
                    updateDropdownIcon(arrow, false);
                } else {
                    langMenu.classList.add('show');
                    langMenu.style.height = langMenu.scrollHeight + 'px';
                    updateDropdownIcon(arrow, true);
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
                    updateDropdownIcon(arrow, false);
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
                    updateDropdownIcon(arrow, false);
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
                    `<span class="me-1">${localesData[locale].emoji}</span>${localesData[locale].label} 
                    <span class="dropdown-arrow ms-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-down" viewBox="0 0 16 16">
                            <path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"/>
                        </svg>
                    </span>`;

                document.querySelector('#mobileLanguageDropdown').innerHTML =
                    `<span class="me-1">${localesData[locale].emoji}</span>${localesData[locale].label} 
                    <span class="dropdown-arrow ms-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-down" viewBox="0 0 16 16">
                            <path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"/>
                        </svg>
                    </span>`;

                // Aggiorna visibilità delle lingue nel dropdown
                document.querySelectorAll(
                        '.language-dropdown .dropdown-item, .language-dropdown-mobile .dropdown-item'
                    )
                    .forEach(item => {
                        item.style.display = (item.dataset.locale === locale) ? 'none' :
                            'flex';
                    });

                // Aggiorna testi della pagina (welcome + villette)
                Promise.all([
                        fetch(`${baseUrl}/lang/${locale}/welcome`).then(res => res.json()),
                        fetch(`${baseUrl}/lang/${locale}/villette`).then(res => res.json())
                    ])
                    .then(([welcomeTranslations, villetteTranslations]) => {
                        // Combina le traduzioni
                        const translations = {
                            ...welcomeTranslations,
                            ...villetteTranslations
                        };

                        // Aggiorna tutti gli elementi con data-i18n
                        document.querySelectorAll('[data-i18n]').forEach(el => {
                            const key = el.dataset.i18n;
                            if (translations[key]) {
                                const textSpan = el.querySelector('.dropdown-text');
                                if (textSpan) {
                                    textSpan.textContent = translations[key];
                                } else {
                                    el.textContent = translations[key];
                                }
                            }
                        });

                        // Ricrea le icone dopo l'aggiornamento
                        setTimeout(recreateDropdownIcons, 50);
                    })
                    .catch(error => {
                        console.error('Errore nel cambio lingua:', error);
                        recreateDropdownIcons();
                    });

            });
        });

        // Inizializza le icone al caricamento
        recreateDropdownIcons();

    });
</script>
<?php /**PATH /test.metheresort.it/resources/views/partials/Navbar.blade.php ENDPATH**/ ?>