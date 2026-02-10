<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Nuova Richiesta Villetta <?php echo e($villaName); ?></title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #8eb6b6; color: white; padding: 20px; text-align: center; border-radius: 5px 5px 0 0; }
        .content { background: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
        .info-box { background: white; border-left: 4px solid #8eb6b6; padding: 15px; margin: 15px 0; }
        .label { font-weight: bold; color: #555; }
        .btn { display: inline-block; background: #8eb6b6; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px; }
        .footer { text-align: center; margin-top: 30px; font-size: 12px; color: #777; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Nuova Richiesta Villetta <?php echo e($villaName); ?></h1>
        <p>Methe Resort - Sistema Richieste</p>
    </div>
    
    <div class="content">
        <p>Ciao, hai ricevuto una nuova richiesta di informazioni per la <strong>Villetta <?php echo e($villaName); ?></strong>.</p>
        
        <div class="info-box">
            <h3>📋 Informazioni Richiedente</h3>
            <p><span class="label">Nome:</span> <?php echo e($fullName ?? $inquiry->name . ' ' . $inquiry->surname); ?></p>
            <p><span class="label">Email:</span> <?php echo e($inquiry->email); ?></p>
            <p><span class="label">Telefono:</span> <?php echo e($inquiry->phone ?? 'Non fornito'); ?></p>
            <p><span class="label">Data richiesta:</span> <?php echo e($inquiry->created_at ? $inquiry->created_at->format('d/m/Y H:i') : now()->format('d/m/Y H:i')); ?></p>
        </div>
        
        <?php if($inquiry->checkin_date && $inquiry->checkout_date): ?>
        <div class="info-box">
            <h3>📅 Periodo Richiesto</h3>
            <p><span class="label">Check-in:</span> <?php echo e($inquiry->checkin_date->format('d/m/Y')); ?></p>
            <p><span class="label">Check-out:</span> <?php echo e($inquiry->checkout_date->format('d/m/Y')); ?></p>
            <p><span class="label">Durata:</span> <?php echo e($inquiry->checkin_date->diffInDays($inquiry->checkout_date)); ?> giorni</p>
        </div>
        <?php endif; ?>
        
        <div class="info-box">
            <h3>💬 Messaggio</h3>
            <p><?php echo e(nl2br(e($inquiry->message))); ?></p>
        </div>
        
        <div style="text-align: center; margin: 30px 0;">
            <a href="<?php echo e(config('app.url')); ?>/admin/dashboard" class="btn">
                👁️ Vedi nel Pannello Admin
            </a>
        </div>
        
        <p><strong>ID Richiesta:</strong> #<?php echo e($inquiry->id); ?></p>
        <p><strong>Stato:</strong> Nuova</p>
    </div>
    
    <div class="footer">
        <p>© <?php echo e(date('Y')); ?> Methe Resort. Tutti i diritti riservati.</p>
        <p>Questo messaggio è stato generato automaticamente dal sistema di richieste.</p>
    </div>
</body>
</html><?php /**PATH C:\Methe\test.metheresort.it\resources\views/emails/villa-inquiry-notification.blade.php ENDPATH**/ ?>