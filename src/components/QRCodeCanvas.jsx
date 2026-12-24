import { useEffect, useRef } from 'react';
import QRCode from 'qrcode';

export default function QRCodeCanvas({
  value,
  size = 180,
  className = '',
  fg = '#0b0614',
  bg = '#f6f2ff',
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !value) return;

    QRCode.toCanvas(
      canvas,
      value,
      {
        width: size,
        margin: 2,
        errorCorrectionLevel: 'H',
        color: {
          dark: fg,
          light: bg,
        },
      },
      () => {}
    );
  }, [value, size, fg, bg]);

  return (
    <canvas
      ref={canvasRef}
      width={size}
      height={size}
      className={`block rounded-xl ${className}`}
      aria-label={`QR code linking to ${value}`}
    />
  );
}
