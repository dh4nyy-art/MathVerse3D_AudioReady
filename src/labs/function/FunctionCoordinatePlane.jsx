import React from 'react';

export default function FunctionCoordinatePlane({ a, h, k, showBaseGraph, showVertex, showAxis, challengeActive }) {
  const bound = 8;
  const unit = 20;
  const center = bound * unit;
  const size = bound * 2 * unit;
  
  const getX = (val) => center + (val * unit);
  const getY = (val) => center - (val * unit);

  const generatePath = (aVal, hVal, kVal) => {
    let path = '';
    let started = false;
    for (let i = -bound; i <= bound; i += 0.2) {
      const x = i;
      const y = aVal * Math.pow((x - hVal), 2) + kVal;
      
      const px = getX(x);
      const py = getY(y);
      if (!started) {
        path += `M ${px} ${py} `;
        started = true;
      } else {
        path += `L ${px} ${py} `;
      }
    }
    return path;
  };

  const currentPath = generatePath(a, h, k);
  const targetPath = generatePath(-0.5, 2, 3);
  const basePath = generatePath(1, 0, 0);

  return (
    <svg width="100%" height="100%" viewBox={`-15 -15 ${size+30} ${size+30}`} preserveAspectRatio="xMidYMid meet" aria-label="Bidang koordinat fungsi">
      <defs>
        <clipPath id="graphClip">
          <rect x={0} y={0} width={size} height={size} rx="10" />
        </clipPath>
      </defs>

      <rect x={0} y={0} width={size} height={size} rx="10" fill="#071725" />
      
      {Array.from({length: bound * 2 + 1}).map((_, i) => {
         const pos = i * unit;
         return (
           <g key={i}>
             <line x1={0} y1={pos} x2={size} y2={pos} stroke="#163043" strokeWidth="1" />
             <line x1={pos} y1={0} x2={pos} y2={size} stroke="#163043" strokeWidth="1" />
           </g>
         )
      })}

      <line x1={0} y1={center} x2={size} y2={center} stroke="#64748b" strokeWidth="2" />
      <line x1={center} y1={0} x2={center} y2={size} stroke="#64748b" strokeWidth="2" />
      <text x={size + 8} y={center + 5} fill="#94a3b8" fontSize="12">x</text>
      <text x={center - 4} y={-8} fill="#94a3b8" fontSize="12">y</text>

      <g clipPath="url(#graphClip)">
        {showAxis && (
          <line x1={getX(h)} y1={0} x2={getX(h)} y2={size} stroke="#e2e8f0" strokeDasharray="4 4" opacity={0.6} />
        )}
        
        {showBaseGraph && (
          <path d={basePath} stroke="#64748b" strokeWidth="2.5" fill="none" strokeDasharray="6 4" opacity={0.5} />
        )}

        {challengeActive && (
          <path d={targetPath} stroke="#818cf8" strokeWidth="3" fill="none" strokeDasharray="5 5" opacity={0.8} />
        )}

        <path d={currentPath} stroke="#e879f9" strokeWidth="4" fill="none" />
      </g>

      {showVertex && (
        <circle cx={getX(h)} cy={getY(k)} r="6" fill="#f472b6" stroke="#831843" strokeWidth="2" />
      )}
      
      {showVertex && (
        <text x={getX(h)+12} y={getY(k)-12} fill="#f472b6" fontSize="13" fontWeight="bold">P({h}, {k})</text>
      )}
    </svg>
  );
}
