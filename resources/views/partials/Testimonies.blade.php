<!-- Slick CSS -->
<link rel="stylesheet" type="text/css" href="https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.css" />
<link rel="stylesheet" type="text/css" href="https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick-theme.css" />

<section class="testimony-section">
    <div class="container">
        <div class="section-header text-center">
            <h2 data-i18n="testimonies_title">{{ __('welcome.testimonies_title') }}</h2>
            <div class="testimonials-lines">
                <span></span>
                <span></span>
            </div>
        </div>

        <div class="testimonials-slider">

            <div class="testimonial-wrapper">
                <div class="testimonial-card">
                    <div class="testimonial-header">
                        <h3 data-i18n="testimonial1_name">{{ __('welcome.testimonial1_name') }}</h3>
                        <span class="country" data-i18n="testimonial1_country">{{ __('welcome.testimonial1_country') }}</span>
                        <span class="quote-circle">
                            <span class="quote-icon">“</span>
                        </span>
                    </div>
                </div>
                <p class="testimonial-text" data-i18n="testimonial1_text">{!! __('welcome.testimonial1_text') !!}</p>
            </div>

            <div class="testimonial-wrapper">
                <div class="testimonial-card">
                    <div class="testimonial-header">
                        <h3 data-i18n="testimonial2_name">{{ __('welcome.testimonial2_name') }}</h3>
                        <span class="country" data-i18n="testimonial2_country">{{ __('welcome.testimonial2_country') }}</span>
                        <span class="quote-circle">
                            <span class="quote-icon">“</span>
                        </span>
                    </div>
                </div>
                <p class="testimonial-text" data-i18n="testimonial2_text">{!! __('welcome.testimonial2_text') !!}</p>
            </div>

            <div class="testimonial-wrapper">
                <div class="testimonial-card">
                    <div class="testimonial-header">
                        <h3 data-i18n="testimonial3_name">{{ __('welcome.testimonial3_name') }}</h3>
                        <span class="country" data-i18n="testimonial3_country">{{ __('welcome.testimonial3_country') }}</span>
                        <span class="quote-circle">
                            <span class="quote-icon">“</span>
                        </span>
                    </div>
                </div>
                <p class="testimonial-text" data-i18n="testimonial3_text">{!! __('welcome.testimonial3_text') !!}</p>
            </div>

            <div class="testimonial-wrapper">
                <div class="testimonial-card">
                    <div class="testimonial-header">
                        <h3 data-i18n="testimonial4_name">{{ __('welcome.testimonial4_name') }}</h3>
                        <span class="country" data-i18n="testimonial4_country">{{ __('welcome.testimonial4_country') }}</span>
                        <span class="quote-circle">
                            <span class="quote-icon">“</span>
                        </span>
                    </div>
                </div>
                <p class="testimonial-text" data-i18n="testimonial4_text">{!! __('welcome.testimonial4_text') !!}</p>
            </div>

            <div class="testimonial-wrapper">
                <div class="testimonial-card">
                    <div class="testimonial-header">
                        <h3 data-i18n="testimonial5_name">{{ __('welcome.testimonial5_name') }}</h3>
                        <span class="country" data-i18n="testimonial5_country">{{ __('welcome.testimonial5_country') }}</span>
                        <span class="quote-circle">
                            <span class="quote-icon">“</span>
                        </span>
                    </div>
                </div>
                <p class="testimonial-text" data-i18n="testimonial5_text">{!! __('welcome.testimonial5_text') !!}</p>
            </div>

            <div class="testimonial-wrapper">
                <div class="testimonial-card">
                    <div class="testimonial-header">
                        <h3 data-i18n="testimonial6_name">{{ __('welcome.testimonial6_name') }}</h3>
                        <span class="country" data-i18n="testimonial6_country">{{ __('welcome.testimonial6_country') }}</span>
                        <span class="quote-circle">
                            <span class="quote-icon">“</span>
                        </span>
                    </div>
                </div>
                <p class="testimonial-text" data-i18n="testimonial6_text">{!! __('welcome.testimonial6_text') !!}</p>
            </div>

            <div class="testimonial-wrapper">
                <div class="testimonial-card">
                    <div class="testimonial-header">
                        <h3 data-i18n="testimonial7_name">{{ __('welcome.testimonial7_name') }}</h3>
                        <span class="country" data-i18n="testimonial7_country">{{ __('welcome.testimonial7_country') }}</span>
                        <span class="quote-circle">
                            <span class="quote-icon">“</span>
                        </span>
                    </div>
                </div>
                <p class="testimonial-text" data-i18n="testimonial7_text">{!! __('welcome.testimonial7_text') !!}</p>
            </div>

            <div class="testimonial-wrapper">
                <div class="testimonial-card">
                    <div class="testimonial-header">
                        <h3 data-i18n="testimonial8_name">{{ __('welcome.testimonial8_name') }}</h3>
                        <span class="country" data-i18n="testimonial8_country">{{ __('welcome.testimonial8_country') }}</span>
                        <span class="quote-circle">
                            <span class="quote-icon">“</span>
                        </span>
                    </div>
                </div>
                <p class="testimonial-text" data-i18n="testimonial8_text">{!! __('welcome.testimonial8_text') !!}</p>
            </div>

            <div class="testimonial-wrapper">
                <div class="testimonial-card">
                    <div class="testimonial-header">
                        <h3 data-i18n="testimonial9_name">{{ __('welcome.testimonial9_name') }}</h3>
                        <span class="country" data-i18n="testimonial9_country">{{ __('welcome.testimonial9_country') }}</span>
                        <span class="quote-circle">
                            <span class="quote-icon">“</span>
                        </span>
                    </div>
                </div>
                <p class="testimonial-text" data-i18n="testimonial9_text">{!! __('welcome.testimonial9_text') !!}</p>
            </div>

        </div>
    </div>
</section>

<!-- Slick JS e jQuery -->
<script src="https://code.jquery.com/jquery-3.6.4.min.js"></script>
<script type="text/javascript" src="https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.min.js"></script>
<script>
    jQuery(document).ready(function($) {
        $('.testimonials-slider').slick({
            dots: true,
            infinite: true,
            speed: 800,
            slidesToShow: 1,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 3000,
            arrows: false,
            pauseOnHover: true,
            fade: true,
        });
    });
</script>
