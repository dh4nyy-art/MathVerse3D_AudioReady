import React from 'react';
import { LABS } from '../data/labs';

export default function ProgressDashboard({ progress, onClose, onReset, onExport }) {
  return (
    <div className="absolute inset-0 z-50 bg-slate-950/90 backdrop-blur overflow-y-auto p-4 sm:p-12 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Pusat Data Progres</h1>
            <p className="text-slate-400 mt-1">Siswa MathVerse: <span className="text-teal-400 font-medium">{progress.nickname}</span></p>
          </div>
          <button onClick={onClose} className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-xl border border-slate-600">Terbang Kembali</button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 bg-slate-900 border border-slate-700 rounded-2xl flex flex-col items-center justify-center">
            <span className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-2">Total XP</span>
            <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-teal-400 to-blue-500">{progress.xp}</span>
          </div>
          <div className="p-6 bg-slate-900 border border-slate-700 rounded-2xl flex flex-col items-center justify-center text-center">
            <span className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-2">Lencana</span>
            {progress.badges.length > 0 ? (
              <div className="flex flex-wrap gap-2 justify-center mt-2">
                {progress.badges.map(b => <span key={b} className="px-3 py-1.5 bg-indigo-500/20 text-indigo-300 text-sm font-bold border border-indigo-500/30 rounded-lg">{b}</span>)}
              </div>
            ) : <span className="text-slate-500 italic mt-2">Belum terbuka</span>}
          </div>
          <div className="p-6 bg-slate-900 border border-slate-700 rounded-2xl flex flex-col items-center justify-center">
            <span className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-2">Lab Dikunjungi</span>
            <span className="text-5xl font-black text-slate-200">{progress.laboratoriesVisited.length} <span className="text-2xl text-slate-500">/ {LABS.length}</span></span>
          </div>
        </div>
        
        <div className="space-y-4 pt-6 text-slate-100">
           <h2 className="text-xl font-bold border-b border-slate-700 pb-3">Status Pencapaian Tiap Laboratorium</h2>
           {LABS.map(lab => {
             const status = progress.labProgress[lab.id] || 'Belum Dikunjungi';
             const discoveries = progress.discoveriesUnlocked[lab.id] || [];
             
             return (
               <div key={lab.id} className="bg-slate-900 border border-slate-700 rounded-2xl p-6 flex flex-col md:flex-row gap-6">
                 <div className="flex-1">
                   <div className="flex items-center gap-3 mb-3">
                     <span className="text-4xl">{lab.icon}</span>
                     <div>
                       <h3 className="text-lg font-bold">{lab.title}</h3>
                     </div>
                   </div>
                   <span className={`inline-block px-3 py-1 text-xs font-bold rounded-full border ${
                     status === 'Eksplorasi Selesai' ? 'bg-emerald-900/40 text-emerald-400 border-emerald-500/50' :
                     status === 'Sedang Dieksplorasi' ? 'bg-teal-900/40 text-teal-400 border-teal-500/50' :
                     'bg-slate-800 text-slate-500 border-slate-600'
                   }`}>
                     {status}
                   </span>
                 </div>
                 
                 <div className="flex-[2] bg-slate-950 rounded-xl p-5 border border-slate-800">
                   <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Penemuan Konsep:</h4>
                   {discoveries.length > 0 ? (
                     <ul className="space-y-3">
                       {discoveries.map((d, i) => (
                         <li key={i} className="text-sm text-slate-300 flex items-start gap-3 bg-slate-900 p-3 rounded-lg border border-slate-800">
                           <span className="text-teal-500 mt-0.5">✔</span> {d}
                         </li>
                       ))}
                     </ul>
                   ) : (
                     <p className="text-slate-600 text-sm italic">Siswa belum menemukan konsep di lab ini.</p>
                   )}
                 </div>
               </div>
             )
           })}
        </div>
        
        <div className="pt-8 text-center pb-12 flex flex-col sm:flex-row items-center justify-center gap-6">
          <button onClick={onExport} className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg transition-colors">Ekspor Data Eksplorasi (.json)</button>
          <button onClick={onReset} className="text-slate-500 hover:text-red-400 text-sm transition-colors decoration-dashed underline">Format Data Pemain</button>
        </div>
      </div>
    </div>
  );
}
