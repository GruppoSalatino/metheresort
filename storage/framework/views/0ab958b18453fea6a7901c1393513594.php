
<section class="foto-slider">
    <div class="slider-header text-center">
        <h2 data-i18n="foto_title"><?php echo e(__('welcome.foto_title')); ?></h2>
        <div class="foto-lines">
            <span></span>
            <span></span>
        </div>
    </div>

    <div class="slider-container">
        <?php
            $images = [
                'images/home/home-1-thb.jpg',
                'images/home/home-2-thb.jpg',
                'images/home/home-3-thb.jpg',
                'images/home/home-4-thb.jpg',
                'images/home/home-5-thb.jpg',
                'images/home/home-6-thb.jpg',
                'images/home/home-7-thb.jpg',
                'images/home/home-8-thb.jpg',
                'images/home/home-9-thb.jpg',
            ];
            // Duplica le immagini per l'effetto infinito su schermi grandi
            $imagesDuplicated = array_merge($images, $images, $images);
        ?>

        <!-- Slider principale -->
        <div class="slider-wrapper-infinite" id="mainSlider">
            <?php $__currentLoopData = $imagesDuplicated; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $index => $src): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
                <div class="foto-slide" onclick="openLightbox('<?php echo e(asset(str_replace('images/home/', 'images/home/full/', $src))); ?>')">
                    <img src="<?php echo e(asset($src)); ?>" alt="Foto <?php echo e(($index % count($images)) + 1); ?>" loading="lazy">
                    <div class="overlay">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor"
                            class="bi bi-camera icon-foto" viewBox="0 0 16 16">
                            <path
                                d="M15 12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h1.172a3 3 0 0 0 2.12-.879l.83-.828A1 1 0 0 1 6.827 3h2.344a1 1 0 0 1 .707.293l.828.828A3 3 0 0 0 12.828 5H14a1 1 0 0 1 1 1zM2 4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-1.172a2 2 0 0 1-1.414-.586l-.828-.828A2 2 0 0 0 9.172 2H6.828a2 2 0 0 0-1.414.586l-.828.828A2 2 0 0 1 3.172 4z" />
                            <path
                                d="M8 11a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5m0 1a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M3 6.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0" />
                        </svg>
                    </div>
                </div>
            <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
        </div>

        <!-- Clone per effetto infinito smooth -->
        <div class="slider-wrapper-infinite clone" id="cloneSlider">
            <?php $__currentLoopData = $imagesDuplicated; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $index => $src): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
                <div class="foto-slide" onclick="openLightbox('<?php echo e(asset(str_replace('images/home/', 'images/home/full/', $src))); ?>')">
                    <img src="<?php echo e(asset($src)); ?>" alt="Foto <?php echo e(($index % count($images)) + 1); ?>" loading="lazy">
                    <div class="overlay">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor"
                            class="bi bi-camera icon-foto" viewBox="0 0 16 16">
                            <path
                                d="M15 12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h1.172a3 3 0 0 0 2.12-.879l.83-.828A1 1 0 0 1 6.827 3h2.344a1 1 0 0 1 .707.293l.828.828A3 3 0 0 0 12.828 5H14a1 1 0 0 1 1 1zM2 4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-1.172a2 2 0 0 1-1.414-.586l-.828-.828A2 2 0 0 0 9.172 2H6.828a2 2 0 0 0-1.414.586l-.828.828A2 2 0 0 1 3.172 4z" />
                            <path
                                d="M8 11a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5m0 1a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M3 6.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0" />
                        </svg>
                    </div>
                </div>
            <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
        </div>

        <!-- Navigazione (opzionale) -->
        <button class="slider-nav prev" onclick="moveSlider(-1)">‹</button>
        <button class="slider-nav next" onclick="moveSlider(1)">›</button>
    </div>

    <!-- Lightbox -->
    <div class="lightbox" id="lightbox" onclick="closeLightbox(event)" style="display:none;">
        <button class="lightbox-close" onclick="closeLightbox(event)">×</button>
        <img id="lightboxImage" src="" alt="Lightbox" onclick="event.stopPropagation()">
    </div>
</section>

<script>
    document.addEventListener('DOMContentLoaded', function() {
        const mainSlider = document.getElementById('mainSlider');
        const cloneSlider = document.getElementById('cloneSlider');
        const sliderContainer = document.querySelector('.slider-container');
        
        let isAnimating = false;
        let currentPosition = 0;
        let animationId = null;
        let isPaused = false;
        let dragStartX = 0;
        let isDragging = false;
        let velocity = 0;
        let lastTime = 0;
        let lastPosition = 0;

        // Configurazione velocità in base alla dimensione dello schermo
        const getSpeed = () => {
            const width = window.innerWidth;
            if (width >= 2560) return 0.3; // Più lento per 4K
            if (width >= 1920) return 0.4;
            if (width >= 1440) return 0.5;
            if (width >= 1024) return 0.6;
            return 0.8; // Più veloce per mobile
        };

        let speed = getSpeed();

        // Aggiorna velocità quando la finestra viene ridimensionata
        window.addEventListener('resize', () => {
            speed = getSpeed();
        });

        // Funzione per animare lo slider infinito
        function animateSlider(timestamp) {
            if (!lastTime) lastTime = timestamp;
            const deltaTime = timestamp - lastTime;
            lastTime = timestamp;

            if (!isPaused && !isDragging) {
                currentPosition -= speed;
                
                // Resetta quando il primo slider è completamente fuori vista
                if (-currentPosition >= mainSlider.offsetWidth) {
                    currentPosition = 0;
                }
                
                mainSlider.style.transform = `translateX(${currentPosition}px)`;
                cloneSlider.style.transform = `translateX(${currentPosition + mainSlider.offsetWidth}px)`;
            } else if (isDragging) {
                // Applica l'inerzia dopo il drag
                if (Math.abs(velocity) > 0.01) {
                    currentPosition += velocity;
                    velocity *= 0.95; // Attrito
                    
                    mainSlider.style.transform = `translateX(${currentPosition}px)`;
                    cloneSlider.style.transform = `translateX(${currentPosition + mainSlider.offsetWidth}px)`;
                }
            }

            animationId = requestAnimationFrame(animateSlider);
        }

        // Inizia l'animazione
        requestAnimationFrame(animateSlider);

        // Controlli mouse per pausa
        sliderContainer.addEventListener('mouseenter', () => {
            isPaused = true;
        });

        sliderContainer.addEventListener('mouseleave', () => {
            isPaused = false;
        });

        // Touch e drag per mobile
        let touchStartX = 0;
        let touchStartPosition = 0;

        sliderContainer.addEventListener('touchstart', (e) => {
            isDragging = true;
            touchStartX = e.touches[0].clientX;
            touchStartPosition = currentPosition;
            velocity = 0;
        });

        sliderContainer.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            
            const touchX = e.touches[0].clientX;
            const deltaX = touchX - touchStartX;
            currentPosition = touchStartPosition + deltaX;
            
            // Calcola velocità per inerzia
            const now = Date.now();
            const deltaTime = now - lastTime || 1;
            velocity = (currentPosition - lastPosition) / deltaTime * 16;
            lastPosition = currentPosition;
            lastTime = now;
            
            mainSlider.style.transform = `translateX(${currentPosition}px)`;
            cloneSlider.style.transform = `translateX(${currentPosition + mainSlider.offsetWidth}px)`;
            
            e.preventDefault();
        });

        sliderContainer.addEventListener('touchend', () => {
            isDragging = false;
        });

        // Mouse drag per desktop
        sliderContainer.addEventListener('mousedown', (e) => {
            isDragging = true;
            dragStartX = e.clientX;
            touchStartPosition = currentPosition;
            velocity = 0;
            e.preventDefault();
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            
            const deltaX = e.clientX - dragStartX;
            currentPosition = touchStartPosition + deltaX;
            
            const now = Date.now();
            const deltaTime = now - lastTime || 1;
            velocity = (currentPosition - lastPosition) / deltaTime * 16;
            lastPosition = currentPosition;
            lastTime = now;
            
            mainSlider.style.transform = `translateX(${currentPosition}px)`;
            cloneSlider.style.transform = `translateX(${currentPosition + mainSlider.offsetWidth}px)`;
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
        });

        // Funzioni lightbox
        window.openLightbox = function(src) {
            document.getElementById('lightboxImage').src = src;
            document.getElementById('lightbox').style.display = 'flex';
            document.body.style.overflow = 'hidden'; // Previene scroll body
        }

        window.closeLightbox = function(event) {
            if (event) {
                event.stopPropagation();
                // Chiudi solo se clicchi sul backdrop o sul bottone close
                if (event.target.classList.contains('lightbox') || 
                    event.target.classList.contains('lightbox-close')) {
                    document.getElementById('lightbox').style.display = 'none';
                    document.body.style.overflow = 'auto';
                }
            } else {
                document.getElementById('lightbox').style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        }

        // Navigazione con frecce
        window.moveSlider = function(direction) {
            const slideWidth = document.querySelector('.foto-slide').offsetWidth + 20; // width + gap
            currentPosition -= direction * slideWidth * 3; // Muovi 3 slide alla volta
            
            // Smooth transition per la navigazione manuale
            mainSlider.style.transition = 'transform 0.5s ease';
            cloneSlider.style.transition = 'transform 0.5s ease';
            
            mainSlider.style.transform = `translateX(${currentPosition}px)`;
            cloneSlider.style.transform = `translateX(${currentPosition + mainSlider.offsetWidth}px)`;
            
            // Rimuovi la transizione dopo l'animazione
            setTimeout(() => {
                mainSlider.style.transition = '';
                cloneSlider.style.transition = '';
            }, 500);
        }

        // Chiudi lightbox con ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeLightbox();
            }
        });

        // Previeni scroll con wheel quando si draggano
        sliderContainer.addEventListener('wheel', function(e) {
            if (isDragging) {
                e.preventDefault();
            }
        }, { passive: false });
    });
</script><?php /**PATH /test.metheresort.it/resources/views/partials/FotoSlider.blade.php ENDPATH**/ ?>