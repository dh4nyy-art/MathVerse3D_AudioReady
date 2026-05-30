import React, { useEffect, useRef, useState, useMemo } from 'react';
import FunctionCoordinatePlane from './FunctionCoordinatePlane';
import ActivityItem from '../shared/ActivityItem';

const DEFAULT_STATE = {
  parameters: { a: 1, h: 0, k: 0 },
  view: { showBaseGraph: true, showVertex: true, showAxis: true },
  prediction: '',
  observationConfirmed: false,
  changedControls: { a: false, h: false, k: false },
  completedActivities: [],
  challengeDone: false,
  reflectionSelected: '',
  reflectionDone: false,
};

const DISCOVERIES = {
  vertex: 'Titik puncak P(h,k) menunjukkan pergeseran grafik secara horizontal dan vertikal.',
  flip: 'Tanda koefisien a menentukan arah buka parabola.',
  width: 'Besar |a| memengaruhi lebar parabola: semakin besar |a|, kurva tampak semakin sempit.',
};

export default function FunctionGallery({ onComplete, onClose, awardXP, progress, updateLabProgress, updateLabState, unlockDiscovery, recordEvent }) {
  const persisted = progress.labState?.function || DEFAULT_STATE;
  
  const [parameters, setParameters] = useState(() => ({ ...DEFAULT_STATE.parameters, ...(persisted.parameters || {}) }));
  const [view, setView] = useState(() => ({ ...DEFAULT_STATE.view, ...(persisted.view || {}) }));
  const [prediction, setPrediction] = useState(persisted.prediction || '');
  const [observationConfirmed, setObservationConfirmed] = useState(Boolean(persisted.observationConfirmed));
  const [changedControls, setChangedControls] = useState(() => ({ ...DEFAULT_STATE.changedControls, ...(persisted.changedControls || {}) }));
  const [completedActivities, setCompletedActivities] = useState(() => persisted.completedActivities || []);
  const [challengeDone, setChallengeDone] = useState(Boolean(persisted.challengeDone));
  const [reflectionSelected, setReflectionSelected] = useState(persisted.reflectionSelected || '');
  const [reflectionDone, setReflectionDone] = useState(Boolean(persisted.reflectionDone));

  const { a, h, k } = parameters;
  const challengeActive = completedActivities.length === 3;

  const openedLoggedRef = useRef(false);

  useEffect(() => {
    if (openedLoggedRef.current) return;
    openedLoggedRef.current = true;
    awardXP('function-enter', 20);
    if (progress.labProgress['function'] !== 'Eksplorasi Selesai') {
      updateLabProgress('function', 'Sedang Dieksplorasi');
    }
    recordEvent?.('function', 'laboratory_opened');
  }, []);

  useEffect(() => {
    updateLabState?.('function', {
      parameters,
      view,
      prediction,
      observationConfirmed,
      changedControls,
      completedActivities,
      challengeActive,
      challengeDone,
      reflectionSelected,
      reflectionDone,
    });
  }, [parameters, view, prediction, observationConfirmed, changedControls, completedActivities, challengeActive, challengeDone, reflectionSelected, reflectionDone]);

  const unlockActivity = (id, description, xp) => {
    if (completedActivities.includes(id)) return;
    setCompletedActivities(current => [...current, id]);
    unlockDiscovery('function', description);
    awardXP(`function-${id}`, xp);
    recordEvent?.('function', 'discovery_unlocked', { id, description });
  };

  useEffect(() => {
    if (prediction && changedControls.h && changedControls.k && observationConfirmed) {
      unlockActivity('vertex', DISCOVERIES.vertex, 20);
    }
    if (a < 0) {
      unlockActivity('flip', DISCOVERIES.flip, 25);
    }
    if (Math.abs(a) !== 1) {
      unlockActivity('width', DISCOVERIES.width, 25);
    }
    
    if (challengeActive && !challengeDone && a === -0.5 && h === 2 && k === 3) {
      setChallengeDone(true);
      awardXP('function-challenge', 25);
      recordEvent?.('function', 'mini_challenge_completed');
    }
  }, [prediction, changedControls, observationConfirmed, a, challengeActive, challengeDone, h, k]);

  const setParameter = (key, value) => {
    const numericValue = Number(value);
    setParameters(current => ({ ...current, [key]: numericValue }));
    setChangedControls(current => ({ ...current, [key]: true }));
    recordEvent?.('function', 'parameter_changed', { parameter: key, value: numericValue });
  };

  const reflectionOptions = [
    'Parameter h dan k menentukan posisi titik puncak grafik.',
    'Tanda a menentukan arah buka, sedangkan |a| memengaruhi lebar kurva.',
    'Transformasi grafik dapat dibaca melalui perubahan parameter persamaan.'
  ];

  return (
    <div className="absolute inset-0 z-50 flex flex-col overflow-hidden bg-slate-950 font-sans text-slate-200">
      <header className="flex items-center justify-between border-b border-fuchsia-900 bg-slate-900 px-6 py-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.25em] text-fuchsia-400">Simulator Kurva Parabola</p>
          <h1 className="text-2xl font-bold text-white">Galeri Transformasi Fungsi</h1>
          <p className="mt-1 text-sm text-slate-400">Geser parameter a, h, dan k untuk melihat pergeseran bentuk parabola.</p>
        </div>
        <button onClick={onClose} className="rounded-xl border border-slate-700 bg-slate-800 px-5 py-2.5 font-bold text-white hover:bg-slate-700 transition">Kembali ke Kota</button>
      </header>
      
      <div className="flex flex-1 flex-col overflow-hidden md:flex-row">
        <section className="flex flex-1 flex-col gap-4 overflow-y-auto bg-slate-950 p-5">
          <div className="min-h-[360px] flex-1 rounded-2xl border border-fuchsia-900/50 bg-slate-900 p-4 shadow-inner">
             <FunctionCoordinatePlane a={a} h={h} k={k} view={view} {...view} challengeActive={challengeActive} />
          </div>
          
          <div className="grid gap-4 xl:grid-cols-[1fr]">
            <div className="rounded-2xl border border-fuchsia-900/50 bg-fuchsia-950/30 p-5 font-mono text-center shadow-lg">
                <span className="text-slate-400 mr-4 text-sm font-bold uppercase tracking-widest">Persamaan Aktif:</span>
                <span className="text-2xl text-fuchsia-300 font-bold">y = {a === 1 ? '' : a === -1 ? '-' : a}(x {h > 0 ? '-' : '+'} {Math.abs(h)})² {k > 0 ? '+' : '-'} {Math.abs(k)}</span>
            </div>
          </div>
        </section>

        <aside className="w-full overflow-y-auto border-t border-slate-800 bg-slate-900 p-6 md:w-[500px] md:border-l md:border-t-0 shadow-2xl">
          <div className="space-y-6">
            <div className="rounded-2xl border border-fuchsia-500/25 bg-fuchsia-950/20 p-5">
              <h2 className="mb-3 font-bold text-fuchsia-200">1. Prediksi Awal</h2>
              <p className="mb-3 text-sm text-slate-400">Jika nilai h berubah dari 0 menjadi 3 pada y = (x − h)², ke mana titik puncak bergeser?</p>
              <div className="grid grid-cols-2 gap-2">
                {['Ke kanan', 'Ke kiri', 'Ke atas', 'Tetap'].map(option => (
                  <button key={option} onClick={() => setPrediction(option)} className={`rounded-lg border px-3 py-2 text-sm ${prediction === option ? 'border-fuchsia-400 bg-fuchsia-500/20 text-fuchsia-100' : 'border-slate-700 bg-slate-800 text-slate-300'}`}>{option}</button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950/50 p-5">
              <h2 className="mb-4 font-bold text-white">2. Parameter Fungsi</h2>
              
              <div className="mb-4">
                 <div className="flex justify-between items-center mb-2">
                    <span className="font-mono font-bold text-slate-400">a (Bukaan)</span>
                    <span className="font-mono text-fuchsia-300 font-bold bg-fuchsia-500/10 px-2 py-0.5 rounded">{a}</span>
                 </div>
                 <input type="range" min="-2" max="2" step="0.5" value={a} onChange={e => {
                     // a cannot be 0 in quadratic function
                     if(parseFloat(e.target.value) === 0) setParameter('a', parseFloat(a) > 0 ? 0.5 : -0.5);
                     else setParameter('a', e.target.value);
                 }} className="w-full accent-fuchsia-500" />
                 <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>-2</span><span>1</span><span>2</span>
                 </div>
              </div>

              <div className="mb-4">
                 <div className="flex justify-between items-center mb-2">
                    <span className="font-mono font-bold text-slate-400">h (Geser X)</span>
                    <span className="font-mono text-fuchsia-300 font-bold bg-fuchsia-500/10 px-2 py-0.5 rounded">{h}</span>
                 </div>
                 <input type="range" min="-5" max="5" step="1" value={h} onChange={e => setParameter('h', e.target.value)} className="w-full accent-fuchsia-500" />
              </div>

              <div className="mb-4">
                 <div className="flex justify-between items-center mb-2">
                    <span className="font-mono font-bold text-slate-400">k (Geser Y)</span>
                    <span className="font-mono text-fuchsia-300 font-bold bg-fuchsia-500/10 px-2 py-0.5 rounded">{k}</span>
                 </div>
                 <input type="range" min="-5" max="5" step="1" value={k} onChange={e => setParameter('k', e.target.value)} className="w-full accent-fuchsia-500" />
              </div>

              <button onClick={() => setObservationConfirmed(true)} className={`mt-4 w-full rounded-xl px-4 py-3 text-sm font-bold transition ${observationConfirmed ? 'bg-emerald-700 text-white' : 'bg-fuchsia-500 text-slate-950 hover:bg-fuchsia-400'}`}>
                {observationConfirmed ? '✓ Observasi Translasi Dicatat' : 'Konfirmasi Observasi Titik Puncak'}
              </button>
            </div>

            <div className="space-y-2 rounded-2xl border border-slate-800 bg-slate-950/50 p-5">
              <h2 className="mb-3 font-bold text-white">Opsi Tampilan</h2>
              <label className="flex items-center justify-between rounded-lg bg-slate-800 px-4 py-3 text-sm cursor-pointer">
                Grafik Dasar y=x²
                <input type="checkbox" checked={view.showBaseGraph} onChange={e => setView(c => ({...c, showBaseGraph: e.target.checked}))} className="h-5 w-5 accent-fuchsia-500" />
              </label>
              <label className="flex items-center justify-between rounded-lg bg-slate-800 px-4 py-3 text-sm cursor-pointer">
                Sumbu Simetri (x=h)
                <input type="checkbox" checked={view.showAxis} onChange={e => setView(c => ({...c, showAxis: e.target.checked}))} className="h-5 w-5 accent-fuchsia-500" />
              </label>
              <label className="flex items-center justify-between rounded-lg bg-slate-800 px-4 py-3 text-sm cursor-pointer">
                Titik Puncak P(h,k)
                <input type="checkbox" checked={view.showVertex} onChange={e => setView(c => ({...c, showVertex: e.target.checked}))} className="h-5 w-5 accent-fuchsia-500" />
              </label>
            </div>

            <div>
              <h2 className="mb-4 font-bold text-white">3. Eksplorasi Utama</h2>
              <div className="space-y-3">
                 <ActivityItem title="Titik Puncak Bergerak" description="Ubah nilai h dan k letak titik puncak." done={completedActivities.includes('vertex')} discovery={DISCOVERIES.vertex} />
                 <ActivityItem title="Pantulan Parabola" description="Ubah nilai a dengan tanda yang berlawanan." done={completedActivities.includes('flip')} discovery={DISCOVERIES.flip} />
                 <ActivityItem title="Lebar Kurva" description="Ubah nilai a menjadi lebih besar (sempit) atau di antara 0-1 (lebar)." done={completedActivities.includes('width')} discovery={DISCOVERIES.width} />
              </div>
            </div>

            {challengeActive && (
              <div className="rounded-2xl border border-rose-500/50 bg-rose-950/30 p-5 shadow-inner">
                <h2 className="font-bold text-rose-300">Tantangan Galeri</h2>
                <p className="mt-2 text-sm text-rose-200/80">Atur a, h, dan k agar grafikmu tepat berimpit dengan grafik target (garis putus-putus biru).</p>
                <div className={`mt-4 justify-center items-center flex rounded-lg px-4 py-3 font-mono text-sm ${challengeDone ? 'bg-emerald-900/40 text-emerald-300 font-bold border border-emerald-500/20' : 'bg-slate-950 text-rose-200 border border-slate-800'}`}>
                   {challengeDone ? '🚀 Tepat Berimpit!' : 'Target: y = -0.5(x - 2)² + 3'}
                </div>
              </div>
            )}

            {challengeActive && (
              <div className="pt-2">
                 <h2 className="mb-4 font-bold text-white">4. Kunci Refleksi</h2>
                 {reflectionOptions.map(opt => (
                     <label key={opt} className={`mb-3 flex cursor-pointer gap-3 rounded-lg border p-4 text-sm transition-all ${reflectionSelected === opt ? 'border-fuchsia-400 bg-fuchsia-900/30 text-fuchsia-100 shadow-md' : 'border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-600'}`}>
                        <input type="radio" name="reflection" checked={reflectionSelected === opt} onChange={() => setReflectionSelected(opt)} className="mt-0.5 accent-fuchsia-500 h-4 w-4 shrink-0" />
                        <span className="leading-relaxed">{opt}</span>
                     </label>
                 ))}
                 
                 <button
                  disabled={!reflectionSelected || reflectionDone}
                  onClick={() => {
                    setReflectionDone(true);
                    awardXP('function-reflection', 35);
                    updateLabProgress('function', 'Eksplorasi Selesai');
                    onComplete('function', 'Kurator Transformasi Fungsi');
                    recordEvent?.('function', 'reflection_completed', { statement: reflectionSelected });
                  }}
                  className="mt-6 w-full rounded-xl bg-gradient-to-r from-fuchsia-500 to-indigo-500 py-4 font-black text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:from-slate-700 disabled:to-slate-700 shadow-xl"
                 >
                   {reflectionDone || progress.labProgress.function === 'Eksplorasi Selesai' ? '✓ Data Galeri Tersimpan' : 'Selesaikan Kunjungan'}
                 </button>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
