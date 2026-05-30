import React, { useState } from 'react';

export default function StartScreen({ nickname, onStart }) {
  const [value, setValue] = useState(nickname || 'Penjelajah');
  
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
      <div className="max-w-2xl w-full bg-slate-900 border border-slate-700 rounded-3xl p-8 md:p-12 shadow-2xl">
        <div className="text-teal-400 font-bold tracking-widest text-sm uppercase mb-2">Dunia Laboratorium Interaktif</div>
        <h1 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">
          MathVerse 3D
        </h1>
        <p className="text-lg text-slate-300 mb-2 leading-relaxed">
          Belajar matematika dengan menjelajah dan bereksperimen.
        </p>
        <p className="text-slate-400 mb-8 leading-relaxed">
          Masuki laboratorium, ubah objek, dan lihat bagaimana matematika bekerja tanpa terpaku pada pilihan ganda.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <input 
            value={value} 
            maxLength={18} 
            onChange={(e) => setValue(e.target.value)} 
            placeholder="Siapa namamu?" 
            className="flex-1 bg-slate-800 border border-slate-600 text-white px-5 py-4 rounded-xl outline-none focus:border-teal-400 text-lg"
          />
          <button 
            onClick={() => onStart(value.trim() || 'Penjelajah')}
            className="bg-teal-500 hover:bg-teal-400 text-slate-900 font-bold px-8 py-4 rounded-xl text-lg transition-colors whitespace-nowrap"
          >
            Mulai Menjelajah
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-slate-400 text-center">
          <div className="bg-slate-800/50 p-4 rounded-xl">🎮 WASD/Panah untuk jalan</div>
          <div className="bg-slate-800/50 p-4 rounded-xl">🚪 Dekati Lab & tekan E</div>
          <div className="bg-slate-800/50 p-4 rounded-xl">🔬 Simulasi konsep interaktif</div>
        </div>
      </div>
    </div>
  );
}
