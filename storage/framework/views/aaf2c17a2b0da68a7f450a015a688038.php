<!DOCTYPE html>
<html lang="<?php echo e($locale ?? 'it'); ?>">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo e($translations['email_title']); ?> - Methe Resort</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Cormorant+Garamond:wght@400;500;600;700&display=swap" rel="stylesheet">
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
            background: #f1f5f9;
            padding: 32px 20px;
            margin: 0;
            -webkit-font-smoothing: antialiased;
        }
        
        .email-container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.04);
        }
        
        /* HEADER MINIMALISTA */
        .email-header {
            background: #0f2c33;
            padding: 32px 32px 28px;
            position: relative;
        }
        
        .brand {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 24px;
        }
        
        .logo {
            font-family: 'Cormorant Garamond', serif;
            font-size: 28px;
            font-weight: 700;
            color: #d4af37;
            letter-spacing: 1.2px;
            text-transform: uppercase;
        }
        
        .badge {
            background: rgba(212, 175, 55, 0.12);
            color: #d4af37;
            padding: 6px 14px;
            border-radius: 100px;
            font-size: 12px;
            font-weight: 600;
            letter-spacing: 0.8px;
            text-transform: uppercase;
            border: 1px solid rgba(212, 175, 55, 0.2);
        }
        
        .title-section {
            display: flex;
            align-items: center;
            gap: 12px;
        }
        
        .title-icon {
            width: 48px;
            height: 48px;
            background: rgba(212, 175, 55, 0.1);
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #d4af37;
            font-size: 24px;
        }
        
        .title-content h1 {
            font-family: 'Cormorant Garamond', serif;
            font-size: 24px;
            font-weight: 600;
            color: white;
            margin: 0 0 4px;
            line-height: 1.2;
        }
        
        .title-content p {
            color: #94a3b8;
            font-size: 13px;
            margin: 0;
        }
        
        /* CONTENUTO */
        .email-content {
            padding: 32px;
        }
        
        /* INTRO */
        .intro-card {
            background: #f8fafc;
            border-radius: 12px;
            padding: 20px;
            margin-bottom: 32px;
            display: flex;
            align-items: flex-start;
            gap: 12px;
            border-left: 3px solid #d4af37;
        }
        
        .intro-card i {
            color: #d4af37;
            font-size: 18px;
            margin-top: 2px;
        }
        
        .intro-card p {
            color: #475569;
            font-size: 14px;
            line-height: 1.6;
            margin: 0;
            flex: 1;
        }
        
        /* CARD SECTIONS */
        .card {
            background: white;
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 24px;
            margin-bottom: 24px;
            transition: all 0.2s;
        }
        
        .card-header {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 20px;
            padding-bottom: 16px;
            border-bottom: 1px solid #e2e8f0;
        }
        
        .card-header i {
            width: 32px;
            height: 32px;
            background: #f1f5f9;
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #0f2c33;
            font-size: 16px;
        }
        
        .card-header h2 {
            font-family: 'Cormorant Garamond', serif;
            font-size: 20px;
            font-weight: 600;
            color: #0f2c33;
            margin: 0;
        }
        
        /* GRIGLIE */
        .grid-2 {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
        }
        
        .grid-4 {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 16px;
        }
        
        /* INFO ITEMS */
        .info-item {
            display: flex;
            flex-direction: column;
            gap: 6px;
        }
        
        .info-label {
            display: flex;
            align-items: center;
            gap: 6px;
            font-size: 11px;
            font-weight: 600;
            color: #64748b;
            text-transform: uppercase;
            letter-spacing: 0.4px;
        }
        
        .info-label i {
            color: #d4af37;
            font-size: 12px;
            width: 14px;
        }
        
        .info-value {
            font-size: 15px;
            font-weight: 500;
            color: #0f172a;
            word-break: break-word;
        }
        
        .info-value strong {
            font-weight: 700;
            color: #0f2c33;
        }
        
        /* SUBJECT TAG */
        .subject-tag {
            background: #f1f5f9;
            padding: 6px 14px;
            border-radius: 100px;
            font-size: 13px;
            font-weight: 600;
            color: #0f2c33;
            display: inline-block;
        }
        
        /* MESSAGE BOX */
        .message-box {
            background: #f8fafc;
            border-radius: 10px;
            padding: 20px;
            margin-top: 8px;
            font-size: 14px;
            line-height: 1.7;
            color: #334155;
            border: 1px solid #e2e8f0;
        }
        
        /* DEPARTMENT BADGE */
        .dept-badge {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background: #f1f5f9;
            padding: 8px 18px;
            border-radius: 100px;
            font-size: 13px;
            font-weight: 600;
            color: #0f2c33;
            margin-bottom: 8px;
        }
        
        .dept-badge i {
            color: #d4af37;
        }
        
        /* CTA SECTION */
        .cta-section {
            background: #f8fafc;
            border-radius: 12px;
            padding: 24px;
            margin: 32px 0 24px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 16px;
        }
        
        .cta-info {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .cta-info i {
            color: #d4af37;
            font-size: 20px;
        }
        
        .cta-info span {
            font-size: 13px;
            color: #475569;
        }
        
        .btn {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            background: #0f2c33;
            color: white;
            padding: 12px 28px;
            border-radius: 100px;
            text-decoration: none;
            font-size: 14px;
            font-weight: 600;
            letter-spacing: 0.3px;
            transition: all 0.2s;
            border: 1px solid transparent;
        }
        
        .btn i {
            color: #d4af37;
            font-size: 14px;
        }
        
        .btn:hover {
            background: #1a3f4a;
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(15, 44, 51, 0.12);
        }
        
        /* META GRID */
        .meta-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 12px;
        }
        
        .meta-item {
            background: #f8fafc;
            border-radius: 10px;
            padding: 14px 8px;
            text-align: center;
            border: 1px solid #e2e8f0;
        }
        
        .meta-icon {
            color: #d4af37;
            font-size: 16px;
            margin-bottom: 8px;
        }
        
        .meta-label {
            font-size: 10px;
            font-weight: 600;
            color: #64748b;
            text-transform: uppercase;
            letter-spacing: 0.4px;
            margin-bottom: 4px;
        }
        
        .meta-value {
            font-size: 15px;
            font-weight: 700;
            color: #0f2c33;
            font-family: 'Cormorant Garamond', serif;
        }
        
        .status {
            display: inline-block;
            background: #d4af37;
            color: white;
            padding: 4px 12px;
            border-radius: 100px;
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.3px;
        }
        
        /* FOOTER */
        .email-footer {
            background: #f8fafc;
            padding: 32px;
            text-align: center;
            border-top: 1px solid #e2e8f0;
        }
        
        .footer-logo {
            font-family: 'Cormorant Garamond', serif;
            font-size: 22px;
            font-weight: 700;
            color: #0f2c33;
            margin-bottom: 16px;
        }
        
        .footer-details {
            display: flex;
            justify-content: center;
            gap: 24px;
            margin: 16px 0;
            font-size: 12px;
            color: #475569;
            flex-wrap: wrap;
        }
        
        .footer-details i {
            color: #d4af37;
            margin-right: 6px;
            width: 14px;
        }
        
        .copyright {
            margin-top: 24px;
            padding-top: 20px;
            border-top: 1px solid #e2e8f0;
            font-size: 11px;
            color: #64748b;
        }
        
        .system-badge {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            background: white;
            padding: 6px 16px;
            border-radius: 100px;
            font-size: 11px;
            color: #475569;
            border: 1px solid #e2e8f0;
            margin-top: 16px;
        }
        
        .system-badge i {
            color: #d4af37;
        }
        
        /* RESPONSIVE */
        @media (max-width: 500px) {
            .email-content {
                padding: 24px;
            }
            
            .grid-2,
            .grid-4,
            .meta-grid {
                grid-template-columns: 1fr;
                gap: 16px;
            }
            
            .brand {
                flex-direction: column;
                align-items: flex-start;
                gap: 12px;
            }
            
            .cta-section {
                flex-direction: column;
                align-items: stretch;
            }
            
            .btn {
                justify-content: center;
            }
            
            .footer-details {
                flex-direction: column;
                gap: 12px;
            }
        }
        
        /* UTILITY */
        .link {
            color: #0f2c33;
            text-decoration: none;
            border-bottom: 1px solid #d4af37;
            font-weight: 500;
        }
        
        .text-muted {
            color: #94a3b8;
            font-style: italic;
        }
        
        .w-100 {
            width: 100%;
        }
    </style>
</head>
<body>
    <div class="email-container">
        <!-- Header raffinato -->
        <div class="email-header">
            <div class="brand">
                <span class="logo">METHE RESORT</span>
                <span class="badge">
                    <i class="fas fa-shield-alt" style="margin-right: 6px;"></i>
                    ADMIN
                </span>
            </div>
            
            <div class="title-section">
                <div class="title-icon">
                    <i class="fas fa-envelope-open-text"></i>
                </div>
                <div class="title-content">
                    <h1><?php echo e($translations['email_title']); ?></h1>
                    <p>
                        <i class="fas fa-clock" style="margin-right: 4px;"></i>
                        <?php echo e(now()->format('d/m/Y H:i')); ?>

                    </p>
                </div>
            </div>
        </div>
        
        <!-- Corpo email -->
        <div class="email-content">
            <!-- Intro -->
            <div class="intro-card">
                <i class="fas fa-quote-left"></i>
                <p><?php echo e($translations['intro_text']); ?></p>
            </div>
            
            <!-- Dipartimento -->
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                <span class="dept-badge">
                    <i class="fas fa-building"></i>
                    <?php echo e($translations['department_badge']); ?>: <strong style="margin-left: 4px;"><?php echo e($departmentName); ?></strong>
                </span>
                <span style="font-size: 12px; color: #64748b;">
                    <i class="fas fa-fingerprint"></i> ID: #<?php echo e($inquiry->id); ?>

                </span>
            </div>
            
            <!-- Richiedente -->
            <div class="card">
                <div class="card-header">
                    <i class="fas fa-user"></i>
                    <h2><?php echo e($translations['section_applicant']); ?></h2>
                </div>
                
                <div class="grid-2">
                    <div class="info-item">
                        <span class="info-label">
                            <i class="fas fa-user-circle"></i> <?php echo e($translations['label_fullname']); ?>

                        </span>
                        <span class="info-value"><strong><?php echo e($fullName); ?></strong></span>
                    </div>
                    
                    <div class="info-item">
                        <span class="info-label">
                            <i class="fas fa-envelope"></i> <?php echo e($translations['label_email']); ?>

                        </span>
                        <span class="info-value">
                            <a href="mailto:<?php echo e($inquiry->email); ?>" class="link">
                                <?php echo e($inquiry->email); ?>

                            </a>
                        </span>
                    </div>
                    
                    <div class="info-item">
                        <span class="info-label">
                            <i class="fas fa-phone-alt"></i> <?php echo e($translations['label_phone']); ?>

                        </span>
                        <span class="info-value">
                            <?php if($inquiry->phone): ?>
                                <a href="tel:<?php echo e($inquiry->phone); ?>" style="color: #0f172a; text-decoration: none;">
                                    <i class="fas fa-mobile-alt" style="color: #d4af37; margin-right: 4px;"></i>
                                    <?php echo e($inquiry->phone); ?>

                                </a>
                            <?php else: ?>
                                <span class="text-muted">
                                    <i class="fas fa-minus-circle"></i> <?php echo e($translations['phone_not_provided']); ?>

                                </span>
                            <?php endif; ?>
                        </span>
                    </div>
                    
                    <div class="info-item">
                        <span class="info-label">
                            <i class="fas fa-calendar"></i> <?php echo e($translations['label_date']); ?>

                        </span>
                        <span class="info-value">
                            <i class="fas fa-clock" style="color: #d4af37; margin-right: 4px;"></i>
                            <?php if($locale == 'en'): ?>
                                <?php echo e($inquiry->created_at->format('M d, Y H:i')); ?>

                            <?php elseif($locale == 'de'): ?>
                                <?php echo e($inquiry->created_at->format('d.m.Y H:i')); ?>

                            <?php else: ?>
                                <?php echo e($inquiry->created_at->format('d/m/Y H:i')); ?>

                            <?php endif; ?>
                        </span>
                    </div>
                </div>
            </div>
            
            <!-- Dettagli richiesta -->
            <div class="card">
                <div class="card-header">
                    <i class="fas fa-clipboard-list"></i>
                    <h2><?php echo e($translations['section_details']); ?></h2>
                </div>
                
                <div class="grid-2">
                    <div class="info-item">
                        <span class="info-label">
                            <i class="fas fa-tag"></i> <?php echo e($translations['label_subject']); ?>

                        </span>
                        <span class="info-value">
                            <span class="subject-tag">
                                <i class="fas fa-circle" style="color: #d4af37; font-size: 8px; margin-right: 6px;"></i>
                                <?php echo e($inquiry->subject); ?>

                            </span>
                        </span>
                    </div>
                    
                    <div class="info-item">
                        <span class="info-label">
                            <i class="fas fa-sitemap"></i> <?php echo e($translations['label_department']); ?>

                        </span>
                        <span class="info-value">
                            <span style="font-weight: 600; color: #0f2c33;">
                                <i class="fas fa-arrow-right" style="color: #d4af37; margin-right: 6px;"></i>
                                <?php echo e($departmentName); ?>

                            </span>
                        </span>
                    </div>
                    
                    <div class="info-item">
                        <span class="info-label">
                            <i class="fas fa-language"></i> <?php echo e($translations['label_language']); ?>

                        </span>
                        <span class="info-value">
                            <span style="display: inline-flex; align-items: center; gap: 6px; background: #f1f5f9; padding: 4px 14px; border-radius: 100px; font-size: 13px;">
                                <?php switch($inquiry->language ?? $locale):
                                    case ('en'): ?> 🇬🇧 English <?php break; ?>
                                    <?php case ('fr'): ?> 🇫🇷 Français <?php break; ?>
                                    <?php case ('de'): ?> 🇩🇪 Deutsch <?php break; ?>
                                    <?php default: ?> 🇮🇹 Italiano
                                <?php endswitch; ?>
                            </span>
                        </span>
                    </div>
                    
                    <div class="info-item">
                        <span class="info-label">
                            <i class="fas fa-globe"></i> <?php echo e($translations['meta_ip']); ?>

                        </span>
                        <span class="info-value" style="font-family: monospace;">
                            <i class="fas fa-network-wired" style="color: #64748b; margin-right: 4px;"></i>
                            <?php echo e($inquiry->source_ip ?? 'N/D'); ?>

                        </span>
                    </div>
                </div>
            </div>
            
            <!-- Messaggio -->
            <div class="card">
                <div class="card-header">
                    <i class="fas fa-comment"></i>
                    <h2><?php echo e($translations['section_message']); ?></h2>
                </div>
                
                <div class="message-box">
                    <i class="fas fa-quote-left" style="color: #d4af37; opacity: 0.5; margin-right: 6px;"></i>
                    <?php echo e(nl2br(e($inquiry->message))); ?>

                </div>
            </div>
            
            <!-- CTA Admin -->
            <div class="cta-section">
                <div class="cta-info">
                    <i class="fas fa-bell-exclamation"></i>
                    <span>
                        <strong>Richiesta non assegnata</strong><br>
                        <span style="font-size: 12px;"><?php echo e($translations['footer_auto_message']); ?></span>
                    </span>
                </div>
            </div>
            
            <!-- Meta grid migliorata -->
            <div style="margin: 16px 0 8px;">
                <span style="display: flex; align-items: center; gap: 8px; margin-bottom: 16px;">
                    <span style="width: 4px; height: 4px; background: #d4af37; border-radius: 50%;"></span>
                    <span style="font-size: 12px; font-weight: 600; color: #64748b; text-transform: uppercase; letter-spacing: 1px;">
                        <?php echo e($translations['meta_request_id']); ?>

                    </span>
                </span>
            </div>
            
            <div class="meta-grid">
                <div class="meta-item">
                    <div class="meta-icon">
                        <i class="fas fa-fingerprint"></i>
                    </div>
                    <div class="meta-label"><?php echo e($translations['meta_request_id']); ?></div>
                    <div class="meta-value" style="font-size: 18px;">#<?php echo e($inquiry->id); ?></div>
                </div>
                
                <div class="meta-item">
                    <div class="meta-icon">
                        <i class="fas fa-flag"></i>
                    </div>
                    <div class="meta-label"><?php echo e($translations['meta_status']); ?></div>
                    <div>
                        <span class="status">
                            <i class="fas fa-circle" style="font-size: 8px; margin-right: 4px;"></i>
                            <?php echo e($translations['meta_status_new']); ?>

                        </span>
                    </div>
                </div>
                
                <div class="meta-item">
                    <div class="meta-icon">
                        <i class="fas fa-gauge-high"></i>
                    </div>
                    <div class="meta-label"><?php echo e($translations['meta_priority']); ?></div>
                    <div class="meta-value" style="color: #d4af37;">
                        <i class="fas fa-arrow-up" style="margin-right: 2px;"></i>
                        <?php echo e($translations['meta_priority_normal']); ?>

                    </div>
                </div>
                
                <div class="meta-item">
                    <div class="meta-icon">
                        <i class="fas fa-hourglass-half"></i>
                    </div>
                    <div class="meta-label">Tempo risposta</div>
                    <div class="meta-value">24-48h</div>
                </div>
            </div>
            
            <!-- Note aggiuntive -->
            <div style="display: flex; gap: 16px; margin-top: 24px; padding: 16px; background: #f1f5f9; border-radius: 10px;">
                <i class="fas fa-lightbulb" style="color: #d4af37; font-size: 18px;"></i>
                <span style="font-size: 12px; color: #475569;">
                    <strong>Nota per l'operatore:</strong> Verificare la disponibilità e rispondere tempestivamente al cliente. La richiesta è in attesa di presa in carico.
                </span>
            </div>
        </div>
        
        <!-- Footer professionale -->
        <div class="email-footer">
            <div class="footer-logo">METHE RESORT</div>
            
            <div class="footer-details">
                <span><i class="fas fa-map-pin"></i> <?php echo e($translations['footer_address']); ?></span>
                <span><i class="fas fa-phone"></i> <?php echo e($translations['footer_phone']); ?></span>
                <span><i class="fas fa-envelope"></i> <?php echo e($translations['footer_email']); ?></span>
            </div>
            
            <div style="font-size: 12px; color: #475569; margin: 8px 0;">
                <i class="fas fa-crown" style="color: #d4af37;"></i> ADMIN NOTIFICATION SYSTEM 
                <i class="fas fa-crown" style="color: #d4af37;"></i>
            </div>
            
            <div class="copyright">
                © <?php echo e(date('Y')); ?> Methe Resort. <?php echo e($translations['footer_copyright']); ?>

            </div>
            
            <div class="system-badge">
                <i class="fas fa-check-circle"></i>
                Sistema di Gestione Richieste v2.0
                <span style="width: 4px; height: 4px; background: #d4af37; border-radius: 50%; margin-left: 8px;"></span>
                <span style="font-weight: 600;">Notifica Automatica</span>
            </div>
        </div>
    </div>
</body>
</html><?php /**PATH C:\Methe\test.metheresort.it\resources\views/emails/contact-notification.blade.php ENDPATH**/ ?>