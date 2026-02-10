<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Conferma Richiesta - Villetta <?php echo e($villaName); ?></title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #8eb6b6; color: white; padding: 20px; text-align: center; border-radius: 5px 5px 0 0; }
        .content { background: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
        .info-box { background: white; border-left: 4px solid #8eb6b6; padding: 15px; margin: 15px 0; }
        .label { font-weight: bold; color: #555; }
        .footer { text-align: center; margin-top: 30px; font-size: 12px; color: #777; }
        .thank-you { font-size: 18px; color: #2c5c5c; margin-bottom: 20px; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Grazie per la tua richiesta!</h1>
        <p>Methe Resort - Villetta <?php echo e($villaName); ?></p>
    </div>
    
    <div class="content">
        <p class="thank-you">Ciao <?php echo e($fullName ?? $inquiry->name . ' ' . $inquiry->surname); ?>,</p>
        
        <p>Abbiamo ricevuto la tua richiesta di informazioni per la <strong>Villetta <?php echo e($villaName); ?></strong> e ti ringraziamo per averci contattato.</p>
        
        <div class="info-box">
            <h3>📋 Riepilogo della tua richiesta</h3>
            <p><span class="label">Numero richiesta:</span> #<?php echo e($inquiry->id); ?></p>
            <p><span class="label">Data invio:</span> <?php echo e($inquiry->created_at ? $inquiry->created_at->format('d/m/Y H:i') : now()->format('d/m/Y H:i')); ?></p>
            
            <?php if($inquiry->checkin_date && $inquiry->checkout_date): ?>
            <p><span class="label">Periodo richiesto:</span> 
                <?php echo e($inquiry->checkin_date->format('d/m/Y')); ?> - <?php echo e($inquiry->checkout_date->format('d/m/Y')); ?>

            </p>
            <?php endif; ?>
        </div>
        
        <div class="info-box">
            <h3>📞 Cosa succede ora?</h3>
            <p>Il nostro team esaminerà la tua richiesta e ti contatterà entro <strong>24-48 ore</strong> lavorative per:</p>
            <ul>
                <li>Fornirti tutte le informazioni richieste</li>
                <li>Verificare la disponibilità per le date selezionate</li>
                <li>Comunicarti i prezzi e le condizioni</li>
            </ul>
        </div>
        
        <div class="info-box">
            <h3>ℹ️ Hai bisogno di aiuto immediato?</h3>
            <p>Se hai necessità urgenti, puoi contattarci direttamente:</p>
            <p><span class="label">📞 Telefono:</span> +39 0831 123456</p>
            <p><span class="label">📧 Email:</span> info@metheresort.it</p>
            <p><span class="label">📍 Indirizzo:</span> Strada Provinciale 55, Nardò (LE)</p>
        </div>
        
        <p>Nel frattempo, puoi visitare il nostro sito per scoprire tutti i servizi del resort:</p>
        <p><a href="<?php echo e(config('app.url')); ?>/villette/<?php echo e($inquiry->villa_slug); ?>" style="color: #8eb6b6;">
            Vedi la pagina della Villetta <?php echo e($villaName); ?>

        </a></p>
    </div>
    
    <div class="footer">
        <p>© <?php echo e(date('Y')); ?> Methe Resort. Tutti i diritti riservati.</p>
        <p>Strada Provinciale 55, 73048 Nardò (LE) - P.IVA 12345678901</p>
        <p><a href="<?php echo e(config('app.url')); ?>/privacy-policy" style="color: #777;">Privacy Policy</a> | 
           <a href="<?php echo e(config('app.url')); ?>/terms-of-service" style="color: #777;">Termini di Servizio</a></p>
    </div>
</body>
</html><?php /**PATH C:\Methe\test.metheresort.it\resources\views/emails/villa-inquiry-confirmation.blade.php ENDPATH**/ ?>