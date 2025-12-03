{{-- ABOUT SECTION --}}
<section class="about-section py-5">
    <div class="container">
        <div class="about-row d-flex flex-wrap align-items-center">

            {{-- Immagine --}}
            <div class="about-image position-relative col-12 col-lg-6 mb-3 mb-lg-0">
                <img src="{{ asset('images/gallery-8-thb.jpg') }}" alt="about_image" class="img-fluid w-100" />
                <div class="image-overlay"></div>
            </div>

            {{-- Testo --}}
            <div class="about-text col-12 col-lg-6 ps-lg-4">
                <span class="subheading" data-i18n="welcome">{{ __('welcome.welcome') }}</span>
                <h2 class="about-title" data-i18n="luxury_housing">{{ __('welcome.luxury_housing') }}</h2>
                <p data-i18n="description_about">{{ __('welcome.description_about') }}</p>
                <a href="#" class="btn-primary" data-i18n="discover_more">{{ __('welcome.discover_more') }}</a>
            </div>
        </div>
    </div>
</section>
