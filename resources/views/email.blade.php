<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Reset Password Admin - {{ config('app.name') }}</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #343a40; color: white; padding: 20px; text-align: center; }
        .content { padding: 30px; background-color: #f8f9fa; }
        .button { display: inline-block; padding: 12px 24px; background-color: #343a40; 
                 color: white; text-decoration: none; border-radius: 4px; }
        .footer { margin-top: 20px; text-align: center; color: #6c757d; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h2>Reset Password Admin - {{ config('app.name') }}</h2>
        </div>
        
        <div class="content">
            <p>Ciao,</p>
            <p>Hai richiesto il reset della password per il tuo account amministratore.</p>
            <p>Clicca sul pulsante qui sotto per reimpostare la tua password:</p>
            
            <p style="text-align: center; margin: 30px 0;">
                <a href="{{ $url }}" class="button">Reimposta Password Admin</a>
            </p>
            
            <p>Se non hai richiesto il reset della password, ignora questa email.</p>
            <p>Il link scadrà tra 60 minuti.</p>
        </div>
        
        <div class="footer">
            <p>© {{ date('Y') }} {{ config('app.name') }}. Tutti i diritti riservati.</p>
        </div>
    </div>
</body>
</html>