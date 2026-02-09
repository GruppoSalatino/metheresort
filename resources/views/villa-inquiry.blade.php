<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Nuova Richiesta - Villetta {{ $data['villa_name'] }}</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 700px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f9f9f9;
        }
        .email-container {
            background-color: #ffffff;
            border-radius: 10px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            padding: 30px;
            margin-top: 20px;
        }
        .header {
            text-align: center;
            border-bottom: 3px solid {{ $data['villa_color'] }};
            padding-bottom: 20px;
            margin-bottom: 30px;
        }
        .logo {
            max-width: 200px;
            margin-bottom: 20px;
        }
        h1 {
            color: #2c3e50;
            margin: 0;
            font-size: 24px;
        }
        .villa-badge {
            display: inline-block;
            background-color: {{ $data['villa_color'] }};
            color: white;
            padding: 5px 15px;
            border-radius: 20px;
            font-size: 14px;
            font-weight: bold;
            margin-top: 10px;
        }
        .info-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
        }
        .info-card {
            background-color: #f8f9fa;
            border-left: 4px solid {{ $data['villa_color'] }};
            padding: 15px;
            border-radius: 5px;
        }
        .info-label {
            font-weight: bold;
            color: #2c3e50;
            margin-bottom: 5px;
            font-size: 14px;
        }
        .info-value {
            color: #333;
            font-size: 16px;
        }
        .message-container {
            background-color: #f8f9fa;
            padding: 20px;
            border-radius: 5px;
            margin: 20px 0;
            border: 1px solid #e9ecef;
        }
        .footer {
            text-align: center;
            margin-top: 40px;
            padding-top: 20px;
            border-top: 1px solid #eee;
            color: #666;
            font-size: 14px;
        }
        .highlight {
            background-color: #fff8e1;
            padding: 15px;
            border-radius: 5px;
            border-left: 4px solid #ffc107;
            margin: 20px 0;
        }
        .action-button {
            display: inline-block;
            background-color: {{ $data['villa_color'] }};
            color: white;
            padding: 12px 30px;
            text-decoration: none;
            border-radius: 5px;
            font-weight: bold;
            margin: 20px 0;
        }
        .villa-color-bar {
            height: 8px;
            background: linear-gradient(90deg, {{ $data['villa_color'] }} 0%, {{ $data['villa_color'] }}80 100%);
            border-radius: 4px;
            margin: 10px 0 20px 0;
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="header">
            <!-- Inserisci il logo del resort qui -->
            <!-- <img src="{{ asset('images/logo.png') }}" alt="Methe Resort Logo" class="logo"> -->
            <h1>NUOVA RICHIESTA INFORMAZIONI</h1>
            <div class="villa-badge">VILLETTA {{ strtoupper($data['villa_name']) }}</div>
            <div class="villa-color-bar"></div>
        </div>

        <div class="highlight">
            <strong>🕐 Richiesta ricevuta:</strong> {{ $data['data_invio'] }}
            <br>
            <strong>📍 Villetta:</strong> {{ $data['villa_name'] }}
        </div>

        <div class="info-grid">
            <!-- ... resto del template rimane uguale ... -->
            <div class="info-card">
                <div class="info-label">CLIENTE</div>
                <div class="info-value">{{ $data['nome_completo'] }}</div>
            </div>
            
            <div class="info-card">
                <div class="info-label">EMAIL</div>
                <div class="info-value">
                    <a href="mailto:{{ $data['email'] }}">{{ $data['email'] }}</a>
                </div>
            </div>
            
            <div class="info-card">
                <div class="info-label">TELEFONO</div>
                <div class="info-value">{{ $data['telefono'] }}</div>
            </div>
            
            <div class="info-card">
                <div class="info-label">PERIODO RICHIESTO</div>
                <div class="info-value">{{ $data['periodo'] }}</div>
            </div>
            
            <div class="info-card">
                <div class="info-label">NUMERO OSPITI</div>
                <div class="info-value">{{ $data['numero_ospiti'] }}</div>
            </div>
            
            <div class="info-card">
                <div class="info-label">LINGUA</div>
                <div class="info-value">{{ $data['lingua'] }}</div>
            </div>

            <div class="info-card">
                <div class="info-label">NEWSLETTER</div>
                <div class="info-value">{{ $data['newsletter'] }}</div>
            </div>
        </div>

        <div class="message-container">
            <div class="info-label">MESSAGGIO DEL CLIENTE:</div>
            <div class="info-value">{!! $data['messaggio'] !!}</div>
        </div>

        <div style="text-align: center; margin: 30px 0;">
            <a href="mailto:{{ $data['email'] }}?subject=Re: {{ $data['subject'] }}" 
               class="action-button">
               ✉️ {{ $data['labels']['reply_instructions'] }}
            </a>
        </div>

        <div class="footer">
            <p><strong>Methe Resort</strong><br>
            Questo messaggio è stato generato automaticamente dal sistema di richiesta informazioni.<br>
            Si prega di rispondere entro 24 ore lavorative.</p>
            <p style="font-size: 12px; color: #999;">
                ID Richiesta: {{ substr(md5($data['email'] . $data['data_invio'] . $data['villa_slug']), 0, 10) }}
                | Villetta: {{ $data['villa_slug'] }}
            </p>
        </div>
    </div>
</body>
</html>