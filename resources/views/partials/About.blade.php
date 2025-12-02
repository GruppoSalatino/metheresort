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
                <span class="subheading" id="about-welcome">{{ __('welcome') }}</span>
                <h2 class="about-title" id="about-luxury">{{ __('luxury_housing') }}</h2>
                <p id="about-desc">{{ __('description_about') }}</p>
                <a href="#" class="btn-primary" id="about-discover">{{ __('discover_more') }}</a>
            </div>
        </div>
    </div>
</section>

<script>
document.addEventListener('DOMContentLoaded', function() {
    // Aggiornamento dinamico About e Services tramite AJAX
    document.querySelectorAll('.language-bar a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const langUrl = this.href;

            fetch(langUrl)
                .then(response => response.json())
                .then(data => {
                    // ABOUT
                    if(document.getElementById('about-welcome')) document.getElementById('about-welcome').textContent = data.welcome;
                    if(document.getElementById('about-luxury')) document.getElementById('about-luxury').textContent = data.luxury_housing;
                    if(document.getElementById('about-desc')) document.getElementById('about-desc').textContent = data.description_about;
                    if(document.getElementById('about-discover')) document.getElementById('about-discover').textContent = data.discover_more;
                });
        });
    });
});
</script>
