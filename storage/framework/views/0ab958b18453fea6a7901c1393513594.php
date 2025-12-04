
<section class="foto-slider">
    <div class="slider-header text-center">
        <h2 data-i18n="foto_title"><?php echo e(__('welcome.foto_title')); ?></h2>
        <div class="villette-lines">
            <span></span>
            <span></span>
        </div>
    </div>

    <div class="slider-wrapper" id="fotoSlider">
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
        ?>

        <?php $__currentLoopData = $images; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $index => $src): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
            <div class="foto-slide" onclick="openLightbox('<?php echo e(asset($src)); ?>')">
                <img src="<?php echo e(asset($src)); ?>" alt="Foto <?php echo e($index + 1); ?>">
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

    <div class="lightbox" id="lightbox" onclick="closeLightbox()" style="display:none;">
        <img id="lightboxImage" src="" alt="Lightbox">
    </div>
</section>

<script>
    document.addEventListener('DOMContentLoaded', function() {
        const slider = document.getElementById('fotoSlider');
        let isDragging = false;
        let startX;
        let scrollLeft;
        const speed = 0.5;
        let scrollPos = 0;

        function startDrag(e) {
            isDragging = true;
            startX = e.pageX || e.touches[0].pageX;
            scrollLeft = slider.scrollLeft;
        }

        function onDrag(e) {
            if (!isDragging) return;
            const x = e.pageX || e.touches[0].pageX;
            const walk = startX - x;
            slider.scrollLeft = scrollLeft + walk;
        }

        function endDrag() {
            isDragging = false;
        }

        function autoScroll() {
            if (!isDragging) {
                scrollPos += speed;
                if (scrollPos >= slider.scrollWidth - slider.clientWidth) scrollPos = 0;
                slider.scrollLeft = scrollPos;
            }
            requestAnimationFrame(autoScroll);
        }

        autoScroll();

        slider.addEventListener('mousedown', startDrag);
        slider.addEventListener('mousemove', onDrag);
        slider.addEventListener('mouseup', endDrag);
        slider.addEventListener('mouseleave', endDrag);
        slider.addEventListener('touchstart', startDrag);
        slider.addEventListener('touchmove', onDrag);
        slider.addEventListener('touchend', endDrag);

        window.openLightbox = function(src) {
            document.getElementById('lightboxImage').src = src;
            document.getElementById('lightbox').style.display = 'flex';
        }

        window.closeLightbox = function() {
            document.getElementById('lightbox').style.display = 'none';
        }
    });
</script>
<?php /**PATH /test.metheresort.it/resources/views/partials/FotoSlider.blade.php ENDPATH**/ ?>