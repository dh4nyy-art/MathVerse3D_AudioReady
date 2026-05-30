import React from 'react';

export default function LaboratoryPreview({ lab, onClose }) {
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="max-w-md w-full bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl">
        <div className="h-40 flex items-center justify-center text-7xl" style={{backgroundColor: lab.color}}>{lab.icon}</div>
        <div className="p-8 text-center">
          <div className="inline-block px-4 py-1.5 bg-slate-800 text-amber-500 text-xs font-bold rounded-full mb-4 uppercase tracking-widest border border-amber-500/30">🚧 Segera Dibuka</div>
          <h2 className="text-2xl font-bold text-white mb-3">{lab.title}</h2>
          <p className="text-slate-400 mb-8 leading-relaxed">{lab.description}</p>
          <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl mb-8">
            <span className="text-sm font-medium text-slate-300 block">Laboratorium ini sedang dipersiapkan untuk eksperimen berikutnya. Tetap semangat!</span>
          </div>
          <button onClick={onClose} className="w-full py-4 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold rounded-xl transition-colors">Tutup & Eksplorasi Tempat Lain</button>
        </div>
      </div>
    </div>
  );
}
