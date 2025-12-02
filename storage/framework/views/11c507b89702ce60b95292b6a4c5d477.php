<nav id="header" class="navbar navbar-expand-lg navbar-dark header-transparent fixed-top">
    <div class="container-fluid">

        <!-- Logo -->
        <a class="navbar-brand" href="<?php echo e(url('/')); ?>">
            <img src="<?php echo e(asset('images/logo-methe-resort.png')); ?>" alt="Methe Resort" style="height: 40px;">
        </a>

        <!-- Barra lingua desktop -->
        <div class="language-bar d-none d-lg-flex">
            <?php $__currentLoopData = ['it', 'en', 'de', 'fr']; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $l): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
                <a href="javascript:void(0);"
                   class="lang-switch <?php echo e(app()->getLocale() === $l ? 'active' : ''); ?>"
                   data-lang="<?php echo e($l); ?>">
                    <?php echo e(strtoupper($l)); ?>

                </a>
            <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
        </div>

        <!-- Hamburger mobile -->
        <button class="navbar-toggler border-0" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileMenu"
            aria-controls="mobileMenu" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>

        <!-- Menu desktop -->
        <div class="collapse navbar-collapse justify-content-end">
            <ul class="navbar-nav mb-2 mb-lg-0">
                <li class="nav-item"><a class="nav-link active" href="<?php echo e(url('/')); ?>" data-translate="HOME">HOME</a></li>
                <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" data-translate="LE VILLETTE">LE VILLETTE</a>
                    <ul class="dropdown-menu dropdown-menu-end">
                        <li><a class="dropdown-item" href="<?php echo e(url('/malvasia')); ?>">MALVASIA</a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/minutolo')); ?>">MINUTOLO</a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/verdeca')); ?>">VERDECA</a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/negroamaro')); ?>">NEGROAMARO</a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/primitivo')); ?>">PRIMITIVO</a></li>
                    </ul>
                </li>
                <li class="nav-item"><a class="nav-link" href="<?php echo e(url('/faq')); ?>" data-translate="F.A.Q.">F.A.Q.</a></li>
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
                <a href="javascript:void(0);"
                   class="lang-switch <?php echo e(app()->getLocale() === $l ? 'active' : ''); ?>"
                   data-lang="<?php echo e($l); ?>">
                    <?php echo e(strtoupper($l)); ?>

                </a>
            <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
        </div>

        <!-- Menu mobile -->
        <ul class="navbar-nav">
            <li class="nav-item"><a class="nav-link" href="<?php echo e(url('/')); ?>" data-translate="HOME">HOME</a></li>
            <li class="nav-item">
                <a class="nav-link dropdown-toggle mobile-dropdown-trigger" href="javascript:void(0);" data-translate="LE VILLETTE">
                    LE VILLETTE <span class="dropdown-arrow">▼</span>
                </a>
                <div class="mobile-dropdown-container" id="mobileDropdownContainer">
                    <ul class="mobile-dropdown-menu" id="mobileDropdown1">
                        <li><a class="dropdown-item" href="<?php echo e(url('/malvasia')); ?>">MALVASIA</a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/minutolo')); ?>">MINUTOLO</a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/verdeca')); ?>">VERDECA</a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/negroamaro')); ?>">NEGROAMARO</a></li>
                        <li><a class="dropdown-item" href="<?php echo e(url('/primitivo')); ?>">PRIMITIVO</a></li>
                    </ul>
                </div>
            </li>
            <li class="nav-item"><a class="nav-link" href="<?php echo e(url('/faq')); ?>" data-translate="F.A.Q.">F.A.Q.</a></li>
        </ul>
    </div>
</div>

<script>
document.addEventListener('DOMContentLoaded', function() {
    // Dropdown mobile
    const dropdownTrigger = document.querySelector('.mobile-dropdown-trigger');
    const container = document.getElementById('mobileDropdownContainer');
    const dropdown = document.getElementById('mobileDropdown1');
    const arrow = document.querySelector('.dropdown-arrow');

    if (dropdownTrigger) {
        dropdownTrigger.addEventListener('click', function(e) {
            e.preventDefault();
            if (container.classList.contains('open')) {
                container.style.height = container.offsetHeight + 'px';
                container.style.overflow = 'hidden';
                if (arrow) arrow.style.transform = 'rotate(0deg)';
                setTimeout(() => container.style.height = '0px', 10);
                setTimeout(() => {
                    container.classList.remove('open');
                    container.style.display = 'none';
                    container.style.height = '';
                    container.style.overflow = '';
                }, 350);
            } else {
                container.style.display = 'block';
                container.classList.add('open');
                const contentHeight = dropdown.offsetHeight;
                container.style.height = '0px';
                container.style.overflow = 'hidden';
                if (arrow) arrow.style.transform = 'rotate(180deg)';
                setTimeout(() => container.style.height = contentHeight + 'px', 10);
                setTimeout(() => { container.style.height = 'auto'; container.style.overflow = 'visible'; }, 350);
            }
        });
    }

    // Close dropdown if click outside
    document.addEventListener('click', function(e) {
        if (container && container.classList.contains('open')) {
            if (!container.contains(e.target) && !dropdownTrigger.contains(e.target)) {
                container.style.height = container.offsetHeight + 'px';
                container.style.overflow = 'hidden';
                if (arrow) arrow.style.transform = 'rotate(0deg)';
                setTimeout(() => container.style.height = '0px', 10);
                setTimeout(() => {
                    container.classList.remove('open');
                    container.style.display = 'none';
                    container.style.height = '';
                    container.style.overflow = '';
                }, 350);
            }
        }
    });

    // Close dropdown on offcanvas close
    const offcanvas = document.getElementById('mobileMenu');
    if (offcanvas) {
        offcanvas.addEventListener('hidden.bs.offcanvas', function() {
            if (container && container.classList.contains('open')) {
                container.classList.remove('open');
                container.style.display = 'none';
                container.style.height = '';
                container.style.overflow = '';
                if (arrow) arrow.style.transform = 'rotate(0deg)';
            }
        });
    }

    // Gestione cambio lingua lato frontend
    const langSwitches = document.querySelectorAll('.lang-switch');
    langSwitches.forEach(el => {
        el.addEventListener('click', function() {
            const lang = this.dataset.lang;

            // Aggiorna active
            langSwitches.forEach(s => s.classList.remove('active'));
            this.classList.add('active');

            // Carica file JSON della lingua
            fetch(`/lang/${lang}.json`)
                .then(res => res.json())
                .then(translations => {
                    document.querySelectorAll('[data-translate]').forEach(el => {
                        const key = el.getAttribute('data-translate');
                        if (translations[key]) el.textContent = translations[key];
                    });
                });
        });
    });
});
</script>
<?php /**PATH /test.metheresort.it/resources/views/partials/Navbar.blade.php ENDPATH**/ ?>