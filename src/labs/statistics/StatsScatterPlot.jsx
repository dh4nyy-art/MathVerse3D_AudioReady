export default function StatsScatterPlot({ data, showTrendline = false }) {
  const width = 420; const height = 230; const left = 42; const bottom = 200; const xScale = (x) => left + (x / 7) * 345; const yScale = (y) => bottom - ((y - 40) / 60) * 160;
  const n = data.length; const sx = data.reduce((s, d) => s + d.x, 0); const sy = data.reduce((s, d) => s + d.y, 0); const sxx = data.reduce((s, d) => s + d.x * d.x, 0); const sxy = data.reduce((s, d) => s + d.x * d.y, 0);
  const m = (n * sxy - sx * sy) / ((n * sxx - sx * sx) || 1); const c = (sy - m * sx) / n;
  return <svg viewBox={`0 0 ${width} ${height}`} className="h-full w-full">
    {[0,1,2,3,4].map((i) => <line key={i} x1={left} y1={bottom-i*40} x2={390} y2={bottom-i*40} stroke="#1e293b"/>)}
    <line x1={left} y1={18} x2={left} y2={bottom} stroke="#64748b" strokeWidth="2"/><line x1={left} y1={bottom} x2={390} y2={bottom} stroke="#64748b" strokeWidth="2"/>
    {showTrendline && <line x1={xScale(0.5)} y1={yScale(m*.5+c)} x2={xScale(6.5)} y2={yScale(m*6.5+c)} stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="8 5"/>}
    {data.map((d, i) => <g key={`${d.x}-${d.y}-${i}`}><circle cx={xScale(d.x)} cy={yScale(d.y)} r="5" fill={i === data.length-1 && data.length > 8 ? '#fb7185' : '#f59e0b'} stroke="#fde68a"/><title>{`(${d.x}, ${d.y})`}</title></g>)}
    <text x="214" y="225" fill="#94a3b8" fontSize="11" textAnchor="middle">Waktu belajar (jam)</text><text transform="translate(14 112) rotate(-90)" fill="#94a3b8" fontSize="11" textAnchor="middle">Skor latihan</text>
  </svg>;
}
