export default function CircleCoordinatePlane({ a, b, r, tx, ty, radarStatus }) {
  const bound = 10; const unit = 18; const center = bound * unit; const size = bound * 2 * unit;
  const x = (v) => center + v * unit; const y = (v) => center - v * unit;
  const targetColor = radarStatus === 'inside' ? '#34d399' : radarStatus === 'on' ? '#fbbf24' : '#f87171';
  return (
    <svg width="100%" height="100%" viewBox={`-12 -20 ${size + 28} ${size + 35}`} preserveAspectRatio="xMidYMid meet">
      {Array.from({ length: bound * 2 + 1 }).map((_, i) => <g key={i}><line x1="0" y1={i * unit} x2={size} y2={i * unit} stroke="#1e293b"/><line x1={i * unit} y1="0" x2={i * unit} y2={size} stroke="#1e293b"/></g>)}
      <line x1="0" y1={center} x2={size} y2={center} stroke="#64748b" strokeWidth="2" />
      <line x1={center} y1="0" x2={center} y2={size} stroke="#64748b" strokeWidth="2" />
      <text x={size + 6} y={center + 4} fill="#94a3b8" fontSize="12">x</text><text x={center + 5} y="10" fill="#94a3b8" fontSize="12">y</text>
      <circle cx={x(a)} cy={y(b)} r={r * unit} fill="#6366f1" fillOpacity=".13" stroke="#818cf8" strokeWidth="3" />
      <line x1={x(a)} y1={y(b)} x2={x(a + r)} y2={y(b)} stroke="#a5b4fc" strokeWidth="2" strokeDasharray="5 4" />
      <text x={x(a + r / 2)} y={y(b) - 8} fill="#a5b4fc" fontSize="11">r = {r}</text>
      <circle cx={x(a)} cy={y(b)} r="5" fill="#c084fc"/><text x={x(a)+8} y={y(b)-8} fill="#e879f9" fontSize="11" fontWeight="bold">P({a},{b})</text>
      <line x1={x(a)} y1={y(b)} x2={x(tx)} y2={y(ty)} stroke={targetColor} strokeWidth="2" strokeDasharray="4 4" />
      <circle cx={x(tx)} cy={y(ty)} r="7" fill={targetColor} stroke="#fff" strokeWidth="1"/><text x={x(tx)+10} y={y(ty)+5} fill={targetColor} fontSize="11" fontWeight="bold">T({tx},{ty})</text>
    </svg>
  );
}
