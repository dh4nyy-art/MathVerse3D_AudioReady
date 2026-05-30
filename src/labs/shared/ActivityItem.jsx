export default function ActivityItem({ title, description, desc, done, discovery, accent = 'teal' }) {
  const palette = {
    teal: done ? 'border-teal-500/50 bg-teal-950/40 text-teal-300' : 'border-slate-700 bg-slate-800/80 text-slate-200',
    indigo: done ? 'border-indigo-500/50 bg-indigo-950/40 text-indigo-300' : 'border-slate-700 bg-slate-800/80 text-slate-200',
    amber: done ? 'border-amber-500/50 bg-amber-950/40 text-amber-300' : 'border-slate-700 bg-slate-800/80 text-slate-200',
    cyan: done ? 'border-cyan-500/50 bg-cyan-950/40 text-cyan-300' : 'border-slate-700 bg-slate-800/80 text-slate-200',
    fuchsia: done ? 'border-fuchsia-500/50 bg-fuchsia-950/40 text-fuchsia-300' : 'border-slate-700 bg-slate-800/80 text-slate-200',
  };
  return (
    <div className={`rounded-xl border p-4 transition-all ${palette[accent] || palette.teal}`}>
      <div className="flex items-start gap-3">
        <div className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border text-sm font-bold ${done ? 'border-current bg-white/10' : 'border-slate-600 text-slate-500'}`}>{done ? '✔' : '·'}</div>
        <div>
          <h4 className="font-bold">{title}</h4>
          <p className="mt-1 text-sm leading-relaxed text-slate-400">{description || desc}</p>
          {done && <div className="mt-3 rounded-lg border border-white/10 bg-slate-950/70 p-3 text-sm leading-relaxed"><span className="mr-2">💡</span>{discovery}</div>}
        </div>
      </div>
    </div>
  );
}
