<!DOCTYPE html>
<html lang="<?php echo e($locale ?? 'it'); ?>">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo e($translations['logo_subtitle']); ?> - Methe Resort</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        /* RESET MODERNO */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            line-height: 1.5;
            color: #1e293b;
            background: #f8fafc;
            padding: 32px 20px;
            margin: 0;
            -webkit-font-smoothing: antialiased;
        }
        
        .email-container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 20px 40px -12px rgba(0, 0, 0, 0.08);
            animation: fadeIn 0.5s ease;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        /* HEADER ELEGANTE - VERSIONE CLIENT */
        .email-header {
            background: linear-gradient(165deg, #0f2e38 0%, #1a414d 100%);
            padding: 48px 32px 40px;
            position: relative;
            text-align: center;
        }
        
        .header-icon {
            width: 80px;
            height: 80px;
            background: rgba(212, 175, 55, 0.12);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 24px;
            border: 2px solid rgba(212, 175, 55, 0.3);
            backdrop-filter: blur(4px);
        }
        
        .header-icon i {
            font-size: 40px;
            color: #d4af37;
        }
        
        .logo {
            font-family: 'Cormorant Garamond', serif;
            font-size: 36px;
            font-weight: 700;
            color: white;
            letter-spacing: 2px;
            text-transform: uppercase;
            margin-bottom: 12px;
            text-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        
        .logo-subtitle {
            font-family: 'Cormorant Garamond', serif;
            font-size: 16px;
            font-weight: 400;
            color: rgba(255, 255, 255, 0.9);
            letter-spacing: 4px;
            text-transform: uppercase;
            display: inline-block;
            padding: 8px 24px;
            border-top: 1px solid rgba(212, 175, 55, 0.5);
            border-bottom: 1px solid rgba(212, 175, 55, 0.5);
        }
        
        /* CONTENUTO PRINCIPALE */
        .email-content {
            padding: 48px 40px;
            background: white;
        }
        
        /* GREETING */
        .greeting-section {
            margin-bottom: 32px;
        }
        
        .greeting {
            font-family: 'Cormorant Garamond', serif;
            font-size: 32px;
            font-weight: 600;
            color: #0f2e38;
            margin-bottom: 16px;
            line-height: 1.2;
        }
        
        .divider {
            width: 60px;
            height: 2px;
            background: #d4af37;
            margin-bottom: 24px;
        }
        
        .intro-text {
            color: #475569;
            font-size: 16px;
            line-height: 1.7;
            margin-bottom: 8px;
        }
        
        .highlight {
            color: #0f2e38;
            font-weight: 600;
            border-bottom: 1px solid #d4af37;
            padding-bottom: 2px;
        }
        
        /* DEPARTMENT BADGE */
        .dept-badge {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            background: #f1f5f9;
            padding: 10px 22px;
            border-radius: 100px;
            font-size: 14px;
            font-weight: 600;
            color: #0f2e38;
            margin: 16px 0 8px;
            border: 1px solid #e2e8f0;
        }
        
        .dept-badge i {
            color: #d4af37;
        }
        
        /* CONFIRMATION CARD */
        .confirmation-card {
            background: white;
            border: 1px solid #e2e8f0;
            border-radius: 16px;
            padding: 32px;
            margin: 32px 0;
            box-shadow: 0 8px 20px -8px rgba(0,0,0,0.04);
            position: relative;
        }
        
        .confirmation-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 32px;
            right: 32px;
            height: 4px;
            background: linear-gradient(90deg, #d4af37, #f3e5c2, #d4af37);
            border-radius: 4px 4px 0 0;
        }
        
        .card-header {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 28px;
        }
        
        .card-header i {
            width: 40px;
            height: 40px;
            background: #f1f5f9;
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #d4af37;
            font-size: 20px;
        }
        
        .card-header h2 {
            font-family: 'Cormorant Garamond', serif;
            font-size: 24px;
            font-weight: 600;
            color: #0f2e38;
            margin: 0;
        }
        
        /* GRIGLIE */
        .grid-2 {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 24px;
            margin-bottom: 28px;
        }
        
        .info-item {
            display: flex;
            flex-direction: column;
            gap: 6px;
        }
        
        .info-label {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 12px;
            font-weight: 600;
            color: #64748b;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        
        .info-label i {
            color: #d4af37;
            font-size: 13px;
            width: 16px;
        }
        
        .info-value {
            font-size: 17px;
            font-weight: 500;
            color: #0f172a;
        }
        
        .info-value strong {
            font-family: 'Cormorant Garamond', serif;
            font-size: 20px;
            font-weight: 700;
            color: #0f2e38;
        }
        
        /* MESSAGE BOX */
        .message-section {
            margin-top: 20px;
            padding-top: 20px;
            border-top: 1px solid #e2e8f0;
        }
        
        .message-label {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 12px;
            font-weight: 600;
            color: #64748b;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 12px;
        }
        
        .message-label i {
            color: #d4af37;
        }
        
        .message-content {
            background: #f8fafc;
            border-radius: 12px;
            padding: 20px;
            font-size: 15px;
            line-height: 1.7;
            color: #334155;
            border-left: 3px solid #d4af37;
        }
        
        /* PROCESS CARD */
        .process-card {
            background: linear-gradient(145deg, #fcf9f3, #fffcf8);
            border-radius: 16px;
            padding: 32px;
            margin: 32px 0;
            border: 1px solid #ffedce;
        }
        
        .process-header {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 20px;
        }
        
        .process-header i {
            width: 40px;
            height: 40px;
            background: rgba(212, 175, 55, 0.1);
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #d4af37;
            font-size: 20px;
        }
        
        .process-header h2 {
            font-family: 'Cormorant Garamond', serif;
            font-size: 24px;
            font-weight: 600;
            color: #0f2e38;
            margin: 0;
        }
        
        .process-text {
            color: #475569;
            font-size: 15px;
            line-height: 1.7;
            margin-bottom: 24px;
        }
        
        .process-highlight {
            font-family: 'Cormorant Garamond', serif;
            font-size: 18px;
            font-weight: 700;
            color: #0f2e38;
            background: rgba(212, 175, 55, 0.08);
            padding: 4px 12px;
            border-radius: 50px;
            display: inline-block;
            margin-left: 4px;
        }
        
        .process-steps {
            list-style: none;
            padding: 0;
        }
        
        .process-steps li {
            display: flex;
            align-items: flex-start;
            gap: 14px;
            margin-bottom: 18px;
            color: #475569;
            font-size: 15px;
            line-height: 1.6;
        }
        
        .step-icon {
            width: 26px;
            height: 26px;
            background: rgba(212, 175, 55, 0.1);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #d4af37;
            font-size: 14px;
            flex-shrink: 0;
            margin-top: 2px;
        }
        
        /* CONTACT CARD */
        .contact-card {
            background: #f8fafc;
            border-radius: 16px;
            padding: 32px;
            margin: 32px 0;
            border: 1px solid #e2e8f0;
        }
        
        .contact-header {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 28px;
        }
        
        .contact-header i {
            width: 40px;
            height: 40px;
            background: white;
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #d4af37;
            font-size: 20px;
            border: 1px solid #e2e8f0;
        }
        
        .contact-header h2 {
            font-family: 'Cormorant Garamond', serif;
            font-size: 24px;
            font-weight: 600;
            color: #0f2e38;
            margin: 0;
        }
        
        .contact-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
        }
        
        .contact-item {
            display: flex;
            align-items: center;
            gap: 14px;
            padding: 16px;
            background: white;
            border-radius: 12px;
            border: 1px solid #e2e8f0;
            transition: all 0.2s;
        }
        
        .contact-item:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 16px rgba(0,0,0,0.04);
            border-color: #d4af37;
        }
        
        .contact-icon {
            width: 40px;
            height: 40px;
            background: rgba(212, 175, 55, 0.08);
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #d4af37;
            font-size: 18px;
        }
        
        .contact-details {
            flex: 1;
        }
        
        .contact-label {
            font-size: 11px;
            font-weight: 700;
            color: #64748b;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 4px;
        }
        
        .contact-value {
            font-size: 14px;
            font-weight: 600;
            color: #0f2e38;
            line-height: 1.4;
        }
        
        /* ASSURANCE BANNER */
        .assurance-banner {
            background: linear-gradient(145deg, #0f2e38, #1a414d);
            border-radius: 16px;
            padding: 28px 32px;
            margin: 32px 0 16px;
            display: flex;
            align-items: center;
            gap: 18px;
            box-shadow: 0 12px 24px -8px rgba(15, 46, 56, 0.25);
        }
        
        .assurance-icon {
            width: 52px;
            height: 52px;
            background: rgba(212, 175, 55, 0.15);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 2px solid rgba(212, 175, 55, 0.3);
        }
        
        .assurance-icon i {
            font-size: 24px;
            color: #d4af37;
        }
        
        .assurance-text {
            color: white;
            font-size: 16px;
            font-weight: 500;
            line-height: 1.5;
            margin: 0;
            flex: 1;
        }
        
        .assurance-text strong {
            color: #d4af37;
            font-weight: 700;
        }
        
        /* FOOTER */
        .email-footer {
            background: #0a1a1f;
            padding: 48px 40px;
            text-align: center;
            border-top: 1px solid rgba(212, 175, 55, 0.2);
        }
        
        .footer-logo {
            font-family: 'Cormorant Garamond', serif;
            font-size: 28px;
            font-weight: 700;
            color: #d4af37;
            letter-spacing: 2px;
            margin-bottom: 20px;
        }
        
        .footer-details {
            color: #94a3b8;
            font-size: 14px;
            line-height: 1.7;
            margin-bottom: 24px;
        }
        
        .footer-contact {
            display: flex;
            justify-content: center;
            gap: 24px;
            margin: 24px 0;
            color: #cbd5e1;
            font-size: 14px;
            flex-wrap: wrap;
        }
        
        .footer-contact i {
            color: #d4af37;
            margin-right: 8px;
            width: 16px;
        }
        
        .footer-links {
            display: flex;
            justify-content: center;
            gap: 32px;
            margin: 28px 0 24px;
            padding-top: 24px;
            border-top: 1px solid rgba(212, 175, 55, 0.1);
            flex-wrap: wrap;
        }
        
        .footer-links a {
            color: #cbd5e1;
            text-decoration: none;
            font-size: 13px;
            font-weight: 500;
            letter-spacing: 0.5px;
            transition: all 0.2s;
            display: inline-flex;
            align-items: center;
            gap: 6px;
        }
        
        .footer-links a i {
            color: #d4af37;
            font-size: 12px;
        }
        
        .footer-links a:hover {
            color: white;
        }
        
        .copyright {
            color: #64748b;
            font-size: 12px;
            line-height: 1.6;
            margin-top: 24px;
            padding-top: 24px;
            border-top: 1px solid rgba(255,255,255,0.05);
        }
        
        .luxury-tag {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            margin-top: 20px;
            padding: 8px 20px;
            background: rgba(212, 175, 55, 0.05);
            border-radius: 100px;
            color: #d4af37;
            font-size: 12px;
            font-weight: 500;
            letter-spacing: 1px;
            border: 1px solid rgba(212, 175, 55, 0.2);
        }
        
        .luxury-tag i {
            font-size: 14px;
        }
        
        /* RESPONSIVE */
        @media (max-width: 500px) {
            body {
                padding: 16px;
            }
            
            .email-content {
                padding: 32px 24px;
            }
            
            .grid-2,
            .contact-grid {
                grid-template-columns: 1fr;
                gap: 16px;
            }
            
            .confirmation-card,
            .process-card,
            .contact-card {
                padding: 24px;
            }
            
            .assurance-banner {
                flex-direction: column;
                text-align: center;
                padding: 24px;
            }
            
            .footer-contact {
                flex-direction: column;
                gap: 12px;
            }
            
            .footer-links {
                gap: 20px;
            }
            
            .greeting {
                font-size: 28px;
            }
        }
        
        /* UTILITY */
        .text-gold {
            color: #d4af37;
        }
        
        .bg-soft-gold {
            background: rgba(212, 175, 55, 0.05);
        }
        
        .border-gold {
            border-color: #d4af37;
        }
        
        .fw-600 {
            font-weight: 600;
        }
    </style>
</head>
<body>
    <div class="email-container">
        <!-- Header elegante con icona -->
        <div class="email-header">
            <div class="header-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <div class="logo">METHE RESORT</div>
            <div class="logo-subtitle"><?php echo e($translations['logo_subtitle']); ?></div>
        </div>
        
        <!-- Contenuto principale -->
        <div class="email-content">
            <!-- Greeting personalizzato -->
            <div class="greeting-section">
                <h1 class="greeting"><?php echo e($translations['greeting']); ?>, <?php echo e($fullName); ?></h1>
                <div class="divider"></div>
                <p class="intro-text">
                    <i class="fas fa-spa" style="color: #d4af37; margin-right: 8px;"></i>
                    <?php echo e($translations['intro_text']); ?> 
                    <span class="highlight">Methe Resort</span>.
                </p>
                <p class="intro-text"><?php echo e($translations['intro_text_2']); ?></p>
            </div>
            
            <!-- Dipartimento badge -->
            <?php if(isset($departmentName)): ?>
            <div style="display: flex; justify-content: center;">
                <span class="dept-badge">
                    <i class="fas fa-building"></i>
                    <?php echo e($departmentName); ?>

                    <span style="width: 4px; height: 4px; background: #d4af37; border-radius: 50%; margin-left: 6px;"></span>
                    <span style="font-weight: 400; color: #64748b;"><?php echo e($translations['department']); ?></span>
                </span>
            </div>
            <?php endif; ?>
            
            <!-- Card di conferma - Riepilogo richiesta -->
            <div class="confirmation-card">
                <div class="card-header">
                    <i class="fas fa-file-check"></i>
                    <h2><?php echo e($translations['confirmation_title']); ?></h2>
                </div>
                
                <div class="grid-2">
                    <div class="info-item">
                        <span class="info-label">
                            <i class="fas fa-hashtag"></i> <?php echo e($translations['request_number']); ?>

                        </span>
                        <span class="info-value">
                            <strong>#<?php echo e(str_pad($inquiry->id, 6, '0', STR_PAD_LEFT)); ?></strong>
                        </span>
                    </div>
                    
                    <div class="info-item">
                        <span class="info-label">
                            <i class="fas fa-calendar-check"></i> <?php echo e($translations['date_sent']); ?>

                        </span>
                        <span class="info-value">
                            <?php if($locale == 'en'): ?>
                                <?php echo e($inquiry->created_at->format('M d, Y • H:i')); ?>

                            <?php elseif($locale == 'de'): ?>
                                <?php echo e($inquiry->created_at->format('d.m.Y • H:i')); ?>

                            <?php else: ?>
                                <?php echo e($inquiry->created_at->format('d/m/Y • H:i')); ?>

                            <?php endif; ?>
                        </span>
                    </div>
                    
                    <div class="info-item">
                        <span class="info-label">
                            <i class="fas fa-sitemap"></i> <?php echo e($translations['department']); ?>

                        </span>
                        <span class="info-value">
                            <strong style="color: #0f2e38;"><?php echo e($departmentName); ?></strong>
                        </span>
                    </div>
                    
                    <div class="info-item">
                        <span class="info-label">
                            <i class="fas fa-tag"></i> <?php echo e($translations['subject']); ?>

                        </span>
                        <span class="info-value" style="background: #f1f5f9; padding: 4px 14px; border-radius: 100px; font-size: 14px; display: inline-block;">
                            <?php echo e($inquiry->subject); ?>

                        </span>
                    </div>
                </div>
                
                <div class="message-section">
                    <div class="message-label">
                        <i class="fas fa-quote-right"></i> <?php echo e($translations['your_message']); ?>

                    </div>
                    <div class="message-content">
                        <i class="fas fa-quote-left" style="color: #d4af37; opacity: 0.5; margin-right: 6px; font-size: 14px;"></i>
                        <?php echo e(nl2br(e($inquiry->message))); ?>

                    </div>
                </div>
            </div>
            
            <!-- Processo di gestione -->
            <div class="process-card">
                <div class="process-header">
                    <i class="fas fa-timeline"></i>
                    <h2><?php echo e($translations['process_title']); ?></h2>
                </div>
                
                <p class="process-text">
                    <?php echo e($translations['process_text']); ?>

                    <span class="process-highlight">
                        <i class="fas fa-clock" style="margin-right: 6px;"></i>
                        <?php echo e($translations['process_time']); ?> <?php echo e($translations['process_work']); ?>

                    </span>
                </p>
                
                <ul class="process-steps">
                    <li>
                        <span class="step-icon">
                            <i class="fas fa-check"></i>
                        </span>
                        <span><strong style="color: #0f2e38;">Ricezione:</strong> <?php echo e($translations['process_list_1']); ?> <span style="color: #d4af37; font-weight: 600;"><?php echo e($departmentName); ?></span></span>
                    </li>
                    <li>
                        <span class="step-icon">
                            <i class="fas fa-users"></i>
                        </span>
                        <span><strong style="color: #0f2e38;">Analisi:</strong> <?php echo e($translations['process_list_2']); ?></span>
                    </li>
                    <li>
                        <span class="step-icon">
                            <i class="fas fa-reply-all"></i>
                        </span>
                        <span><strong style="color: #0f2e38;">Risposta:</strong> <?php echo e($translations['process_list_3']); ?></span>
                    </li>
                </ul>
            </div>
            
            <!-- Contatti e assistenza -->
            <div class="contact-card">
                <div class="contact-header">
                    <i class="fas fa-concierge-bell"></i>
                    <h2><?php echo e($translations['contact_title']); ?></h2>
                </div>
                
                <div class="contact-grid">
                    <div class="contact-item">
                        <div class="contact-icon">
                            <i class="fas fa-phone-alt"></i>
                        </div>
                        <div class="contact-details">
                            <div class="contact-label"><?php echo e($translations['phone']); ?></div>
                            <div class="contact-value">+39 0831 123456</div>
                            <span style="font-size: 11px; color: #64748b;">Lun-Ven, 9:00-18:00</span>
                        </div>
                    </div>
                    
                    <div class="contact-item">
                        <div class="contact-icon">
                            <i class="fas fa-envelope"></i>
                        </div>
                        <div class="contact-details">
                            <div class="contact-label"><?php echo e($translations['email']); ?></div>
                            <div class="contact-value">info@metheresort.it</div>
                            <span style="font-size: 11px; color: #64748b;">Risposta entro 24h</span>
                        </div>
                    </div>
                    
                    <div class="contact-item">
                        <div class="contact-icon">
                            <i class="fas fa-map-pin"></i>
                        </div>
                        <div class="contact-details">
                            <div class="contact-label"><?php echo e($translations['address']); ?></div>
                            <div class="contact-value">Via Lungomare 123</div>
                            <span style="font-size: 11px; color: #64748b;">74020 Lizzano, TA</span>
                        </div>
                    </div>
                    
                    <div class="contact-item">
                        <div class="contact-icon">
                            <i class="fas fa-clock"></i>
                        </div>
                        <div class="contact-details">
                            <div class="contact-label"><?php echo e($translations['office_hours']); ?></div>
                            <div class="contact-value"><?php echo e($translations['office_hours_value']); ?></div>
                            <span style="font-size: 11px; color: #64748b;">Check-in: 15:00 - 22:00</span>
                        </div>
                    </div>
                </div>
                
                <div style="display: flex; gap: 12px; margin-top: 24px; padding-top: 20px; border-top: 1px solid #e2e8f0; justify-content: center;">
                    <span style="display: flex; align-items: center; gap: 6px; background: white; padding: 6px 16px; border-radius: 100px; border: 1px solid #e2e8f0;">
                        <i class="fab fa-whatsapp" style="color: #25D366;"></i>
                        <span style="font-size: 13px; font-weight: 500;">+39 0831 123457</span>
                    </span>
                    <span style="display: flex; align-items: center; gap: 6px; background: white; padding: 6px 16px; border-radius: 100px; border: 1px solid #e2e8f0;">
                        <i class="fas fa-globe"></i>
                        <span style="font-size: 13px; font-weight: 500;">www.metheresort.it</span>
                    </span>
                </div>
            </div>
        </div>
        
        <!-- Footer lusso -->
        <div class="email-footer">
            <div class="footer-logo">METHE RESORT</div>
            
            <div class="footer-details">
                <?php echo e($translations['footer_address']); ?><br>
                <?php echo e($translations['footer_vat']); ?>

            </div>
            
            <div class="footer-contact">
                <span><i class="fas fa-phone-alt"></i> +39 0831 123456</span>
                <span><i class="fas fa-envelope"></i> info@metheresort.it</span>
                <span><i class="fas fa-map-marker-alt"></i> Lizzano, Puglia</span>
            </div>
            
            <div class="footer-links">
                <a href="<?php echo e(config('app.url')); ?>">
                    <i class="fas fa-globe"></i> <?php echo e($translations['footer_website']); ?>

                </a>
                <a href="<?php echo e(config('app.url')); ?>/servizi">
                    <i class="fas fa-umbrella-beach"></i> <?php echo e($translations['footer_services']); ?>

                </a>
                <a href="<?php echo e(config('app.url')); ?>/privacy-policy">
                    <i class="fas fa-lock"></i> <?php echo e($translations['footer_privacy']); ?>

                </a>
            </div>
            
            <div class="copyright">
                © <?php echo e(date('Y')); ?> Methe Resort. <?php echo e($translations['footer_copyright']); ?><br>
                <?php echo e($translations['footer_auto_message']); ?>

            </div>
            
            <div class="luxury-tag">
                <i class="fas fa-gem"></i> Luxury in the heart of Salento
                <i class="fas fa-gem" style="margin-left: 6px;"></i>
            </div>
            
            <!-- Social proof -->
            <div style="margin-top: 24px; display: flex; justify-content: center; gap: 20px;">
                <span style="display: flex; align-items: center; gap: 4px; color: #94a3b8; font-size: 11px;">
                    <i class="fas fa-star" style="color: #d4af37;"></i>
                    <i class="fas fa-star" style="color: #d4af37;"></i>
                    <i class="fas fa-star" style="color: #d4af37;"></i>
                    <i class="fas fa-star" style="color: #d4af37;"></i>
                    <i class="fas fa-star" style="color: #d4af37;"></i>
                    5.0 (482 recensioni)
                </span>
            </div>
        </div>
    </div>
</body>
</html><?php /**PATH C:\Methe\test.metheresort.it\resources\views/emails/contact-confirmation.blade.php ENDPATH**/ ?>