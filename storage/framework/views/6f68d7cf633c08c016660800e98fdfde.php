<?php
    $testimonials = [
        [
            'name' => 'Claudia',
            'country' => 'Italia',
            'text' =>
                'Posto incantevole, a partire dall\'accoglienza e disponibilità della proprietaria, per finire alla Bellezza e raffinatezza della struttura. Camera con vasca idromassaggio all\'esterno con vista mozzafiato. Piscina in comune a sfioro con altrettanta vista meravigliosa. Lo consiglierei a chiunque. Bellissima esperienza',
        ],
        [
            'name' => 'Elisabetta',
            'country' => 'Italia',
            'text' =>
                'Struttura con ogni confort. Villette nuove e spaziose. Pulizia eccellente e vista mozzafiato. Colazione superlativa con prodotti locali eccellenti e personale cordiale e attento. Consigliatissimo',
        ],
        [
            'name' => 'Maddalena',
            'country' => 'Italia',
            'text' =>
                'Ovviamente ci ritorneremo offre tutto il relax che una persona desidera... Il verde che la circonda è bellissimo e molto curato, la mattina ti svegli nel comfort più totale, vorresti non andartene più. C\'è un silenzio che trasmette pace e soprattutto tanto relax.',
        ],
        [
            'name' => 'Alberto',
            'country' => 'Italia',
            'text' =>
                'Un resort incantevole immerso nella pace degli ulivi secolari. Le villette di recentissima costruzione hanno tutti i comfort al top ove spicca uno splendido patio con idromassaggio. Incantevole la zona piscina, relax che domina la vallata.',
        ],
        [
            'name' => 'Francesca',
            'country' => 'Italia',
            'text' =>
                'Un incantevole weekend. Nonostante la struttura sia completamente immersa nel verde, non si ha alcun disagio per insetti o altri animali. Colazione ben servita. Pulizia top. Disponibilità e cortesia di Simona che ci ha accolti e coccolati per tutto il tempo del soggiorno. Super consigliato!',
        ],
        [
            'name' => 'Giacomo',
            'country' => 'Italia',
            'text' =>
                '<b>Eccezionale</b> Tutto perfetto, villetta pulitissima, colazione ottima e sempre varia <br /><br />Simona gentilissima!',
        ],
        [
            'name' => 'Stella',
            'country' => 'Italia',
            'text' =>
                'Struttura molto bella e curata nei minimi particolari ideale per chi vuole staccare e cercare solo relax. Fantastica la jacuzzi riscaldata e la privacy delle stanze. Personale molto attento a soddisfare tutte le richieste dei clienti complimenti alla prossima',
        ],
        [
            'name' => 'Marcello',
            'country' => 'Italia',
            'text' =>
                'La struttura è fantastica, nuova e completa di tutto. Tutte le camere sono molto spaziose, cucina completa di tutto e bagno spazioso è molto pulito. L\'esterno della stanza molto ampio e permette di avere la giusta privacy, jacuzzi stupenda. Gli spazi comuni sono anch’essi molto belli, in particolare la piscina a sfioro che gode di una vista mozzafiato',
        ],
        [
            'name' => 'Alessandro',
            'country' => 'Italia',
            'text' =>
                'Il resort è molto molto bello. Per cominciare è immerso in un verde curatissimo e le villette a vista sul vigneto sono il top per chi cerca relax e natura. Come se non bastasse ognuna ha una vasca idromassaggio privata e in più una bellissima piscina a filo che si affaccia sul vigneto per godersi un tramonto mozzafiato. La proprietaria è stata gentilissima a servirci la colazione direttamente a casa. Da ritornarci',
        ],
    ];
?>

<!-- Slick CSS -->
<link rel="stylesheet" type="text/css" href="https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.css" />
<link rel="stylesheet" type="text/css" href="https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick-theme.css" />

<section class="testimony-section">
    <div class="container">
        <div class="section-header text-center">
            <h2>Testimonianze</h2>
            <div class="testimonials-lines">
                <span></span>
                <span></span>
            </div>
        </div>

        <div class="testimonials-slider">
            <?php $__currentLoopData = $testimonials; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $tst): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
                <div class="testimonial-wrapper">
                    <div class="testimonial-card">
                        <div class="testimonial-header">
                            <h3><?php echo e($tst['name']); ?></h3>
                            <span class="country"><?php echo e($tst['country']); ?></span>
                            <span class="quote-circle">
                                <span class="quote-icon">“</span>
                            </span>
                        </div>
                    </div>
                    <p class="testimonial-text"><?php echo $tst['text']; ?></p>
                </div>
            <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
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
<?php /**PATH /test.metheresort.it/resources/views/partials/Testimonies.blade.php ENDPATH**/ ?>