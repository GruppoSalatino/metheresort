<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Nuova Richiesta Contatto - Methe Resort</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            background-color: #f8f9fa;
            padding: 20px;
        }
        
        .email-container {
            max-width: 650px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
        }
        
        .email-header {
            background: linear-gradient(135deg, #1a5f7a 0%, #2a8ca6 100%);
            color: white;
            padding: 30px 20px;
            text-align: center;
            border-bottom: 4px solid #8eb6b6;
        }
        
        .logo {
            font-size: 28px;
            font-weight: 700;
            margin-bottom: 10px;
            letter-spacing: 1px;
        }
        
        .logo-subtitle {
            font-size: 14px;
            opacity: 0.9;
            font-weight: 300;
        }
        
        .email-title {
            font-size: 22px;
            margin-top: 20px;
            font-weight: 600;
        }
        
        .email-content {
            padding: 30px;
        }
        
        .intro-text {
            font-size: 16px;
            color: #555;
            margin-bottom: 25px;
            line-height: 1.7;
        }
        
        .info-section {
            background-color: #f8fafc;
            border-radius: 8px;
            padding: 20px;
            margin-bottom: 25px;
            border-left: 4px solid #2a8ca6;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
        }
        
        .section-title {
            color: #1a5f7a;
            font-size: 18px;
            margin-bottom: 15px;
            display: flex;
            align-items: center;
            font-weight: 600;
        }
        
        .section-title i {
            margin-right: 10px;
            font-size: 20px;
        }
        
        .info-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
            gap: 15px;
        }
        
        .info-item {
            margin-bottom: 8px;
        }
        
        .info-label {
            font-weight: 600;
            color: #4a5568;
            display: inline-block;
            min-width: 120px;
        }
        
        .info-value {
            color: #2d3748;
        }
        
        .department-badge {
            display: inline-block;
            background-color: #2a8ca6;
            color: white;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
        }
        
        .message-box {
            background-color: #fff9f0;
            border: 1px solid #fed7aa;
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
            font-style: italic;
            line-height: 1.7;
        }
        
        .cta-container {
            text-align: center;
            margin: 30px 0;
            padding: 20px;
            background-color: #f0f9ff;
            border-radius: 8px;
        }
        
        .btn-admin {
            display: inline-block;
            background: linear-gradient(to right, #2a8ca6, #1a5f7a);
            color: #ffffff;
            padding: 14px 30px;
            text-decoration: none;
            border-radius: 6px;
            font-weight: 600;
            font-size: 16px;
            transition: all 0.3s ease;
            box-shadow: 0 4px 12px rgba(42, 140, 166, 0.2);
        }
        
        .btn-admin:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 16px rgba(42, 140, 166, 0.3);
            background: linear-gradient(to right, #1a5f7a, #2a8ca6);
        }
        
        .btn-admin i {
            margin-right: 8px;
        }
        
        .meta-info {
            background-color: #f8fafc;
            padding: 20px;
            border-radius: 8px;
            margin-top: 25px;
            border-top: 1px solid #e2e8f0;
        }
        
        .meta-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 20px;
        }
        
        .meta-item {
            flex: 1;
            min-width: 150px;
        }
        
        .meta-label {
            font-size: 13px;
            color: #718096;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 5px;
        }
        
        .meta-value {
            font-size: 15px;
            color: #2d3748;
            font-weight: 600;
        }
        
        .priority-high {
            color: #e53e3e;
        }
        
        .email-footer {
            background-color: #1a202c;
            color: #a0aec0;
            padding: 25px;
            text-align: center;
            font-size: 13px;
            line-height: 1.5;
        }
        
        .footer-links {
            margin-top: 15px;
        }
        
        .footer-links a {
            color: #8eb6b6;
            text-decoration: none;
            margin: 0 10px;
            transition: color 0.2s;
        }
        
        .footer-links a:hover {
            color: #ffffff;
            text-decoration: underline;
        }
        
        .copyright {
            margin-top: 15px;
            font-size: 12px;
            color: #718096;
        }
        
        .highlight {
            color: #2a8ca6;
            font-weight: 600;
        }
        
        @media (max-width: 600px) {
            .email-container {
                border-radius: 0;
            }
            
            .email-content {
                padding: 20px;
            }
            
            .info-grid {
                grid-template-columns: 1fr;
            }
            
            .meta-grid {
                flex-direction: column;
                gap: 15px;
            }
        }
    </style>
</head>
<body>
    <div class="email-container">
        <!-- Intestazione -->
        <div class="email-header">
            <div class="logo">METHE RESORT</div>
            <div class="logo-subtitle">Lusso e tranquillità nel cuore del Salento</div>
            <div class="email-title">
                <i class="fas fa-envelope-open-text" style="margin-right: 10px;"></i>
                Nuova Richiesta Contatto
            </div>
        </div>
        
        <!-- Contenuto principale -->
        <div class="email-content">
            <p class="intro-text">
                Ciao, hai ricevuto una nuova richiesta di contatto dal sito web.
                Di seguito tutti i dettagli del potenziale cliente.
            </p>
            
            <!-- Badge dipartimento -->
            <div style="text-align: center; margin-bottom: 25px;">
                <span class="department-badge">
                    <i class="fas fa-tag" style="margin-right: 5px;"></i>
                    <?php echo e($departmentName); ?>

                </span>
            </div>
            
            <!-- Sezione informazioni richiedente -->
            <div class="info-section">
                <div class="section-title">
                    <i class="fas fa-user-circle"></i> Informazioni Richiedente
                </div>
                <div class="info-grid">
                    <div class="info-item">
                        <span class="info-label">Nome e Cognome:</span>
                        <span class="info-value"><?php echo e($fullName); ?></span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Email:</span>
                        <span class="info-value"><?php echo e($inquiry->email); ?></span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Telefono:</span>
                        <span class="info-value"><?php echo e($inquiry->phone ?? 'Non fornito'); ?></span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Data richiesta:</span>
                        <span class="info-value"><?php echo e($inquiry->created_at->format('d/m/Y H:i')); ?></span>
                    </div>
                </div>
            </div>
            
            <!-- Dettaglio richiesta -->
            <div class="info-section">
                <div class="section-title">
                    <i class="fas fa-ticket-alt"></i> Dettaglio Richiesta
                </div>
                <div class="info-grid">
                    <div class="info-item">
                        <span class="info-label">Oggetto:</span>
                        <span class="info-value"><strong><?php echo e($inquiry->subject); ?></strong></span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Dipartimento:</span>
                        <span class="info-value"><?php echo e($departmentName); ?></span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Lingua:</span>
                        <span class="info-value"><?php echo e(strtoupper($inquiry->language)); ?></span>
                    </div>
                </div>
            </div>
            
            <!-- Messaggio del cliente -->
            <div class="info-section">
                <div class="section-title">
                    <i class="fas fa-comment-dots"></i> Messaggio del Cliente
                </div>
                <div class="message-box">
                    <?php echo e(nl2br(e($inquiry->message))); ?>

                </div>
            </div>
            
            <!-- Call to Action -->
            <div class="cta-container">
                <p style="margin-bottom: 20px; color: #4a5568;">
                    <i class="fas fa-info-circle" style="color: #2a8ca6; margin-right: 8px;"></i>
                    Gestisci questa richiesta direttamente dal pannello di amministrazione
                </p>
                <a href="<?php echo e(config('app.url')); ?>/admin/contacts" class="btn-admin">
                    <i class="fas fa-tachometer-alt"></i> Vai alle Richieste Contatto
                </a>
            </div>
            
            <!-- Informazioni meta -->
            <div class="meta-info">
                <div class="meta-grid">
                    <div class="meta-item">
                        <div class="meta-label">ID Richiesta</div>
                        <div class="meta-value">#<?php echo e($inquiry->id); ?></div>
                    </div>
                    <div class="meta-item">
                        <div class="meta-label">Stato</div>
                        <div class="meta-value priority-high">Nuova</div>
                    </div>
                    <div class="meta-item">
                        <div class="meta-label">Priorità</div>
                        <div class="meta-value" style="color: #dd6b20;">Normale</div>
                    </div>
                    <div class="meta-item">
                        <div class="meta-label">IP Cliente</div>
                        <div class="meta-value"><?php echo e($inquiry->source_ip ?? 'N/D'); ?></div>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- Footer -->
        <div class="email-footer">
            <div>
                <strong>Methe Resort</strong> | Strada Provinciale 55, 73048 Nardò (LE)
            </div>
            <div style="margin-top: 8px;">
                Tel: +39 0831 123456 | Email: info@metheresort.it
            </div>
            
            <div class="footer-links">
                <a href="<?php echo e(config('app.url')); ?>">Sito Web</a> |
                <a href="<?php echo e(config('app.url')); ?>/admin/dashboard">Admin</a> |
                <a href="<?php echo e(config('app.url')); ?>/privacy-policy">Privacy</a>
            </div>
            
            <div class="copyright">
                © <?php echo e(date('Y')); ?> Methe Resort. Tutti i diritti riservati.<br>
                Questo messaggio è stato generato automaticamente dal sistema di gestione richieste.
            </div>
        </div>
    </div>
</body>
</html><?php /**PATH C:\Methe\test.metheresort.it\resources\views/emails/contact-notification.blade.php ENDPATH**/ ?>