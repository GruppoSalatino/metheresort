@extends('layouts.app')

@section('title', 'Methe Resort - Villetta Malvasia')

@section('content')
    {{-- HERO SECTION --}}
    <section class="malvasia-hero" style="background-image: url('{{ asset('images/malvasia.jpg') }}');">
        <div class="malvasia-hero-overlay"></div>
        <div class="malvasia-hero-content text-center">
            <h1 data-i18n="malvasia_hero_title">Villetta Malvasia</h1>
            <p class="subtitle" data-i18n="malvasia_hero_subtitle">Un’oasi immersa nella natura pugliese</p>
        </div>
    </section>

    {{-- CARDS SECTION --}}
    <section class="malvasia-services py-5">
        <div class="container">
            <div class="text-center mb-5">
                <h2 class="section-title" data-i18n="malvasia_caratteristiche_title">
                    {{ __('villette.malvasia_caratteristiche_title') }}</h2>
                <p class="section-subtitle" data-i18n="malvasia_caratteristiche_desc">
                    Villetta singola immersa nella natura pugliese tra vigneti e ulivi a 10 minuti dal mare.
                </p>
            </div>

            <div class="row g-4 justify-content-center">

                {{-- CARD 1 --}}
                <div class="col-md-6 col-lg-4">
                    <div class="malvasia-card text-center h-100">
                        <div class="card-icon mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="#bfad89"
                                class="bi bi-brightness-high" viewBox="0 0 16 16">
                                <path
                                    d="M8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6m0 1a4 4 0 1 0 0-8 4 4 0 0 0 0 8M8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0m0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13m8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5M3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8m10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0m-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0m9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707M4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708" />
                            </svg>
                        </div>

                        <h4 class="card-title" data-i18n="malvasia_card1_title">Riconnettiti con la natura</h4>

                        <p class="card-text" data-i18n="malvasia_card1_text">
                            Riconnettiti con la natura con questo indimenticabile soggiorno: piscina a sfioro, giardino
                            privato con vasca idromassaggio, aria condizionata, TV, Wi-fi e colazione servita in camera.
                            <br><br>
                            Ti sentirai piacevolmente coccolato.
                        </p>
                    </div>
                </div>

                {{-- CARD 2 --}}
                <div class="col-md-6 col-lg-4">
                    <div class="malvasia-card text-center h-100">
                        <div class="card-icon mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="#bfad89"
                                class="bi bi-lamp" viewBox="0 0 16 16">
                                <path fill-rule="evenodd"
                                    d="M5.04.303A.5.5 0 0 1 5.5 0h5c.2 0 .38.12.46.303l3 7a.5.5 0 0 1-.363.687h-.002q-.225.044-.45.081a33 33 0 0 1-4.645.425V13.5a.5.5 0 1 1-1 0V8.495a33 33 0 0 1-4.645-.425q-.225-.036-.45-.08h-.003a.5.5 0 0 1-.362-.688l3-7ZM3.21 7.116A31 31 0 0 0 8 7.5a31 31 0 0 0 4.791-.384L10.171 1H5.83z" />
                                <path
                                    d="M6.493 12.574a.5.5 0 0 1-.411.575c-.712.118-1.28.295-1.655.493a1.3 1.3 0 0 0-.37.265.3.3 0 0 0-.052.075l-.001.004-.004.01V14l.002.008.016.033a.6.6 0 0 0 .145.15c.165.13.435.27.813.395.751.25 1.82.414 3.024.414s2.273-.163 3.024-.414c.378-.126.648-.265.813-.395a.6.6 0 0 0 .146-.15l.015-.033L12 14v-.004a.3.3 0 0 0-.057-.09 1.3 1.3 0 0 0-.37-.264c-.376-.198-.943-.375-1.655-.493a.5.5 0 1 1 .164-.986c.77.127 1.452.328 1.957.594C12.5 13 13 13.4 13 14c0 .426-.26.752-.544.977-.29.228-.68.413-1.116.558-.878.293-2.059.465-3.34.465s-2.462-.172-3.34-.465c-.436-.145-.826-.33-1.116-.558C3.26 14.752 3 14.426 3 14c0-.599.5-1 .961-1.243.505-.266 1.187-.467 1.957-.594a.5.5 0 0 1 .575.411" />
                            </svg>
                        </div>

                        <h4 class="card-title" data-i18n="malvasia_card2_title">Cosa Troverai</h4>

                        <ul class="card-text list-unstyled mb-0">
                            <li data-i18n="malvasia_card2_item1">Angolo cottura</li>
                            <li data-i18n="malvasia_card2_item2">Wi-fi e TV</li>
                            <li data-i18n="malvasia_card2_item3">Spazio di lavoro dedicato</li>
                            <li data-i18n="malvasia_card2_item4">Parcheggio gratuito nella proprietà</li>
                            <li data-i18n="malvasia_card2_item5">Piscina a sfioro da condividere con altri ospiti</li>
                            <li data-i18n="malvasia_card2_item6">Aree relax all'aperto</li>
                            <li data-i18n="malvasia_card2_item7">Vasca idromassaggio privata</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {{-- NUOVA SEZIONE IMMAGINI + TESTO --}}
    <section class="malvasia-image-text py-5">
        <div class="container">
            <div class="row align-items-center mb-5">
                <div class="col-lg-6 mb-4 mb-lg-0">
                    <div class="image-wrapper rounded-4 overflow-hidden shadow-lg">
                        <img src="{{ asset('images/malvasia.jpg') }}" alt="Villetta Malvasia esterno"
                            class="img-fluid w-100">
                    </div>
                </div>
                <div class="col-lg-6">
                    <div class="text-content ps-lg-5">
                        <h3 class="mb-4" data-i18n="malvasia_img1_title">Villetta Malvasia - Esterno</h3>
                        <p class="mb-0" data-i18n="malvasia_img1_desc">
                            Una vista panoramica della Villetta Malvasia immersa nel verde degli ulivi e dei vigneti
                            pugliesi.
                            La struttura è progettata per offrire privacy e comfort, con spazi esterni curati e un giardino
                            privato
                            dove poter trascorrere momenti di relax.
                        </p>
                    </div>
                </div>
            </div>

            <div class="row align-items-center flex-lg-row-reverse">
                <div class="col-lg-6 mb-4 mb-lg-0">
                    <div class="image-wrapper rounded-4 overflow-hidden shadow-lg">
                        <img src="{{ asset('images/malvasia/05-thb.jpg') }}" alt="Villetta Malvasia interno"
                            class="img-fluid w-100">
                    </div>
                </div>
                <div class="col-lg-6">
                    <div class="text-content pe-lg-5">
                        <h3 class="mb-4" data-i18n="malvasia_img2_title">Interni e Comfort</h3>
                        <p class="mb-0" data-i18n="malvasia_img2_desc">
                            Gli interni della Villetta Malvasia sono arredati con stile e funzionalità, combinando
                            l'eleganza
                            della tradizione pugliese con tutti i comfort moderni. Spazi luminosi, arredi curati nei
                            dettagli
                            e una perfetta climatizzazione garantiscono un soggiorno indimenticabile.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {{-- TESTIMONIANZE --}}
    @include('partials.Testimonies')

    {{-- SLIDER FOTO --}}
    <section class="foto-slider">
        <div class="slider-header text-center">
            <h2 data-i18n="foto_title">{{ __('welcome.foto_title') }}</h2>
            <div class="foto-lines">
                <span></span>
                <span></span>
            </div>
        </div>

        <div class="slider-container" id="sliderContainer">
            @php
                $images = [
                    'images/malvasia/01-thb.jpg',
                    'images/malvasia/02-thb.jpg',
                    'images/malvasia/03-thb.jpg',
                    'images/malvasia/04-thb.jpg',
                    'images/malvasia/05-thb.jpg',
                    'images/malvasia/06-thb.jpg',
                    'images/malvasia/07-thb.jpg',
                    'images/malvasia/08-thb.jpg',
                    'images/malvasia/09-thb.jpg',
                ];
                // Duplica per effetto infinito - ABBASTANZA PER COPRIRE LO SCHERMO
                $imagesDuplicated = array_merge($images, $images, $images);
            @endphp

            <!-- Slider principale -->
            <div class="slider-wrapper-infinite" id="mainSlider">
                @foreach ($imagesDuplicated as $index => $src)
                    <div class="foto-slide" onclick="openLightbox('{{ asset($src) }}')">
                        <img src="{{ asset($src) }}" alt="Foto {{ ($index % count($images)) + 1 }}" loading="lazy">
                        <div class="overlay">
                            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#fff"
                                class="bi bi-card-image" viewBox="0 0 16 16">
                                <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0" />
                                <path
                                    d="M1.5 2A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2zm13 1a.5.5 0 0 1 .5.5v6l-3.775-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12v.54L1 12.5v-9a.5.5 0 0 1 .5-.5z" />
                            </svg>
                        </div>
                    </div>
                @endforeach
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

@endsection
