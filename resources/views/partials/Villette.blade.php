@php
    $villette = [
        [
            'name' => 'Villetta Malvasia',
            'image' => '/images/malvasia.jpg',
            'component' => '/malvasia',
            'description' => 'Goditi una colazione pugliese e la vista sulla natura.',
        ],
        [
            'name' => 'Villetta Minutolo',
            'image' => '/images/minutolo.jpg',
            'component' => '/minutolo',
            'description' => 'Goditi una colazione pugliese e la vista sulla natura.',
        ],
        [
            'name' => 'Villetta Verdeca',
            'image' => '/images/verdeca.jpg',
            'component' => '/verdeca',
            'description' => 'Appartamenti eleganti con terrazza panoramica e privacy garantita.',
        ],
        [
            'name' => 'Villetta Negroamaro',
            'image' => '/images/negroamaro.jpg',
            'component' => '/negroamaro',
            'description' => 'Ville con giardino privato e vista sul mare.',
        ],
        [
            'name' => 'Villetta Primitivo',
            'image' => '/images/primitivo.jpg',
            'component' => '/primitivo',
            'description' => 'Lusso discreto, ambienti moderni e comfort esclusivi.',
        ],
    ];
@endphp

<section class="villette-section">
    <div class="container">
        <div class="row justify-content-center mb-5">
            <div class="col-md-7 text-center">
                <h2 class="villette-title">Le Villette</h2>
                <div class="villette-lines">
                    <span></span>
                    <span></span>
                </div>
            </div>
        </div>
        <div class="row">
            @foreach ($villette as $v)
                <div class="col-sm-6 col-lg-4 mb-4">
                    <div class="villette-card">
                        <a href="{{ url($v['component']) }}" class="villette-img"
                            style="background-image: url('{{ asset('images/' . basename($v['image'])) }}');">

                            <div class="villette-overlay">
                                <span class="icon-search2"></span>
                            </div>
                        </a>
                        <div class="villette-text">
                            <h3>
                                <a href="{{ url($v['component']) }}">{{ $v['name'] }}</a>
                            </h3>
                            <p>{{ $v['description'] }}</p>
                            <hr class="villette-hr" />
                            <div class="villette-link-wrapper">
                                <a href="{{ url($v['component']) }}" class="villette-link">
                                    Visualizza dettagli <span class="arrow">→</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            @endforeach
        </div>
    </div>
</section>
