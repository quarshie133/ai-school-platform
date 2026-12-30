import qrcode from 'qrcode-generator'

/** A real, scannable QR code drawn as one SVG path. */
export function Qr({ code }) {
  const q = qrcode(0, 'M')
  q.addData(code, 'Alphanumeric'); q.make()
  const n = q.getModuleCount()
  let d = ''
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x + 4} ${y + 4}h1v1h-1z`
  return <svg className="qr" viewBox={`0 0 ${n + 8} ${n + 8}`} shapeRendering="crispEdges" role="img" aria-label={`QR code, ${code}`}><rect width="100%" height="100%" fill="#fff" /><path d={d} /></svg>
}
