import React from 'react';

export default function StatsDotPlot({ data }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min;
  
  const counts = {};
  data.forEach(d => {
    counts[d] = (counts[d] || 0) + 1;
  });
  
  return (
    <div className="w-full h-full p-4 flex flex-col justify-end relative mt-8">
      <div className="absolute inset-0 flex items-end pb-8">
        {Object.entries(counts).map(([val, count]) => {
          const x = ((Number(val) - min) / (range || 1)) * 100;
          return (
            <div key={val} className="absolute bottom-6 flex flex-col items-center" style={{ left: `${x}%`, transform: 'translateX(-50%)' }}>
               {Array.from({length: count}).map((_, i) => (
                 <div key={i} className="w-4 h-4 bg-amber-500 rounded-full mb-1 border border-amber-300 shadow shadow-amber-500/50" />
               ))}
               <span className="text-amber-200 mt-2 text-xs font-bold">{val}</span>
            </div>
          )
        })}
      </div>
      <div className="w-full h-px bg-slate-600 mt-auto" />
      <div className="text-center text-slate-400 mt-2 text-xs font-bold uppercase tracking-widest">Garis Bilangan (Waktu Tempuh)</div>
    </div>
  );
}
