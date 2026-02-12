<!DOCTYPE html>
<html lang="<?php echo e($locale ?? 'it'); ?>">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo e($translations['logo_subtitle']); ?> - Villetta <?php echo e($villaName); ?> | Methe Resort</title>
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
            padding: 40px 20px;
            text-align: center;
            border-bottom: 4px solid #8eb6b6;
        }
        
        .logo {
            font-size: 32px;
            font-weight: 700;
            margin-bottom: 10px;
            letter-spacing: 1px;
        }
        
        .logo-subtitle {
            font-size: 16px;
            opacity: 0.9;
            font-weight: 300;
            margin-bottom: 15px;
        }
        
        .header-icon {
            font-size: 48px;
            margin-bottom: 15px;
            color: rgba(255, 255, 255, 0.9);
        }
        
        .email-content {
            padding: 40px 30px;
        }
        
        .greeting {
            font-size: 24px;
            color: #1a5f7a;
            margin-bottom: 25px;
            font-weight: 600;
        }
        
        .intro-text {
            font-size: 16px;
            color: #555;
            margin-bottom: 30px;
            line-height: 1.7;
        }
        
        .highlight {
            color: #2a8ca6;
            font-weight: 600;
        }
        
        .confirmation-box {
            background-color: #f0f9ff;
            border-radius: 10px;
            padding: 25px;
            margin: 30px 0;
            border-left: 5px solid #2a8ca6;
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
        }
        
        .confirmation-title {
            color: #1a5f7a;
            font-size: 20px;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
            font-weight: 600;
        }
        
        .confirmation-title i {
            margin-right: 12px;
            font-size: 22px;
        }
        
        .confirmation-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
            gap: 20px;
            margin-top: 15px;
        }
        
        .confirmation-item {
            margin-bottom: 12px;
        }
        
        .confirmation-label {
            font-weight: 600;
            color: #4a5568;
            display: block;
            margin-bottom: 5px;
            font-size: 14px;
        }
        
        .confirmation-value {
            color: #2d3748;
            font-size: 16px;
        }
        
        .value-highlight {
            color: #2a8ca6;
            font-weight: 600;
        }
        
        .process-box {
            background-color: #fff9f0;
            border-radius: 10px;
            padding: 25px;
            margin: 25px 0;
            border-left: 5px solid #ed8936;
        }
        
        .process-title {
            color: #c05621;
            font-size: 20px;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
            font-weight: 600;
        }
        
        .process-title i {
            margin-right: 12px;
            font-size: 22px;
        }
        
        .process-list {
            list-style-type: none;
            padding-left: 10px;
        }
        
        .process-list li {
            margin-bottom: 15px;
            padding-left: 30px;
            position: relative;
            line-height: 1.6;
        }
        
        .process-list li:before {
            content: "✓";
            position: absolute;
            left: 0;
            top: 0;
            color: #38a169;
            font-weight: bold;
            font-size: 18px;
        }
        
        .contact-box {
            background-color: #f8fafc;
            border-radius: 10px;
            padding: 25px;
            margin: 25px 0;
            border-left: 5px solid #38a169;
        }
        
        .contact-title {
            color: #276749;
            font-size: 20px;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
            font-weight: 600;
        }
        
        .contact-title i {
            margin-right: 12px;
            font-size: 22px;
        }
        
        .contact-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
            gap: 20px;
            margin-top: 15px;
        }
        
        .contact-item {
            margin-bottom: 15px;
            display: flex;
            align-items: flex-start;
        }
        
        .contact-icon {
            color: #2a8ca6;
            font-size: 20px;
            margin-right: 12px;
            min-width: 24px;
        }
        
        .contact-details {
            flex: 1;
        }
        
        .contact-label {
            font-weight: 600;
            color: #4a5568;
            display: block;
            margin-bottom: 3px;
            font-size: 14px;
        }
        
        .contact-value {
            color: #2d3748;
            font-size: 16px;
        }
        
        .cta-section {
            text-align: center;
            margin: 35px 0;
            padding: 30px;
            background: linear-gradient(135deg, #f8fafc 0%, #edf2f7 100%);
            border-radius: 10px;
        }
        
        .cta-title {
            font-size: 20px;
            color: #1a5f7a;
            margin-bottom: 15px;
            font-weight: 600;
        }
        
        .cta-text {
            font-size: 16px;
            color: #4a5568;
            margin-bottom: 25px;
            max-width: 500px;
            margin-left: auto;
            margin-right: auto;
            line-height: 1.6;
        }
        
        .btn-villa {
            display: inline-block;
            background: linear-gradient(to right, #2a8ca6, #1a5f7a);
            color: #ffffff !important;
            padding: 16px 35px;
            text-decoration: none;
            border-radius: 6px;
            font-weight: 600;
            font-size: 16px;
            transition: all 0.3s ease;
            box-shadow: 0 4px 12px rgba(42, 140, 166, 0.2);
        }
        
        .btn-villa:hover {
            color: #ffffff !important;
            transform: translateY(-2px);
            box-shadow: 0 6px 16px rgba(42, 140, 166, 0.3);
            background: linear-gradient(to right, #1a5f7a, #2a8ca6);
        }
        
        .btn-villa i {
            margin-right: 10px;
        }
        
        .assurance-box {
            background-color: #e6fffa;
            border-radius: 8px;
            padding: 20px;
            margin-top: 30px;
            text-align: center;
            border: 1px solid #81e6d9;
        }
        
        .assurance-text {
            color: #234e52;
            font-size: 15px;
            font-style: italic;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .assurance-text i {
            margin-right: 10px;
            color: #38b2ac;
        }
        
        .email-footer {
            background-color: #1a202c;
            color: #a0aec0;
            padding: 35px 25px;
            text-align: center;
            font-size: 14px;
            line-height: 1.6;
        }
        
        .footer-brand {
            font-size: 22px;
            font-weight: 700;
            color: #8eb6b6;
            margin-bottom: 10px;
        }
        
        .footer-address {
            margin: 15px 0;
            color: #cbd5e0;
        }
        
        .footer-links {
            margin-top: 20px;
            padding-top: 20px;
            border-top: 1px solid #2d3748;
        }
        
        .footer-links a {
            color: #8eb6b6;
            text-decoration: none;
            margin: 0 15px;
            transition: color 0.2s;
            font-size: 13px;
        }
        
        .footer-links a:hover {
            color: #ffffff;
            text-decoration: underline;
        }
        
        .copyright {
            margin-top: 20px;
            font-size: 12px;
            color: #718096;
        }
        
        @media (max-width: 600px) {
            .email-container {
                border-radius: 0;
            }
            
            .email-content {
                padding: 25px 20px;
            }
            
            .confirmation-grid,
            .contact-grid {
                grid-template-columns: 1fr;
                gap: 15px;
            }
            
            .btn-villa {
                display: block;
                margin: 0 auto;
                padding: 14px 25px;
            }
            
            .footer-links a {
                display: block;
                margin: 10px 0;
            }
        }
    </style>
</head>
<body>
    <div class="email-container">
        <!-- Intestazione -->
        <div class="email-header">
            <div class="header-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <div class="logo">METHE RESORT</div>
            <div class="logo-subtitle"><?php echo e($translations['logo_subtitle']); ?></div>
        </div>
        
        <!-- Contenuto principale -->
        <div class="email-content">
            <div class="greeting">
                <?php echo e($translations['greeting']); ?> <?php echo e($fullName ?? $inquiry->name . ' ' . $inquiry->surname); ?>,
            </div>
            
            <p class="intro-text">
                <?php echo e($translations['intro_text']); ?> <span class="highlight">Methe Resort</span>. 
                <?php echo e($translations['intro_text_2']); ?> <span class="highlight"><?php echo e($translations['villa'] ?? 'Villetta'); ?> <?php echo e($villaName); ?></span>, 
                <?php echo e($translations['and']); ?> <?php echo e($translations['we_are_happy']); ?>

            </p>
            
            <!-- Riepilogo richiesta -->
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
                        <div class="confirmation-value"><?php echo e($inquiry->created_at ? $inquiry->created_at->format('d/m/Y H:i') : now()->format('d/m/Y H:i')); ?></div>
                    </div>
                    
                    <?php if($inquiry->checkin_date && $inquiry->checkout_date): ?>
                    <div class="confirmation-item">
                        <div class="confirmation-label"><?php echo e($translations['requested_period']); ?></div>
                        <div class="confirmation-value value-highlight">
                            <?php echo e($inquiry->checkin_date->format('d/m/Y')); ?> - <?php echo e($inquiry->checkout_date->format('d/m/Y')); ?>

                        </div>
                    </div>
                    
                    <div class="confirmation-item">
                        <div class="confirmation-label"><?php echo e($translations['stay_duration']); ?></div>
                        <div class="confirmation-value"><?php echo e($inquiry->checkin_date->diffInDays($inquiry->checkout_date)); ?> <?php echo e($translations['days']); ?></div>
                    </div>
                    <?php else: ?>
                    <div class="confirmation-item">
                        <div class="confirmation-label"><?php echo e($translations['requested_period']); ?></div>
                        <div class="confirmation-value"><?php echo e($translations['period_not_specified']); ?></div>
                    </div>
                    <?php endif; ?>
                </div>
            </div>
            
            <!-- Processo successivo -->
            <div class="process-box">
                <div class="process-title">
                    <i class="fas fa-clock"></i> <?php echo e($translations['process_title']); ?>

                </div>
                
                <p style="margin-bottom: 20px; color: #4a5568;">
                    <?php echo e($translations['process_text']); ?> <strong><?php echo e($translations['process_time']); ?></strong> <?php echo e($translations['process_work']); ?>

                </p>
                
                <ul class="process-list">
                    <li><?php echo e($translations['process_list_1']); ?> <?php echo e($villaName); ?></li>
                    <li><?php echo e($translations['process_list_2']); ?></li>
                    <li><?php echo e($translations['process_list_3']); ?></li>
                    <li><?php echo e($translations['process_list_4']); ?></li>
                </ul>
            </div>
            
            <!-- Contatti -->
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
            
            <!-- Call to Action -->
            <div class="cta-section">
                <div class="cta-title"><?php echo e($translations['cta_title']); ?> <?php echo e($villaName); ?></div>
                <p class="cta-text">
                    <?php echo e($translations['cta_text']); ?>

                </p>
                <a href="<?php echo e(config('app.url')); ?>/villette/<?php echo e($inquiry->villa_slug); ?>" class="btn-villa">
                    <i class="fas fa-home"></i> <?php echo e($translations['cta_button']); ?> <?php echo e($villaName); ?>

                </a>
            </div>
            
            <!-- Rassicurazione -->
            <div class="assurance-box">
                <p class="assurance-text">
                    <i class="fas fa-shield-alt"></i> <?php echo e($translations['assurance_text']); ?>

                </p>
            </div>
        </div>
        
        <!-- Footer -->
        <div class="email-footer">
            <div class="footer-brand">METHE RESORT</div>
            <div class="footer-address">
                <?php echo e($translations['footer_address']); ?><br>
                <?php echo e($translations['footer_vat']); ?>

            </div>
            
            <div class="footer-links">
                <a href="<?php echo e(config('app.url')); ?>"><?php echo e($translations['footer_website']); ?></a>
                <a href="<?php echo e(config('app.url')); ?>/servizi"><?php echo e($translations['footer_services']); ?></a>
                <a href="<?php echo e(config('app.url')); ?>/privacy-policy"><?php echo e($translations['footer_privacy']); ?></a>
                <a href="<?php echo e(config('app.url')); ?>/terms-of-service"><?php echo e($translations['footer_terms']); ?></a>
            </div>
            
            <div class="copyright">
                © <?php echo e(date('Y')); ?> Methe Resort. <?php echo e($translations['footer_copyright']); ?><br>
                <?php echo e($translations['footer_auto_message']); ?>

            </div>
        </div>
    </div>
</body>
</html><?php /**PATH C:\Methe\test.metheresort.it\resources\views/emails/villa-inquiry-confirmation.blade.php ENDPATH**/ ?>