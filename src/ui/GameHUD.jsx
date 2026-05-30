import React from 'react';
import AudioControls from './AudioControls';

export default function GameHUD({ progress, audio }) {
  const level = Math.floor(progress.xp / 200) + 1;
  const inLevel = progress.xp % 200;
  
  return (
    <div className="absolute top-4 left-4 right-4 flex justify-between gap-4 pointer-events-none z-20">
      <div className="flex items-center gap-4 bg-slate-900/80 backdrop-blur-md border border-slate-700 px-4 py-3 rounded-2xl pointer-events-auto">
        <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-blue-500 rounded-xl flex items-center justify-center text-2xl font-bold text-white shadow-inner">
          {progress.nickname.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-[120px]">
          <div className="flex justify-between items-baseline mb-1">
            <h2 className="font-bold text-white leading-none">{progress.nickname}</h2>
            <span className="text-xs text-teal-400 font-bold">Lvl {level}</span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div className="bg-gradient-to-r from-teal-400 to-emerald-400 h-full" style={{ width: `${(inLevel/200)*100}%` }} />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3 bg-slate-900/80 backdrop-blur-md border border-slate-700 px-5 py-3 rounded-2xl pointer-events-auto">
        <span className="font-mono text-lg text-emerald-400 font-bold">⭐ {progress.xp} XP</span>
        <div className="w-px h-6 bg-slate-700 mx-1"></div>
        <span className="font-mono text-lg text-amber-400 font-bold">🏅 {progress.badges.length}</span>
        {audio && (
          <AudioControls
            isPlaying={audio.isPlaying}
            playbackState={audio.playbackState}
            muted={audio.muted}
            volume={audio.volume}
            onTogglePlayback={audio.togglePlayback}
            onToggleMute={audio.toggleMute}
            onVolumeChange={audio.changeVolume}
          />
        )}
      </div>
    </div>
  );
}
