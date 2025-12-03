{{-- ABOUT SECTION --}}
<section class="about-section py-5">
    <div class="container">
        <div class="about-row d-flex flex-wrap align-items-center">

            <div class="about-image position-relative col-12 col-lg-6 mb-3 mb-lg-0">
                <img src="{{ asset('images/gallery-8-thb.jpg') }}" alt="about_image" class="img-fluid w-100" />
                <div class="image-overlay"></div>
            </div>

            <div class="about-text col-12 col-lg-6 ps-lg-4">
                <span class="subheading" id="about-welcome">{{ trans('welcome') }}</span>
                <h2 class="about-title" id="about-luxury">{{ trans('luxury_housing') }}</h2>
                <p id="about-desc">{{ trans('description_about') }}</p>
                <a href="#" class="btn-primary" id="about-discover">{{ trans('discover_more') }}</a>
            </div>
        </div>
    </div>
</section>
