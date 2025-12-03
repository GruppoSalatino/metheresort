<section class="villette-section">
    <div class="container">
        <div class="row justify-content-center mb-5">
            <div class="col-md-7 text-center">
                <h2 class="villette-title" data-i18n="villette_title">{{ __('welcome.villette_title') }}</h2>
                <div class="villette-lines">
                    <span></span>
                    <span></span>
                </div>
            </div>
        </div>
        <div class="row">

            <div class="col-sm-6 col-lg-4 mb-4">
                <div class="villette-card">
                    <a href="{{ url('/malvasia') }}" class="villette-img"
                        style="background-image: url('{{ asset('images/malvasia.jpg') }}');">
                        <div class="villette-overlay">
                            <span class="icon-search2"></span>
                        </div>
                    </a>
                    <div class="villette-text">
                        <h3 data-i18n="villette_malvasia_name"><a href="{{ url('/malvasia') }}">{{ __('welcome.villette_malvasia_name') }}</a></h3>
                        <p data-i18n="villette_malvasia_desc">{{ __('welcome.villette_malvasia_desc') }}</p>
                        <hr class="villette-hr" />
                        <div class="villette-link-wrapper">
                            <a href="{{ url('/malvasia') }}" class="villette-link" data-i18n="villette_view_details">{{ __('welcome.villette_view_details') }} <span class="arrow">→</span></a>
                        </div>
                    </div>
                </div>
            </div>

            <div class="col-sm-6 col-lg-4 mb-4">
                <div class="villette-card">
                    <a href="{{ url('/minutolo') }}" class="villette-img"
                        style="background-image: url('{{ asset('images/minutolo.jpg') }}');">
                        <div class="villette-overlay">
                            <span class="icon-search2"></span>
                        </div>
                    </a>
                    <div class="villette-text">
                        <h3 data-i18n="villette_minutolo_name"><a href="{{ url('/minutolo') }}">{{ __('welcome.villette_minutolo_name') }}</a></h3>
                        <p data-i18n="villette_minutolo_desc">{{ __('welcome.villette_minutolo_desc') }}</p>
                        <hr class="villette-hr" />
                        <div class="villette-link-wrapper">
                            <a href="{{ url('/minutolo') }}" class="villette-link" data-i18n="villette_view_details">{{ __('welcome.villette_view_details') }} <span class="arrow">→</span></a>
                        </div>
                    </div>
                </div>
            </div>

            <div class="col-sm-6 col-lg-4 mb-4">
                <div class="villette-card">
                    <a href="{{ url('/verdeca') }}" class="villette-img"
                        style="background-image: url('{{ asset('images/verdeca.jpg') }}');">
                        <div class="villette-overlay">
                            <span class="icon-search2"></span>
                        </div>
                    </a>
                    <div class="villette-text">
                        <h3 data-i18n="villette_verdeca_name"><a href="{{ url('/verdeca') }}">{{ __('welcome.villette_verdeca_name') }}</a></h3>
                        <p data-i18n="villette_verdeca_desc">{{ __('welcome.villette_verdeca_desc') }}</p>
                        <hr class="villette-hr" />
                        <div class="villette-link-wrapper">
                            <a href="{{ url('/verdeca') }}" class="villette-link" data-i18n="villette_view_details">{{ __('welcome.villette_view_details') }} <span class="arrow">→</span></a>
                        </div>
                    </div>
                </div>
            </div>

            <div class="col-sm-6 col-lg-4 mb-4">
                <div class="villette-card">
                    <a href="{{ url('/negroamaro') }}" class="villette-img"
                        style="background-image: url('{{ asset('images/negroamaro.jpg') }}');">
                        <div class="villette-overlay">
                            <span class="icon-search2"></span>
                        </div>
                    </a>
                    <div class="villette-text">
                        <h3 data-i18n="villette_negroamaro_name"><a href="{{ url('/negroamaro') }}">{{ __('welcome.villette_negroamaro_name') }}</a></h3>
                        <p data-i18n="villette_negroamaro_desc">{{ __('welcome.villette_negroamaro_desc') }}</p>
                        <hr class="villette-hr" />
                        <div class="villette-link-wrapper">
                            <a href="{{ url('/negroamaro') }}" class="villette-link" data-i18n="villette_view_details">{{ __('welcome.villette_view_details') }} <span class="arrow">→</span></a>
                        </div>
                    </div>
                </div>
            </div>

            <div class="col-sm-6 col-lg-4 mb-4">
                <div class="villette-card">
                    <a href="{{ url('/primitivo') }}" class="villette-img"
                        style="background-image: url('{{ asset('images/primitivo.jpg') }}');">
                        <div class="villette-overlay">
                            <span class="icon-search2"></span>
                        </div>
                    </a>
                    <div class="villette-text">
                        <h3 data-i18n="villette_primitivo_name"><a href="{{ url('/primitivo') }}">{{ __('welcome.villette_primitivo_name') }}</a></h3>
                        <p data-i18n="villette_primitivo_desc">{{ __('welcome.villette_primitivo_desc') }}</p>
                        <hr class="villette-hr" />
                        <div class="villette-link-wrapper">
                            <a href="{{ url('/primitivo') }}" class="villette-link" data-i18n="villette_view_details">{{ __('welcome.villette_view_details') }} <span class="arrow">→</span></a>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </div>
</section>
