<!DOCTYPE html>
<html lang="<?php echo e($locale ?? 'it'); ?>">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo e($translations['logo_subtitle']); ?> - Methe Resort</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        /* RESET PROFESSIONALE */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Montserrat', sans-serif;
            line-height: 1.6;
            color: #2d3748;
            background: linear-gradient(135deg, #f0f4f8 0%, #e9edf2 100%);
            padding: 30px 20px;
            margin: 0;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
        }
        
        .email-container {
            max-width: 680px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 24px;
            overflow: hidden;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08), 0 6px 12px rgba(0, 0, 0, 0.05);
            transition: transform 0.3s ease;
        }
        
        /* HEADER CON GRADIENTE ELEGANTE */
        .email-header {
            background: linear-gradient(165deg, #0f2e38 0%, #1e4a5a 45%, #2a6b7c 100%);
            color: white;
            padding: 50px 30px;
            text-align: center;
            border-bottom: 4px solid #c9a959;
            position: relative;
            overflow: hidden;
        }
        
        .email-header::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('data:image/svg+xml,<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M20 20 L30 20 L25 30 Z" fill="rgba(255,255,255,0.03)"/></svg>');
            opacity: 0.1;
        }
        
        .logo {
            font-family: 'Playfair Display', serif !important;
            font-size: 42px;
            font-weight: 800;
            margin-bottom: 12px;
            letter-spacing: 2px;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
            position: relative;
            z-index: 2;
        }
        
        .logo-subtitle {
            font-family: 'Playfair Display', serif !important;
            font-size: 18px;
            font-weight: 400;
            opacity: 0.95;
            font-style: italic;
            letter-spacing: 1px;
            position: relative;
            z-index: 2;
            color: rgba(255, 255, 255, 0.95);
            border-top: 1px solid rgba(201, 169, 89, 0.4);
            border-bottom: 1px solid rgba(201, 169, 89, 0.4);
            display: inline-block;
            padding: 8px 20px;
        }
        
        .header-icon {
            font-size: 64px;
            margin-bottom: 20px;
            color: rgba(255, 255, 255, 0.95);
            text-shadow: 0 4px 8px rgba(0,0,0,0.15);
            position: relative;
            z-index: 2;
        }
        
        /* CONTENUTO ELEGANTE */
        .email-content {
            padding: 50px 40px;
            background: #ffffff;
        }
        
        .greeting {
            font-family: 'Playfair Display', serif !important;
            font-size: 32px;
            color: #1e4a5a;
            margin-bottom: 20px;
            font-weight: 700;
            border-bottom: 2px solid #c9a959;
            padding-bottom: 15px;
            display: inline-block;
            letter-spacing: -0.5px;
        }
        
        .intro-text {
            font-size: 16px;
            color: #4a5568;
            margin-bottom: 35px;
            line-height: 1.8;
            font-weight: 400;
        }
        
        .highlight {
            color: #1e4a5a;
            font-weight: 700;
            border-bottom: 1px solid #c9a959;
            padding-bottom: 2px;
        }
        
        /* BOX CONFERMA - LUSSO */
        .confirmation-box {
            background: linear-gradient(145deg, #ffffff 0%, #fbfcfd 100%);
            border-radius: 16px;
            padding: 35px;
            margin: 30px 0;
            border: 1px solid #e2e8f0;
            box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05);
            position: relative;
        }
        
        .confirmation-box::after {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: linear-gradient(90deg, #c9a959, #e6d5a8, #c9a959);
            border-radius: 16px 16px 0 0;
        }
        
        .confirmation-title {
            font-family: 'Playfair Display', serif !important;
            color: #1e4a5a;
            font-size: 24px;
            margin-bottom: 25px;
            display: flex;
            align-items: center;
            font-weight: 700;
        }
        
        .confirmation-title i {
            margin-right: 15px;
            font-size: 26px;
            color: #c9a959;
        }
        
        .confirmation-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 25px;
            margin-top: 20px;
        }
        
        .confirmation-item {
            margin-bottom: 10px;
            padding: 10px;
            background: rgba(201, 169, 89, 0.03);
            border-radius: 12px;
            transition: all 0.3s ease;
        }
        
        .confirmation-item:hover {
            background: rgba(201, 169, 89, 0.08);
        }
        
        .confirmation-label {
            font-family: 'Montserrat', sans-serif;
            font-weight: 600;
            color: #718096;
            display: block;
            margin-bottom: 5px;
            font-size: 13px;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        
        .confirmation-value {
            color: #2d3748;
            font-size: 18px;
            font-weight: 500;
        }
        
        .value-highlight {
            color: #1e4a5a;
            font-weight: 700;
            font-family: 'Playfair Display', serif !important;
            font-size: 20px;
        }
        
        /* MESSAGGIO CLIENTE */
        .message-box {
            background: linear-gradient(145deg, #fff9f0, #fffdf9);
            border: 1px solid #fed7aa;
            border-radius: 16px;
            padding: 25px;
            margin: 20px 0;
            font-style: italic;
            line-height: 1.8;
            color: #4a5568;
            box-shadow: inset 0 2px 4px rgba(0,0,0,0.02);
            font-size: 15px;
        }
        
        /* PROCESSO BOX */
        .process-box {
            background: linear-gradient(145deg, #fff9f0, #fffbf7);
            border-radius: 16px;
            padding: 35px;
            margin: 30px 0;
            border-left: 5px solid #c9a959;
            box-shadow: 0 10px 25px -5px rgba(201, 169, 89, 0.1);
        }
        
        .process-title {
            font-family: 'Playfair Display', serif !important;
            color: #1e4a5a;
            font-size: 24px;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
            font-weight: 700;
        }
        
        .process-title i {
            margin-right: 15px;
            font-size: 26px;
            color: #c9a959;
        }
        
        .process-list {
            list-style-type: none;
            padding-left: 0;
        }
        
        .process-list li {
            margin-bottom: 18px;
            padding-left: 35px;
            position: relative;
            line-height: 1.7;
            color: #4a5568;
            font-weight: 400;
        }
        
        .process-list li:before {
            content: "✓";
            position: absolute;
            left: 0;
            top: -2px;
            color: #c9a959;
            font-weight: bold;
            font-size: 22px;
            background: rgba(201, 169, 89, 0.1);
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
        }
        
        /* CONTATTI BOX */
        .contact-box {
            background: linear-gradient(145deg, #f0f7fa, #f5fafc);
            border-radius: 16px;
            padding: 35px;
            margin: 30px 0;
            border: 1px solid #b8d8e3;
            box-shadow: 0 10px 25px -5px rgba(30, 74, 90, 0.08);
        }
        
        .contact-title {
            font-family: 'Playfair Display', serif !important;
            color: #1e4a5a;
            font-size: 24px;
            margin-bottom: 25px;
            display: flex;
            align-items: center;
            font-weight: 700;
        }
        
        .contact-title i {
            margin-right: 15px;
            font-size: 26px;
            color: #c9a959;
        }
        
        .contact-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 25px;
        }
        
        .contact-item {
            display: flex;
            align-items: flex-start;
            padding: 15px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.02);
            transition: all 0.3s ease;
        }
        
        .contact-item:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 16px rgba(0,0,0,0.05);
        }
        
        .contact-icon {
            color: #c9a959;
            font-size: 24px;
            margin-right: 15px;
            min-width: 32px;
            text-align: center;
        }
        
        .contact-details {
            flex: 1;
        }
        
        .contact-label {
            font-family: 'Montserrat', sans-serif;
            font-weight: 700;
            color: #1e4a5a;
            display: block;
            margin-bottom: 4px;
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        
        .contact-value {
            color: #4a5568;
            font-size: 15px;
            font-weight: 500;
        }
        
        /* BOX RASSICURAZIONE */
        .assurance-box {
            background: linear-gradient(145deg, #1e4a5a, #1a3f4c);
            border-radius: 16px;
            padding: 30px;
            margin-top: 35px;
            text-align: center;
            box-shadow: 0 15px 30px -8px rgba(30, 74, 90, 0.3);
        }
        
        .assurance-text {
            color: white;
            font-size: 16px;
            font-weight: 400;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0;
        }
        
        .assurance-text i {
            margin-right: 12px;
            color: #c9a959;
            font-size: 24px;
        }
        
        /* FOOTER ELEGANTE */
        .email-footer {
            background: #0a1c21;
            color: #a0b3b8;
            padding: 45px 35px;
            text-align: center;
            border-top: 4px solid #c9a959;
        }
        
        .footer-brand {
            font-family: 'Playfair Display', serif !important;
            font-size: 32px;
            font-weight: 800;
            color: #c9a959;
            margin-bottom: 15px;
            letter-spacing: 2px;
        }
        
        .footer-address {
            margin: 20px 0;
            color: #b8c5c9;
            font-size: 14px;
            line-height: 1.8;
            font-weight: 300;
            padding: 0 15px;
        }
        
        .footer-links {
            margin-top: 25px;
            padding-top: 25px;
            border-top: 1px solid rgba(201, 169, 89, 0.2);
        }
        
        .footer-links a {
            color: #c9a959;
            text-decoration: none;
            margin: 0 18px;
            transition: all 0.2s ease;
            font-size: 13px;
            font-weight: 500;
            text-transform: uppercase;
            letter-spacing: 1px;
            display: inline-block;
        }
        
        .footer-links a:hover {
            color: #ffffff;
            transform: translateY(-2px);
        }
        
        .copyright {
            margin-top: 25px;
            font-size: 12px;
            color: #7f9ba0;
            line-height: 1.7;
            font-weight: 300;
        }
        
        /* DIVISORI ELEMENTI */
        .divider {
            width: 60px;
            height: 2px;
            background: linear-gradient(90deg, #c9a959, transparent);
            margin: 25px 0;
        }
        
        /* BADGE DIPARTIMENTO */
        .department-badge {
            display: inline-block;
            background: linear-gradient(145deg, #c9a959, #b69644);
            color: white;
            padding: 8px 24px;
            border-radius: 50px;
            font-size: 14px;
            font-weight: 600;
            letter-spacing: 1px;
            text-transform: uppercase;
            box-shadow: 0 4px 12px rgba(201, 169, 89, 0.3);
            margin-bottom: 15px;
        }
        
        /* RESPONSIVE */
        @media (max-width: 600px) {
            body {
                padding: 15px;
            }
            
            .email-container {
                border-radius: 16px;
            }
            
            .email-header {
                padding: 40px 20px;
            }
            
            .logo {
                font-size: 32px;
            }
            
            .email-content {
                padding: 30px 20px;
            }
            
            .greeting {
                font-size: 26px;
            }
            
            .confirmation-grid,
            .contact-grid {
                grid-template-columns: 1fr;
                gap: 15px;
            }
            
            .confirmation-box,
            .process-box,
            .contact-box {
                padding: 25px;
            }
            
            .footer-links a {
                display: block;
                margin: 12px 0;
            }
            
            .contact-item {
                padding: 12px;
            }
        }
        
        /* ANIMAZIONI SOTTILI */
        .email-container {
            animation: fadeIn 0.6s ease-out;
        }
        
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        /* TIPOGRAFIA AGGIUNTIVA */
        .font-serif {
            font-family: 'Playfair Display', serif !important;
        }
        
        .font-sans {
            font-family: 'Montserrat', sans-serif;
        }
        
        .text-gold {
            color: #c9a959;
        }
        
        .text-teal {
            color: #1e4a5a;
        }
        
        .bg-gradient-gold {
            background: linear-gradient(145deg, #c9a959, #b69644);
        }
        
        /* BORDI DECORATIVI */
        .gold-border {
            border: 1px solid rgba(201, 169, 89, 0.3);
        }
    </style>
</head>
<body>
    <div class="email-container">
        <!-- Intestazione con effetto lusso -->
        <div class="email-header">
            <div class="header-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <div class="logo">METHE RESORT</div>
            <div class="logo-subtitle"><?php echo e($translations['logo_subtitle']); ?></div>
        </div>
        
        <!-- Contenuto principale elegante -->
        <div class="email-content">
            <div class="greeting">
                <?php echo e($translations['greeting']); ?> <?php echo e($fullName); ?>,
            </div>
            
            <div class="divider"></div>
            
            <p class="intro-text">
                <?php echo e($translations['intro_text']); ?> <span class="highlight">Methe Resort</span>. 
                <?php echo e($translations['intro_text_2']); ?>

            </p>
            
            <!-- Badge dipartimento (solo se presente) -->
            <?php if(isset($departmentName)): ?>
            <div style="text-align: center; margin-bottom: 25px;">
                <span class="department-badge">
                    <i class="fas fa-tag" style="margin-right: 8px;"></i>
                    <?php echo e($departmentName); ?>

                </span>
            </div>
            <?php endif; ?>
            
            <!-- Riepilogo richiesta con design lusso -->
            <div class="confirmation-box">
                <div class="confirmation-title">
                    <i class="fas fa-file-alt"></i> <?php echo e($translations['confirmation_title']); ?>

                </div>
                
                <div class="confirmation-grid">
                    <div class="confirmation-item">
                        <div class="confirmation-label"><?php echo e($translations['request_number']); ?></div>
                        <div class="confirmation-value value-highlight">#<?php echo e($inquiry->id); ?></div>
                    </div>
                    
                    <div class="confirmation-item">
                        <div class="confirmation-label"><?php echo e($translations['date_sent']); ?></div>
                        <div class="confirmation-value">
                            <?php if($locale == 'en'): ?>
                                <?php echo e($inquiry->created_at->format('m/d/Y H:i')); ?>

                            <?php elseif($locale == 'de'): ?>
                                <?php echo e($inquiry->created_at->format('d.m.Y H:i')); ?>

                            <?php else: ?>
                                <?php echo e($inquiry->created_at->format('d/m/Y H:i')); ?>

                            <?php endif; ?>
                        </div>
                    </div>
                    
                    <div class="confirmation-item">
                        <div class="confirmation-label"><?php echo e($translations['department']); ?></div>
                        <div class="confirmation-value value-highlight"><?php echo e($departmentName); ?></div>
                    </div>
                    
                    <div class="confirmation-item">
                        <div class="confirmation-label"><?php echo e($translations['subject']); ?></div>
                        <div class="confirmation-value"><?php echo e($inquiry->subject); ?></div>
                    </div>
                </div>
                
                <div style="margin-top: 25px;">
                    <div class="confirmation-label"><?php echo e($translations['your_message']); ?>:</div>
                    <div class="message-box">
                        <?php echo e(nl2br(e($inquiry->message))); ?>

                    </div>
                </div>
            </div>
            
            <!-- Processo successivo con design elegante -->
            <div class="process-box">
                <div class="process-title">
                    <i class="fas fa-clock"></i> <?php echo e($translations['process_title']); ?>

                </div>
                
                <p style="margin-bottom: 25px; color: #4a5568; font-size: 16px; line-height: 1.7;">
                    <?php echo e($translations['process_text']); ?> <strong style="color: #1e4a5a; font-family: 'Playfair Display', serif;"><?php echo e($translations['process_time']); ?> <?php echo e($translations['process_work']); ?></strong>.
                </p>
                
                <ul class="process-list">
                    <li><?php echo e($translations['process_list_1']); ?> <?php echo e($departmentName); ?></li>
                    <li><?php echo e($translations['process_list_2']); ?></li>
                    <li><?php echo e($translations['process_list_3']); ?></li>
                </ul>
            </div>
            
            <!-- Contatti con griglia elegante -->
            <div class="contact-box">
                <div class="contact-title">
                    <i class="fas fa-headset"></i> <?php echo e($translations['contact_title']); ?>

                </div>
                
                <div class="contact-grid">
                    <div class="contact-item">
                        <div class="contact-icon">
                            <i class="fas fa-phone-alt"></i>
                        </div>
                        <div class="contact-details">
                            <div class="contact-label"><?php echo e($translations['phone']); ?></div>
                            <div class="contact-value">+39 0831 123456</div>
                        </div>
                    </div>
                    
                    <div class="contact-item">
                        <div class="contact-icon">
                            <i class="fas fa-envelope"></i>
                        </div>
                        <div class="contact-details">
                            <div class="contact-label"><?php echo e($translations['email']); ?></div>
                            <div class="contact-value">info@metheresort.it</div>
                        </div>
                    </div>
                    
                    <div class="contact-item">
                        <div class="contact-icon">
                            <i class="fas fa-map-marker-alt"></i>
                        </div>
                        <div class="contact-details">
                            <div class="contact-label"><?php echo e($translations['address']); ?></div>
                            <div class="contact-value"><?php echo e($translations['footer_address']); ?></div>
                        </div>
                    </div>
                    
                    <div class="contact-item">
                        <div class="contact-icon">
                            <i class="fas fa-clock"></i>
                        </div>
                        <div class="contact-details">
                            <div class="contact-label"><?php echo e($translations['office_hours']); ?></div>
                            <div class="contact-value"><?php echo e($translations['office_hours_value']); ?></div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Rassicurazione con design premium -->
            <div class="assurance-box">
                <p class="assurance-text">
                    <i class="fas fa-shield-alt"></i> <?php echo e($translations['assurance_text']); ?>

                </p>
            </div>
        </div>
        
        <!-- Footer lusso -->
        <div class="email-footer">
            <div class="footer-brand">METHE RESORT</div>
            <div class="footer-address">
                <?php echo e($translations['footer_address']); ?><br>
                <?php echo e($translations['footer_vat']); ?>

            </div>
            
            <div style="margin: 20px 0;">
                <i class="fas fa-phone-alt" style="color: #c9a959; margin-right: 8px;"></i> +39 0831 123456
                <span style="margin: 0 15px; color: #c9a959;">|</span>
                <i class="fas fa-envelope" style="color: #c9a959; margin-right: 8px;"></i> info@metheresort.it
            </div>
            
            <div class="footer-links">
                <a href="<?php echo e(config('app.url')); ?>"><?php echo e($translations['footer_website']); ?></a>
                <a href="<?php echo e(config('app.url')); ?>/servizi"><?php echo e($translations['footer_services']); ?></a>
                <a href="<?php echo e(config('app.url')); ?>/privacy-policy"><?php echo e($translations['footer_privacy']); ?></a>
            </div>
            
            <div class="copyright">
                © <?php echo e(date('Y')); ?> Methe Resort. <?php echo e($translations['footer_copyright']); ?><br>
                <?php echo e($translations['footer_auto_message']); ?>

            </div>
            
            <div style="margin-top: 25px; font-size: 11px; color: #5f7e85;">
                <i class="fas fa-gem" style="color: #c9a959; margin-right: 6px;"></i> Luxury in the heart of Salento
            </div>
        </div>
    </div>
</body>
</html><?php /**PATH C:\Methe\test.metheresort.it\resources\views/emails/contact-confirmation.blade.php ENDPATH**/ ?>