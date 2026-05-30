import React from 'react';

export default function Tutorial({ onClose }) {
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
      <div className="max-w-xl w-full bg-slate-900 border border-slate-700 rounded-3xl p-8 overflow-hidden shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-6">Cara Eksplorasi MathVerse</h2>
        <div className="space-y-4 text-slate-300 mb-8">
          <div className="flex items-center gap-4 bg-slate-800 p-4 rounded-xl">
            <span className="text-2xl">🚶</span>
            <p>Gunakan <strong>W A S D</strong> atau tombol panah untuk berjalan dalam kota.</p>
          </div>
          <div className="flex items-center gap-4 bg-slate-800 p-4 rounded-xl">
            <span className="text-2xl">🚪</span>
            <p>Dekati bangunan laboratorium bercahaya dan tekan <strong>E</strong> untuk masuk.</p>
          </div>
          <div className="flex items-center gap-4 bg-slate-800 p-4 rounded-xl">
            <span className="text-2xl">🔧</span>
            <p>Di dalam laboratorium, gerakkan slider komponen matematika untuk menemukan pola. Aktivitasmu akan tersimpan di Pusat Progres.</p>
          </div>
        </div>
        <button className="w-full bg-teal-500 hover:bg-teal-400 text-slate-900 font-bold px-6 py-4 rounded-xl transition-colors text-lg" onClick={onClose}>Saya Mengerti</button>
      </div>
    </div>
  );
}
