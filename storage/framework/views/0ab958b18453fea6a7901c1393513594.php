
<section class="foto-slider">
    <div class="slider-header text-center">
        <h2 data-i18n="foto_title"><?php echo e(__('welcome.foto_title')); ?></h2>
        <div class="foto-lines">
            <span></span>
            <span></span>
        </div>
    </div>

    <div class="slider-container" id="sliderContainer">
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
            // Duplica per effetto infinito
            $imagesDuplicated = array_merge($images, $images, $images);
        ?>

        <!-- Slider principale -->
        <div class="slider-wrapper-infinite" id="mainSlider">
            <?php $__currentLoopData = $imagesDuplicated; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $index => $src): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
                <div class="foto-slide" data-image-src="<?php echo e(asset($src)); ?>">
                    <img src="<?php echo e(asset($src)); ?>" alt="Foto <?php echo e(($index % count($images)) + 1); ?>" loading="lazy">
                    <div class="overlay">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#fff"
                            class="bi bi-card-image" viewBox="0 0 16 16">
                            <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0" />
                            <path
                                d="M1.5 2A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2zm13 1a.5.5 0 0 1 .5.5v6l-3.775-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12v.54L1 12.5v-9a.5.5 0 0 1 .5-.5z" />
                        </svg>
                    </div>
                </div>
            <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
        </div>
    </div>

    <!-- Lightbox -->
    <div class="lightbox" id="lightbox" onclick="closeLightbox(event)" style="display:none;">
        <button class="lightbox-close" onclick="closeLightbox(event)">×</button>
        <img id="lightboxImage" src="" alt="Lightbox" onclick="event.stopPropagation()">
    </div>
</section>

<script>
    document.addEventListener('DOMContentLoaded', function() {
        const sliderContainer = document.getElementById('sliderContainer');
        const mainSlider = document.getElementById('mainSlider');
        const fotoSlides = document.querySelectorAll('.foto-slide');

        // Misura la larghezza di una slide
        const slideWidth = 260 + 20; // width + gap
        const totalSlides = 9; // numero di immagini originali
        const totalWidth = slideWidth * totalSlides;

        // Crea il clone per l'effetto infinito
        const clone = mainSlider.cloneNode(true);
        clone.id = 'cloneSlider';
        clone.classList.add('clone');
        sliderContainer.appendChild(clone);

        // Variabili per l'animazione
        let currentPosition = 0;
        let animationId = null;
        let isPaused = false;
        let isDragging = false;
        let dragStartX = 0;
        let dragStartPosition = 0;
        let velocity = 0;
        let lastTime = 0;
        let lastPosition = 0;

        // Variabili per gestire il click su mobile
        let touchStartX = 0;
        let touchStartY = 0;
        let touchStartTime = 0;
        let isClick = true;

        // Velocità in base alla dimensione dello schermo
        const getSpeed = () => {
            const width = window.innerWidth;
            if (width >= 2560) return 0.3;
            if (width >= 1920) return 0.4;
            if (width >= 1440) return 0.5;
            if (width >= 1024) return 0.6;
            return 0.8;
        };

        let speed = getSpeed();

        // Aggiorna velocità al resize
        window.addEventListener('resize', () => {
            speed = getSpeed();
        });

        // Funzione principale di animazione
        function animateSlider(timestamp) {
            if (!lastTime) lastTime = timestamp;
            const deltaTime = timestamp - lastTime;
            lastTime = timestamp;

            if (!isPaused && !isDragging) {
                currentPosition -= speed;

                // Reset della posizione quando il primo set è fuori dallo schermo
                if (Math.abs(currentPosition) >= totalWidth) {
                    currentPosition = 0;
                }

                updateSliderPosition();
            } else if (isDragging) {
                // Inerzia dopo il drag
                if (Math.abs(velocity) > 0.01) {
                    currentPosition += velocity;
                    velocity *= 0.95;
                    updateSliderPosition();
                }
            }

            animationId = requestAnimationFrame(animateSlider);
        }

        // Funzione per aggiornare la posizione degli slider
        function updateSliderPosition() {
            mainSlider.style.transform = `translateX(${currentPosition}px)`;
            if (clone) {
                clone.style.transform = `translateX(${currentPosition + totalWidth}px)`;
            }
        }

        // Avvia l'animazione
        requestAnimationFrame(animateSlider);

        // Pausa al mouseover
        sliderContainer.addEventListener('mouseenter', () => {
            isPaused = true;
        });

        sliderContainer.addEventListener('mouseleave', () => {
            isPaused = false;
        });

        // =============================================
        // LOGICA MIGLIORATA PER MOBILE E DESKTOP
        // =============================================

        // EVENTI TOUCH (MOBILE)
        sliderContainer.addEventListener('touchstart', (e) => {
            touchStartTime = Date.now();
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
            isClick = true;

            // Imposta isDragging come false all'inizio
            isDragging = false;
            dragStartX = touchStartX;
            dragStartPosition = currentPosition;
            velocity = 0;
            lastTime = Date.now();
            lastPosition = currentPosition;

            e.preventDefault();
        }, {
            passive: false
        });

        sliderContainer.addEventListener('touchmove', (e) => {
            if (!isDragging) {
                const touchX = e.touches[0].clientX;
                const touchY = e.touches[0].clientY;
                const deltaX = Math.abs(touchX - touchStartX);
                const deltaY = Math.abs(touchY - touchStartY);

                // Se il movimento è orizzontale e supera una soglia, attiva il drag
                if (deltaX > 10 && deltaX > deltaY) {
                    isDragging = true;
                    isClick = false;
                }
            }

            if (isDragging) {
                const touchX = e.touches[0].clientX;
                const deltaX = touchX - dragStartX;
                currentPosition = dragStartPosition + deltaX;

                // Calcola velocità per inerzia
                const now = Date.now();
                const deltaTime = now - lastTime || 1;
                velocity = (currentPosition - lastPosition) / deltaTime * 16;
                lastPosition = currentPosition;
                lastTime = now;

                updateSliderPosition();
                e.preventDefault();
            }
        }, {
            passive: false
        });

        sliderContainer.addEventListener('touchend', (e) => {
            const touchEndTime = Date.now();
            const touchDuration = touchEndTime - touchStartTime;

            if (isClick && touchDuration < 300) {
                // È stato un tap, non un drag
                const touchX = e.changedTouches[0].clientX;
                const touchY = e.changedTouches[0].clientY;

                // Trova l'elemento cliccato
                const clickedElement = document.elementFromPoint(touchX, touchY);
                if (clickedElement) {
                    const slideElement = clickedElement.closest('.foto-slide');
                    if (slideElement) {
                        const imageSrc = slideElement.getAttribute('data-image-src');
                        if (imageSrc) {
                            openLightbox(imageSrc);
                        }
                    }
                }
            }

            isDragging = false;
            isClick = true;
        });

        // EVENTI MOUSE (DESKTOP)
        sliderContainer.addEventListener('mousedown', (e) => {
            touchStartTime = Date.now();
            touchStartX = e.clientX;
            touchStartY = e.clientY;
            isClick = true;

            isDragging = false;
            dragStartX = touchStartX;
            dragStartPosition = currentPosition;
            velocity = 0;
            lastTime = Date.now();
            lastPosition = currentPosition;

            e.preventDefault();
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging && (e.buttons & 1)) {
                const deltaX = Math.abs(e.clientX - touchStartX);
                const deltaY = Math.abs(e.clientY - touchStartY);

                if (deltaX > 5 && deltaX > deltaY) {
                    isDragging = true;
                    isClick = false;
                }
            }

            if (isDragging) {
                const deltaX = e.clientX - dragStartX;
                currentPosition = dragStartPosition + deltaX;

                const now = Date.now();
                const deltaTime = now - lastTime || 1;
                velocity = (currentPosition - lastPosition) / deltaTime * 16;
                lastPosition = currentPosition;
                lastTime = now;

                updateSliderPosition();
            }
        });

        document.addEventListener('mouseup', (e) => {
            const touchEndTime = Date.now();
            const touchDuration = touchEndTime - touchStartTime;

            if (isClick && touchDuration < 300) {
                // Click semplice, apri lightbox
                const clickedElement = e.target.closest('.foto-slide');
                if (clickedElement) {
                    const imageSrc = clickedElement.getAttribute('data-image-src');
                    if (imageSrc) {
                        openLightbox(imageSrc);
                    }
                }
            }

            isDragging = false;
            isClick = true;
        });

        // Click diretto sulle slide (backup per desktop)
        fotoSlides.forEach(slide => {
            slide.addEventListener('click', function(e) {
                // Solo se non è stato un drag
                if (!isDragging) {
                    const imageSrc = this.getAttribute('data-image-src');
                    if (imageSrc) {
                        openLightbox(imageSrc);
                    }
                }
            });
        });

        // =============================================
        // FUNZIONI LIGHTBOX
        // =============================================

        window.openLightbox = function(src) {
            document.getElementById('lightboxImage').src = src;
            document.getElementById('lightbox').style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }

        window.closeLightbox = function(event) {
            if (event) {
                event.stopPropagation();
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
            const moveAmount = slideWidth * 3;
            currentPosition -= direction * moveAmount;

            mainSlider.style.transition = 'transform 0.5s ease';
            if (clone) clone.style.transition = 'transform 0.5s ease';

            updateSliderPosition();

            setTimeout(() => {
                mainSlider.style.transition = '';
                if (clone) clone.style.transition = '';
            }, 500);
        }

        // Chiudi lightbox con ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeLightbox();
            }
        });

        // Reset della posizione al resize
        window.addEventListener('resize', function() {
            if (Math.abs(currentPosition) >= totalWidth * 2) {
                currentPosition = 0;
                updateSliderPosition();
            }
        });
    });
</script>
<?php /**PATH /test.metheresort.it/resources/views/partials/FotoSlider.blade.php ENDPATH**/ ?>