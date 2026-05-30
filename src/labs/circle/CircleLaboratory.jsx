import { useEffect, useMemo, useRef, useState } from 'react';
import ActivityItem from '../shared/ActivityItem';
import CircleCoordinatePlane from './CircleCoordinatePlane';

const DEFAULT_STATE = { parameters: { a: 0, b: 0, r: 4, tx: 5, ty: 3 }, prediction: '', observationConfirmed: false, changedControls: { a: false, b: false, r: false, target: false }, statusVisited: [], completedActivities: [], challengeStarted: false, challengeDone: false, reflectionSelected: '', reflectionDone: false };
const DISC = {
  centre: 'Pusat (a,b) menggeser posisi lingkaran tanpa mengubah bentuknya.',
  radius: 'Jari-jari menentukan batas, luas, dan keliling area radar.',
  position: 'Posisi target ditentukan dengan membandingkan jarak kuadrat terhadap r².',
};
function formatSquared(variable, value) { if (value === 0) return `${variable}²`; return value > 0 ? `(${variable} − ${value})²` : `(${variable} + ${Math.abs(value)})²`; }
function Slider({ label, value, min, max, onChange, color = 'accent-indigo-500' }) { return <label className="flex items-center gap-3"><span className="w-8 font-mono text-slate-400">{label}</span><input type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} className={`flex-1 ${color}`} /><span className="w-8 text-right font-mono text-white">{value}</span></label>; }

export default function CircleLaboratory({ onComplete, onClose, awardXP, progress, updateLabProgress, updateLabState, unlockDiscovery, recordEvent }) {
  const persisted = progress.labState?.circle || DEFAULT_STATE;
  const [state, setState] = useState(() => ({ ...DEFAULT_STATE, ...persisted, parameters: { ...DEFAULT_STATE.parameters, ...(persisted.parameters || {}) }, changedControls: { ...DEFAULT_STATE.changedControls, ...(persisted.changedControls || {}) }, statusVisited: persisted.statusVisited || [], completedActivities: persisted.completedActivities || [] }));
  const opened = useRef(false); const { a, b, r, tx, ty } = state.parameters;
  const distanceSq = (tx - a) ** 2 + (ty - b) ** 2; const radiusSq = r ** 2;
  const status = distanceSq < radiusSq ? 'inside' : distanceSq === radiusSq ? 'on' : 'outside';
  const statusText = { inside: 'Di dalam jangkauan', on: 'Tepat pada batas', outside: 'Di luar jangkauan' }[status];
  const equation = `${formatSquared('x', a)} + ${formatSquared('y', b)} = ${radiusSq}`;
  const area = (Math.PI * radiusSq).toFixed(2); const circumference = (2 * Math.PI * r).toFixed(2);
  const completed = state.completedActivities;

  useEffect(() => { if (opened.current) return; opened.current = true; awardXP('circle-enter', 20); updateLabProgress('circle', progress.labProgress.circle === 'Eksplorasi Selesai' ? 'Eksplorasi Selesai' : 'Sedang Dieksplorasi'); recordEvent?.('circle', 'laboratory_opened'); }, []);
  useEffect(() => { updateLabState('circle', state); }, [state, updateLabState]);
  useEffect(() => { if (!state.statusVisited.includes(status)) setState((prev) => ({ ...prev, statusVisited: [...prev.statusVisited, status] })); }, [status]);

  const setParameter = (key, value) => { setState((prev) => ({ ...prev, parameters: { ...prev.parameters, [key]: value }, changedControls: { ...prev.changedControls, [key === 'tx' || key === 'ty' ? 'target' : key]: true } })); recordEvent?.('circle', 'parameter_changed', { parameter: key, value }); };
  const discover = (id, text, xp) => { if (completed.includes(id)) return; setState((prev) => ({ ...prev, completedActivities: [...prev.completedActivities, id] })); unlockDiscovery('circle', text); awardXP(`circle-${id}`, xp); recordEvent?.('circle', 'discovery_unlocked', { id }); };
  useEffect(() => {
    if (state.changedControls.a && state.changedControls.b && state.observationConfirmed) discover('centre', DISC.centre, 20);
    if (state.changedControls.r) discover('radius', DISC.radius, 25);
    if (state.statusVisited.includes('inside') && state.statusVisited.includes('on') && state.statusVisited.includes('outside')) discover('position', DISC.position, 25);
    if (state.challengeStarted && !state.challengeDone && status === 'on') { setState((prev) => ({ ...prev, challengeDone: true })); awardXP('circle-challenge', 25); recordEvent?.('circle', 'mini_challenge_completed', { equation, target: [tx, ty] }); }
  }, [state.changedControls, state.observationConfirmed, state.statusVisited, state.challengeStarted, state.challengeDone, status]);
  const ready = ['centre', 'radius', 'position'].every((id) => completed.includes(id));
  const startChallenge = () => { setState((prev) => ({ ...prev, challengeStarted: true, parameters: { ...prev.parameters, a: 1, b: 1, r: 3, tx: 6, ty: -2 } })); recordEvent?.('circle', 'challenge_started', { target: [6, -2] }); };
  const complete = () => { awardXP('circle-reflection', 30); updateLabProgress('circle', 'Eksplorasi Selesai'); setState((prev) => ({ ...prev, reflectionDone: true })); onComplete('circle', 'Operator Radar Geometri'); recordEvent?.('circle', 'reflection_completed', { statement: state.reflectionSelected }); };

  return <div className="absolute inset-0 z-50 flex flex-col overflow-hidden bg-slate-950 text-slate-200">
    <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-6 py-4"><div><h1 className="text-2xl font-bold text-indigo-300">Pusat Radar Lingkaran</h1><p className="text-sm text-slate-400">Eksplorasi pusat, jari-jari, dan posisi target.</p></div><button onClick={onClose} className="rounded-xl border border-slate-700 bg-slate-800 px-5 py-2.5 font-bold">Kembali ke Kota</button></header>
    <div className="flex flex-1 flex-col overflow-hidden md:flex-row">
      <section className="flex flex-1 flex-col gap-5 overflow-y-auto p-5"><div className="min-h-[330px] flex-1 rounded-2xl border border-slate-800 bg-slate-900 p-4"><CircleCoordinatePlane a={a} b={b} r={r} tx={tx} ty={ty} radarStatus={status}/></div>
        <div className="grid gap-4 xl:grid-cols-2"><div className="rounded-2xl border border-indigo-800 bg-indigo-950/30 p-4"><div className="font-mono text-lg text-purple-300">{equation}</div><div className="mt-3 text-sm text-slate-300">Target: {distanceSq} {status === 'inside' ? '<' : status === 'on' ? '=' : '>'} {radiusSq} → <strong className="text-indigo-200">{statusText}</strong></div></div><div className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-800 bg-slate-900 p-4 text-sm"><div><p className="text-slate-400">Luas cakupan</p><strong className="text-cyan-300">πr² ≈ {area}</strong></div><div><p className="text-slate-400">Keliling batas</p><strong className="text-cyan-300">2πr ≈ {circumference}</strong></div></div></div></section>
      <aside className="w-full overflow-y-auto border-t border-slate-800 bg-slate-900 p-6 md:w-[470px] md:border-l md:border-t-0"><h2 className="mb-4 font-bold text-white">Kontrol Radar</h2>
        {!state.prediction && <div className="mb-5 rounded-xl border border-indigo-500/30 bg-indigo-950/40 p-4"><p className="mb-3 text-sm">Prediksi: jika hanya pusat P berpindah, apakah luas cakupan radar berubah?</p>{['Tidak berubah', 'Selalu bertambah', 'Selalu berkurang'].map((option) => <button key={option} onClick={() => setState((p) => ({ ...p, prediction: option }))} className="mr-2 mb-2 rounded-lg bg-slate-800 px-3 py-2 text-sm hover:bg-indigo-700">{option}</button>)}</div>}
        <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/50 p-4"><Slider label="a" value={a} min={-7} max={7} onChange={(v) => setParameter('a', v)}/><Slider label="b" value={b} min={-7} max={7} onChange={(v) => setParameter('b', v)}/><Slider label="r" value={r} min={1} max={8} onChange={(v) => setParameter('r', v)}/><div className="border-t border-slate-800 pt-3"/><Slider label="tx" value={tx} min={-8} max={8} onChange={(v) => setParameter('tx', v)} color="accent-red-500"/><Slider label="ty" value={ty} min={-8} max={8} onChange={(v) => setParameter('ty', v)} color="accent-red-500"/></div>
        {state.changedControls.a && state.changedControls.b && !state.observationConfirmed && <button onClick={() => setState((p) => ({ ...p, observationConfirmed: true }))} className="mt-4 w-full rounded-xl bg-indigo-500 py-3 font-bold text-white">Saya mengamati pusat berpindah, ukuran tetap</button>}
        <h2 className="mb-3 mt-7 font-bold">Eksplorasi Terpandu</h2><div className="space-y-3"><ActivityItem accent="indigo" title="Pindahkan Pusat" description="Ubah a dan b, lalu konfirmasi observasi." done={completed.includes('centre')} discovery={DISC.centre}/><ActivityItem accent="indigo" title="Ubah Jangkauan" description="Geser r dan bandingkan luas/keliling." done={completed.includes('radius')} discovery={DISC.radius}/><ActivityItem accent="indigo" title="Lacak Target" description="Tempatkan target di dalam, pada batas, dan di luar." done={completed.includes('position')} discovery={DISC.position}/></div>
        {ready && !state.challengeStarted && <button onClick={startChallenge} className="mt-6 w-full rounded-xl bg-purple-500 py-3 font-bold text-white">Mulai Misi Kalibrasi Baru</button>}
        {state.challengeStarted && <div className="mt-5 rounded-xl border border-purple-500/40 bg-purple-950/30 p-4"><h3 className="font-bold text-purple-300">Kalibrasi Radar</h3><p className="mt-2 text-sm text-slate-300">Target kapal baru berada di T(6, −2). Atur pusat dan radius agar kapal tepat pada batas radar.</p>{state.challengeDone && <p className="mt-3 font-bold text-emerald-400">✓ Kalibrasi berhasil.</p>}</div>}
        {ready && <div className="mt-6 border-t border-slate-700 pt-5"><p className="mb-3 font-bold">Refleksi</p>{['Pusat menggeser posisi, sedangkan jari-jari mengubah ukuran cakupan.', 'Sebuah titik berada pada lingkaran saat jaraknya dari pusat sama dengan jari-jari.'].map((t) => <label key={t} className="mb-2 flex gap-3 rounded-lg border border-slate-700 p-3 text-sm"><input type="radio" checked={state.reflectionSelected === t} onChange={() => setState((p) => ({ ...p, reflectionSelected: t }))}/>{t}</label>)}<button disabled={!state.reflectionSelected || state.reflectionDone} onClick={complete} className="mt-3 w-full rounded-xl bg-indigo-500 py-3 font-bold disabled:opacity-40">{state.reflectionDone ? 'Lab Selesai' : 'Selesaikan Eksplorasi'}</button></div>}
      </aside>
    </div>
  </div>;
}
