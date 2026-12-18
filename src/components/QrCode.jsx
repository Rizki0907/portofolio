import QRCode from "qrcode";

const QrCode = ({ value, size = 84, label }) => {
  const qr = QRCode.create(value, { errorCorrectionLevel: "M" });
  const count = qr.modules.size;
  const data = qr.modules.data;
  const paths = [];

  for (let r = 0; r < count; r += 1) {
    for (let c = 0; c < count; c += 1) {
      if (data[r * count + c]) {
        paths.push(`M${c} ${r}h1v1H${c}z`);
      }
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${count} ${count}`}
      role="img"
      aria-label={label || `QR code for ${value}`}
      shapeRendering="crispEdges"
    >
      <path d={paths.join("")} fill="currentColor" />
    </svg>
  );
};

export default QrCode;
