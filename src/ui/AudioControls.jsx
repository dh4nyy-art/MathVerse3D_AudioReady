export default function AudioControls({
  isPlaying,
  playbackState,
  muted,
  volume,
  onTogglePlayback,
  onToggleMute,
  onVolumeChange,
}) {
  const statusLabel = playbackState === 'error'
    ? 'File musik belum ditemukan'
    : playbackState === 'blocked'
      ? 'Klik play untuk mengaktifkan audio'
      : isPlaying
        ? 'Backsound aktif'
        : 'Backsound dijeda';

  return (
    <div className="flex items-center gap-2 border-l border-slate-700 pl-3" title={statusLabel}>
      <button
        type="button"
        onClick={onTogglePlayback}
        className="rounded-lg bg-slate-800 px-2.5 py-1.5 text-sm text-cyan-200 transition hover:bg-slate-700"
        aria-label={isPlaying ? 'Jeda backsound' : 'Putar backsound'}
      >
        {isPlaying ? '⏸' : '▶'}
      </button>
      <button
        type="button"
        onClick={onToggleMute}
        className="rounded-lg bg-slate-800 px-2.5 py-1.5 text-sm text-cyan-200 transition hover:bg-slate-700"
        aria-label={muted ? 'Aktifkan suara' : 'Matikan suara'}
      >
        {muted ? '🔇' : '🔊'}
      </button>
      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={volume}
        onChange={(event) => onVolumeChange(event.target.value)}
        className="w-20 accent-cyan-400"
        aria-label="Volume backsound"
      />
    </div>
  );
}
