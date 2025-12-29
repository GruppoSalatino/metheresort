// components/QRCodeComponent.jsx
import React, { useRef } from 'react';
import QRCode from 'qrcode';

const QRCodeComponent = ({ url, size = 180, logoUrl }) => {
  const canvasRef = useRef(null);
  const [qrLoaded, setQrLoaded] = React.useState(false);

  React.useEffect(() => {
    if (canvasRef.current) {
      QRCode.toCanvas(
        canvasRef.current,
        url,
        {
          width: size,
          margin: 2,
          color: {
            dark: '#2c1810',
            light: '#f5e9d9'
          }
        },
        (error) => {
          if (error) {
            console.error('Errore nella generazione del QR code:', error);
          } else {
            setQrLoaded(true);
            
            // Se c'è un logo, aggiungilo dopo che il QR code è stato disegnato
            if (logoUrl) {
              const canvas = canvasRef.current;
              const ctx = canvas.getContext('2d');
              
              const img = new Image();
              img.crossOrigin = 'anonymous';
              img.onload = () => {
                const logoSize = size * 0.2; // Logo è il 20% del QR code
                const logoX = (size - logoSize) / 2;
                const logoY = (size - logoSize) / 2;
                
                // Disegna un cerchio bianco sotto il logo
                ctx.beginPath();
                ctx.arc(size/2, size/2, logoSize/2 + 5, 0, 2 * Math.PI);
                ctx.fillStyle = '#f5e9d9';
                ctx.fill();
                
                // Disegna il logo
                ctx.drawImage(img, logoX, logoY, logoSize, logoSize);
              };
              img.src = logoUrl;
            }
          }
        }
      );
    }
  }, [url, size, logoUrl]);

  return (
    <div className="qr-code-canvas-wrapper">
      <canvas 
        ref={canvasRef} 
        width={size}
        height={size}
        className="qr-code-canvas"
        aria-label={`QR code per ${url}`}
      />
      {!qrLoaded && (
        <div className="qr-code-loading">
          <div className="spinner-border spinner-border-sm text-primary" role="status">
            <span className="visually-hidden">Generando QR code...</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default QRCodeComponent;