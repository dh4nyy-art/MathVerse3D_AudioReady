import React, { useEffect, useMemo, useRef, useState } from 'react';
import ActivityItem from '../shared/ActivityItem';

const DEFAULT_VECTOR_STATE = {
  parameters: { Ax: 4, Ay: 2, Bx: 2, By: 3 },
  view: { showPath: false, showComponents: false, additionMode: 'head-to-tail' },
  prediction: '',
  observationConfirmed: false,
  changedControls: { Ax: false, Ay: false, B: false },
  completedActivities: [],
  challengeDone: false,
  reflectionSelected: '',
  reflectionDone: false,
};

const DISCOVERIES = {
  components: 'Penemuan 1: Komponen x menentukan gerak horizontal dan komponen y menentukan gerak vertikal.',
  resultant: 'Penemuan 2: Resultan menunjukkan perpindahan langsung dari titik awal menuju titik akhir.',
  cancellation: 'Penemuan 3: Komponen yang berlawanan arah dapat mengurangi besar resultan.',
};

function VectorCoordinatePlane({ Ax, Ay, Bx, By, showPath, showComponents, additionMode, challengeActive }) {
  const Rx = Ax + Bx;
  const Ry = Ay + By;
  const bound = 8;
  const unit = 20;
  const center = bound * unit;
  const size = bound * 2 * unit;
  const getX = (value) => center + value * unit;
  const getY = (value) => center - value * unit;
  const isParallelogram = additionMode === 'parallelogram';

  return (
    <svg width="100%" height="100%" viewBox={`-10 -22 ${size + 24} ${size + 45}`} preserveAspectRatio="xMidYMid meet" aria-label="Bidang koordinat vektor interaktif">
      <defs>
        <ArrowMarker id="arrowA" color="#22d3ee" />
        <ArrowMarker id="arrowB" color="#facc15" />
        <ArrowMarker id="arrowR" color="#4ade80" />
      </defs>
      <rect x="0" y="0" width={size} height={size} rx="10" fill="#071725" />
      {Array.from({ length: bound * 2 + 1 }).map((_, i) => {
        const pos = i * unit;
        return (
          <g key={i}>
            <line x1="0" y1={pos} x2={size} y2={pos} stroke="#163043" strokeWidth="1" />
            <line x1={pos} y1="0" x2={pos} y2={size} stroke="#163043" strokeWidth="1" />
          </g>
        );
      })}
      <line x1="0" y1={center} x2={size} y2={center} stroke="#64748b" strokeWidth="2" />
      <line x1={center} y1="0" x2={center} y2={size} stroke="#64748b" strokeWidth="2" />
      <text x={size + 8} y={center + 5} fill="#94a3b8" fontSize="12">x</text>
      <text x={center - 4} y="-8" fill="#94a3b8" fontSize="12">y</text>
      <circle cx={getX(0)} cy={getY(0)} r="4" fill="#f8fafc" />
      <text x={getX(0) + 7} y={getY(0) + 15} fill="#cbd5e1" fontSize="10">O</text>

      {challengeActive && (
        <g>
          <circle cx={getX(5)} cy={getY(4)} r="13" fill="none" stroke="#818cf8" strokeWidth="2" strokeDasharray="3 3" />
          <circle cx={getX(5)} cy={getY(4)} r="4" fill="#818cf8" />
          <text x={getX(5) + 15} y={getY(4) + 4} fill="#a5b4fc" fontSize="10">Target (5,4)</text>
        </g>
      )}

      {showComponents && (
        <g strokeDasharray="4 4" strokeWidth="1.4" opacity="0.75">
          <line x1={getX(0)} y1={getY(0)} x2={getX(Ax)} y2={getY(0)} stroke="#22d3ee" />
          <line x1={getX(Ax)} y1={getY(0)} x2={getX(Ax)} y2={getY(Ay)} stroke="#22d3ee" />
          <line x1={getX(0)} y1={getY(0)} x2={getX(Rx)} y2={getY(0)} stroke="#4ade80" />
          <line x1={getX(Rx)} y1={getY(0)} x2={getX(Rx)} y2={getY(Ry)} stroke="#4ade80" />
        </g>
      )}

      <line x1={getX(0)} y1={getY(0)} x2={getX(Ax)} y2={getY(Ay)} stroke="#22d3ee" strokeWidth="4" markerEnd="url(#arrowA)" />
      {isParallelogram ? (
        <>
          <line x1={getX(0)} y1={getY(0)} x2={getX(Bx)} y2={getY(By)} stroke="#facc15" strokeWidth="4" markerEnd="url(#arrowB)" />
          <line x1={getX(Ax)} y1={getY(Ay)} x2={getX(Rx)} y2={getY(Ry)} stroke="#facc15" strokeDasharray="5 4" strokeWidth="2" />
          <line x1={getX(Bx)} y1={getY(By)} x2={getX(Rx)} y2={getY(Ry)} stroke="#22d3ee" strokeDasharray="5 4" strokeWidth="2" />
        </>
      ) : showPath ? (
        <line x1={getX(Ax)} y1={getY(Ay)} x2={getX(Rx)} y2={getY(Ry)} stroke="#facc15" strokeWidth="4" markerEnd="url(#arrowB)" />
      ) : (
        <line x1={getX(0)} y1={getY(0)} x2={getX(Bx)} y2={getY(By)} stroke="#facc15" strokeWidth="4" markerEnd="url(#arrowB)" opacity="0.55" />
      )}
      <line x1={getX(0)} y1={getY(0)} x2={getX(Rx)} y2={getY(Ry)} stroke="#4ade80" strokeWidth="4" markerEnd="url(#arrowR)" />
      <text x={getX(Ax / 2) - 13} y={getY(Ay / 2) - 11} fill="#22d3ee" fontSize="14" fontWeight="bold">A</text>
      <text x={isParallelogram ? getX(Bx / 2) + 10 : getX(Ax + Bx / 2) + 10} y={isParallelogram ? getY(By / 2) - 10 : getY(Ay + By / 2) - 10} fill="#facc15" fontSize="14" fontWeight="bold">B</text>
      <text x={getX(Rx / 2) + 12} y={getY(Ry / 2) + 17} fill="#4ade80" fontSize="15" fontWeight="bold">R</text>
    </svg>
  );
}

export default function VectorLaboratory({ onComplete, onClose, awardXP, progress, updateLabProgress, updateLabState, unlockDiscovery, recordEvent }) {
  const persisted = progress.labState?.vector || DEFAULT_VECTOR_STATE;
  const [parameters, setParameters] = useState(() => ({ ...DEFAULT_VECTOR_STATE.parameters, ...(persisted.parameters || {}) }));
  const [view, setView] = useState(() => ({ ...DEFAULT_VECTOR_STATE.view, ...(persisted.view || {}) }));
  const [prediction, setPrediction] = useState(persisted.prediction || '');
  const [observationConfirmed, setObservationConfirmed] = useState(Boolean(persisted.observationConfirmed));
  const [changedControls, setChangedControls] = useState(() => ({ ...DEFAULT_VECTOR_STATE.changedControls, ...(persisted.changedControls || {}) }));
  const [completedActivities, setCompletedActivities] = useState(() => persisted.completedActivities || []);
  const [challengeDone, setChallengeDone] = useState(Boolean(persisted.challengeDone));
  const [reflectionSelected, setReflectionSelected] = useState(persisted.reflectionSelected || '');
  const [reflectionDone, setReflectionDone] = useState(Boolean(persisted.reflectionDone));

  const { Ax, Ay, Bx, By } = parameters;
  const Rx = Ax + Bx;
  const Ry = Ay + By;
  const magA = Math.hypot(Ax, Ay);
  const magB = Math.hypot(Bx, By);
  const magR = Math.hypot(Rx, Ry);
  const angleA = ((Math.atan2(Ay, Ax) * 180) / Math.PI + 360) % 360;
  const angleR = ((Math.atan2(Ry, Rx) * 180) / Math.PI + 360) % 360;
  const challengeActive = completedActivities.length === 3;

  const openedLoggedRef = useRef(false);

  useEffect(() => {
    if (openedLoggedRef.current) return;
    openedLoggedRef.current = true;
    awardXP('vector-enter', 20);
    if (progress.labProgress.vector !== 'Eksplorasi Selesai') updateLabProgress('vector', 'Sedang Dieksplorasi');
    recordEvent?.('vector', 'laboratory_opened');
  }, []);

  useEffect(() => {
    updateLabState?.('vector', {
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
    setCompletedActivities((current) => [...current, id]);
    unlockDiscovery('vector', description);
    awardXP(`vector-${id}`, xp);
    recordEvent?.('vector', 'discovery_unlocked', { id, description });
  };

  useEffect(() => {
    if (prediction && changedControls.Ax && changedControls.Ay && observationConfirmed) {
      unlockActivity('components', DISCOVERIES.components, 20);
    }
    if (changedControls.B && view.showPath) {
      unlockActivity('resultant', DISCOVERIES.resultant, 25);
    }
    if ((magA > 0 || magB > 0) && (magR === 0 || (magR < magA && magR < magB))) {
      unlockActivity('cancellation', DISCOVERIES.cancellation, 25);
    }
    if (challengeActive && !challengeDone && Rx === 5 && Ry === 4) {
      setChallengeDone(true);
      awardXP('vector-challenge', 20);
      recordEvent?.('vector', 'mini_challenge_completed', { result: [Rx, Ry] });
    }
  }, [prediction, changedControls, observationConfirmed, view.showPath, magA, magB, magR, challengeActive, challengeDone, Rx, Ry]);

  const setParameter = (key, value) => {
    const numericValue = Number(value);
    setParameters((current) => ({ ...current, [key]: numericValue }));
    setChangedControls((current) => ({ ...current, [key === 'Ax' ? 'Ax' : key === 'Ay' ? 'Ay' : 'B']: true }));
    recordEvent?.('vector', 'parameter_changed', { parameter: key, value: numericValue });
  };

  const feedback = useMemo(() => {
    if (magR === 0 && (magA > 0 || magB > 0)) return 'A dan B saling meniadakan. Drone kembali ke titik awal karena resultannya nol.';
    if (magR < magA && magR < magB) return 'Sebagian komponen A dan B berlawanan arah sehingga besar resultan berkurang.';
    if (Ay < 0 || By < 0) return 'Komponen y bernilai negatif membuat sebagian perpindahan bergerak ke bawah.';
    if (view.additionMode === 'parallelogram') return 'Metode jajargenjang dan metode ujung-ke-pangkal menghasilkan resultan yang sama.';
    return 'Ubah komponen, lalu bandingkan arah dan besar vektor dengan resultannya.';
  }, [magR, magA, magB, Ay, By, view.additionMode]);

  const reflectionOptions = [
    'Komponen x mengatur perpindahan horizontal, sedangkan komponen y mengatur perpindahan vertikal.',
    'Resultan merupakan perpindahan langsung dari titik awal ke titik akhir setelah dua vektor dijumlahkan.',
    'Komponen yang berlawanan arah dapat mengurangi besar resultan.',
  ];

  return (
    <div className="absolute inset-0 z-50 flex flex-col overflow-hidden bg-slate-950 font-sans text-slate-200">
      <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-6 py-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.25em] text-teal-400">Simulator Visual SMA</p>
          <h1 className="text-2xl font-bold text-white">Laboratorium Navigasi Vektor</h1>
          <p className="mt-1 text-sm text-slate-400">Prediksi, gerakkan vektor, amati resultan, lalu jelaskan temuanmu.</p>
        </div>
        <button onClick={onClose} className="rounded-xl border border-slate-700 bg-slate-800 px-5 py-2.5 font-bold text-white hover:bg-slate-700">Kembali ke Kota</button>
      </header>
      <div className="flex flex-1 flex-col overflow-hidden md:flex-row">
        <section className="flex flex-1 flex-col gap-4 overflow-y-auto bg-slate-950 p-5">
          <div className="min-h-[360px] flex-1 rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-inner">
            <VectorCoordinatePlane {...parameters} {...view} challengeActive={challengeActive} />
          </div>
          <div className="grid gap-4 xl:grid-cols-[1fr_1.2fr]">
            <div className="rounded-2xl border border-teal-900/50 bg-teal-950/30 p-4 text-sm leading-relaxed text-teal-100">
              <span className="mr-2 text-xl">💡</span>{feedback}
            </div>
            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-800 bg-slate-900 p-4 font-mono text-sm lg:grid-cols-4">
              <div className="text-cyan-300">A = ({Ax}, {Ay})<br />|A| = {magA.toFixed(2)}<br />θ = {angleA.toFixed(1)}°</div>
              <div className="text-yellow-300">B = ({Bx}, {By})<br />|B| = {magB.toFixed(2)}</div>
              <div className="text-emerald-300">R = ({Rx}, {Ry})<br />|R| = {magR.toFixed(2)}<br />θ = {angleR.toFixed(1)}°</div>
              <div className="text-slate-300">R = A + B<br />= ({Ax}+{Bx}, {Ay}+{By})<br />= ({Rx}, {Ry})</div>
            </div>
          </div>
        </section>
        <aside className="w-full overflow-y-auto border-t border-slate-800 bg-slate-900 p-6 md:w-[500px] md:border-l md:border-t-0">
          <div className="space-y-6">
            <div className="rounded-2xl border border-cyan-500/25 bg-cyan-950/20 p-5">
              <h2 className="mb-3 font-bold text-cyan-200">1. Prediksi sebelum menggeser</h2>
              <p className="mb-3 text-sm text-slate-400">Jika nilai <strong>Ax</strong> diperbesar, ke mana ujung vektor A bergerak?</p>
              <div className="grid grid-cols-2 gap-2">
                {['Ke kanan', 'Ke kiri', 'Ke atas', 'Tidak berubah'].map((option) => (
                  <button key={option} onClick={() => setPrediction(option)} className={`rounded-lg border px-3 py-2 text-sm ${prediction === option ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100' : 'border-slate-700 bg-slate-800 text-slate-300'}`}>{option}</button>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/50 p-5">
              <h2 className="mb-4 font-bold text-white">2. Manipulasi Vektor</h2>
              {[["Ax", Ax, 'cyan'], ["Ay", Ay, 'cyan'], ["Bx", Bx, 'yellow'], ["By", By, 'yellow']].map(([key, value]) => (
                <label key={key} className="mb-4 flex items-center gap-4 last:mb-0">
                  <span className="w-7 font-mono font-bold text-slate-400">{key}</span>
                  <input type="range" min="-5" max="5" value={value} onChange={(event) => setParameter(key, event.target.value)} className="flex-1" />
                  <span className="w-7 text-right font-mono text-white">{value}</span>
                </label>
              ))}
              <button onClick={() => setObservationConfirmed(true)} className={`mt-4 w-full rounded-xl px-4 py-3 text-sm font-bold ${observationConfirmed ? 'bg-emerald-700 text-white' : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400'}`}>
                {observationConfirmed ? '✓ Observasi telah dicatat' : 'Saya sudah mengamati perubahan arah'}
              </button>
            </div>
            <div className="space-y-2 rounded-2xl border border-slate-800 bg-slate-950/50 p-5">
              <h2 className="mb-3 font-bold text-white">Mode Visualisasi</h2>
              <label className="flex items-center justify-between rounded-lg bg-slate-800 px-4 py-3 text-sm">
                Jejak ujung-ke-pangkal
                <input type="checkbox" checked={view.showPath} onChange={(event) => setView((current) => ({ ...current, showPath: event.target.checked }))} className="h-5 w-5 accent-teal-500" />
              </label>
              <label className="flex items-center justify-between rounded-lg bg-slate-800 px-4 py-3 text-sm">
                Dekomposisi komponen
                <input type="checkbox" checked={view.showComponents} onChange={(event) => setView((current) => ({ ...current, showComponents: event.target.checked }))} className="h-5 w-5 accent-teal-500" />
              </label>
              <div className="grid grid-cols-2 gap-2 pt-2">
                {['head-to-tail', 'parallelogram'].map((mode) => (
                  <button key={mode} onClick={() => setView((current) => ({ ...current, additionMode: mode, showPath: true }))} className={`rounded-lg border px-2 py-2 text-xs font-bold ${view.additionMode === mode ? 'border-teal-400 bg-teal-500/15 text-teal-200' : 'border-slate-700 text-slate-400'}`}>
                    {mode === 'head-to-tail' ? 'Ujung–Pangkal' : 'Jajargenjang'}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h2 className="mb-4 font-bold text-white">3. Penemuan Konsep</h2>
              <div className="space-y-3">
                <ActivityItem title="Komponen Gerak" description="Buat prediksi, ubah Ax dan Ay, lalu konfirmasi observasi." done={completedActivities.includes('components')} discovery={DISCOVERIES.components} />
                <ActivityItem title="Penjumlahan Vektor" description="Ubah B dan tampilkan jejak perpindahan." done={completedActivities.includes('resultant')} discovery={DISCOVERIES.resultant} />
                <ActivityItem title="Vektor Berlawanan" description="Atur vektor hingga resultan lebih pendek dari A dan B, atau sama dengan nol." done={completedActivities.includes('cancellation')} discovery={DISCOVERIES.cancellation} />
              </div>
            </div>
            {challengeActive && (
              <div className="rounded-2xl border border-indigo-500/50 bg-indigo-950/35 p-5">
                <h2 className="font-bold text-indigo-200">Tantangan Navigasi Mini</h2>
                <p className="mt-2 text-sm text-indigo-100/80">Atur A dan B hingga resultan tepat mencapai target <strong>(5,4)</strong>.</p>
                <div className={`mt-4 rounded-lg px-4 py-3 text-center font-mono text-sm ${challengeDone ? 'bg-emerald-900/40 text-emerald-300' : 'bg-slate-950 text-indigo-200'}`}>
                  {challengeDone ? '🚀 Target tercapai: R = (5,4)' : `Resultan saat ini: R = (${Rx}, ${Ry})`}
                </div>
              </div>
            )}
            {challengeActive && (
              <div className="border-t border-slate-800 pt-5">
                <h2 className="mb-3 font-bold text-white">4. Refleksi</h2>
                {reflectionOptions.map((option) => (
                  <label key={option} className={`mb-2 flex cursor-pointer gap-3 rounded-lg border p-3 text-sm ${reflectionSelected === option ? 'border-teal-400 bg-teal-900/30 text-teal-100' : 'border-slate-700 bg-slate-800 text-slate-300'}`}>
                    <input type="radio" name="reflection" checked={reflectionSelected === option} onChange={() => setReflectionSelected(option)} className="mt-1 accent-teal-500" />
                    {option}
                  </label>
                ))}
                <button
                  disabled={!reflectionSelected || reflectionDone}
                  onClick={() => {
                    setReflectionDone(true);
                    awardXP('vector-reflection', 30);
                    updateLabProgress('vector', 'Eksplorasi Selesai');
                    onComplete('vector', 'Navigator Vektor');
                    recordEvent?.('vector', 'reflection_completed', { statement: reflectionSelected });
                  }}
                  className="mt-4 w-full rounded-xl bg-teal-500 py-4 font-black text-slate-950 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {reflectionDone || progress.labProgress.vector === 'Eksplorasi Selesai' ? '✓ Eksplorasi Telah Selesai' : 'Simpan Kesimpulan Eksplorasi'}
                </button>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
