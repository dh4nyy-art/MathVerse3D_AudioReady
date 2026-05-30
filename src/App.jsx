// @ts-nocheck
import { lazy, Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { KeyboardControls } from '@react-three/drei';

import { useProgress } from './hooks/useProgress';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';
import { GlobalStyles } from './ui/globalStyles';
import StartScreen from './ui/StartScreen';
import Tutorial from './ui/Tutorial';
import GameHUD from './ui/GameHUD';
import ProgressDashboard from './ui/ProgressDashboard';
import LaboratoryPreview from './ui/LaboratoryPreview';
import CityWorld from './world/CityWorld';

const VectorLaboratory = lazy(() => import('./labs/vector/VectorLaboratory'));
const CircleLaboratory = lazy(() => import('./labs/circle/CircleLaboratory'));
const StatsLaboratory = lazy(() => import('./labs/statistics/StatsLaboratory'));
const FunctionGallery = lazy(() => import('./labs/function/FunctionGallery'));
const SolidGeometryLaboratory = lazy(() => import('./labs/solid/SolidGeometryLaboratory'));

function LabLoading() {
  return <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950 text-cyan-300"><div className="rounded-2xl border border-cyan-500/30 bg-slate-900 px-8 py-6 font-bold">Memuat ruang simulasi…</div></div>;
}

const KEYBOARD_MAP = [
  { name: 'forward', keys: ['ArrowUp', 'KeyW'] },
  { name: 'backward', keys: ['ArrowDown', 'KeyS'] },
  { name: 'left', keys: ['ArrowLeft', 'KeyA'] },
  { name: 'right', keys: ['ArrowRight', 'KeyD'] },
  { name: 'sprint', keys: ['ShiftLeft', 'ShiftRight'] },
];

export default function App() {
  const {
    progress,
    setNickname,
    awardXP,
    updateLabProgress,
    updateLabState,
    unlockDiscovery,
    recordEvent,
    handleCompleteLab,
    exportProgressData,
    handleReset,
  } = useProgress();

  const backgroundMusic = useBackgroundMusic();

  const [started, setStarted] = useState(false);
  const [tutorial, setTutorial] = useState(false);
  const [dashboard, setDashboard] = useState(false);
  const [nearLab, setNearLab] = useState(null);
  const [activeLab, setActiveLab] = useState(null);

  const controlsEnabled = started && !tutorial && !dashboard && !activeLab;

  const handleStart = (name) => {
    void backgroundMusic.startMusic();
    setNickname(name);
    setStarted(true);
    setTutorial(true);
  };

  const attemptEnterLab = () => {
    if (!nearLab) return;
    recordEvent(nearLab.id, 'enter_laboratory_from_city', { label: nearLab.shortLabel });
    setActiveLab(nearLab);
  };

  useEffect(() => {
    if (!controlsEnabled) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'e' || event.key === 'E') attemptEnterLab();
      if (event.key === 'p' || event.key === 'P') setDashboard(true);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [controlsEnabled, nearLab]);

  return (
    <div className="app-shell font-sans text-slate-100">
      <GlobalStyles />
      <div className="absolute inset-0 z-0 pointer-events-auto">
        <KeyboardControls map={KEYBOARD_MAP}>
          <Canvas shadows camera={{ position: [10, 12, 20], fov: 52 }} dpr={[1, 1.5]}>
            <CityWorld
              progress={progress}
              onNearLab={setNearLab}
              controlsEnabled={controlsEnabled}
            />
          </Canvas>
        </KeyboardControls>
      </div>

      {started && !activeLab && !dashboard && !tutorial && (
        <GameHUD progress={progress} audio={backgroundMusic} />
      )}

      {started && !activeLab && !dashboard && !tutorial && (
        <>
          <div className="absolute left-4 bottom-4 z-20 hidden lg:flex flex-col gap-1 rounded-2xl border border-cyan-400/20 bg-slate-950/75 px-4 py-3 backdrop-blur-md shadow-xl">
            <span className="text-[10px] font-bold uppercase tracking-[.28em] text-cyan-300">MathVerse District</span>
            <span className="text-sm text-slate-300">Koordinat • Vektor • Geometri • Data</span>
          </div>
          <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center gap-4 rounded-3xl border border-cyan-500/30 bg-slate-900/90 px-6 py-4 shadow-2xl backdrop-blur transition-all duration-300">
            <span className="text-slate-300">
              Gerak: <strong className="mx-1 rounded border border-slate-700 px-1.5 py-0.5 text-white">WASD</strong>
              Lari: <strong className="mx-1 rounded border border-slate-700 px-1.5 py-0.5 text-white">SHIFT</strong>
            </span>
            {nearLab && (
              <>
                <span className="h-5 w-px bg-slate-700" />
                <button
                  onClick={attemptEnterLab}
                  className="flex animate-pulse items-center gap-2 rounded-xl bg-teal-500 px-4 py-1.5 font-bold text-slate-900 shadow-[0_0_15px_rgba(20,184,166,0.5)] hover:bg-teal-400"
                >
                  <span>Masuk Lab: {nearLab.shortLabel}</span>
                  <span className="rounded bg-slate-900 px-2 py-0.5 text-xs text-teal-400">E</span>
                </button>
              </>
            )}
          </div>
          <button
            onClick={() => setDashboard(true)}
            className="pointer-events-auto absolute right-4 top-24 z-20 flex items-center gap-3 rounded-2xl border border-slate-700 bg-slate-900/80 px-5 py-3 font-bold text-white shadow-xl backdrop-blur-md transition-colors hover:bg-slate-800"
          >
            <span>Pusat Data Progres</span>
            <span className="pointer-events-none rounded bg-slate-700 px-2 py-0.5 text-xs text-slate-300">P</span>
          </button>
        </>
      )}

      {!started && <StartScreen nickname={progress.nickname} onStart={handleStart} />}
      {tutorial && <Tutorial onClose={() => setTutorial(false)} />}
      {dashboard && (
        <ProgressDashboard
          progress={progress}
          onClose={() => setDashboard(false)}
          onReset={handleReset}
          onExport={exportProgressData}
        />
      )}

      {activeLab && activeLab.status !== 'playable' && (
        <LaboratoryPreview lab={activeLab} onClose={() => setActiveLab(null)} />
      )}

      <Suspense fallback={<LabLoading />}>
      {activeLab?.id === 'vector' && (
        <VectorLaboratory
          onComplete={handleCompleteLab}
          onClose={() => setActiveLab(null)}
          awardXP={awardXP}
          progress={progress}
          updateLabProgress={updateLabProgress}
          updateLabState={updateLabState}
          unlockDiscovery={unlockDiscovery}
          recordEvent={recordEvent}
        />
      )}

      {activeLab?.id === 'circle' && (
        <CircleLaboratory
          onComplete={handleCompleteLab}
          onClose={() => setActiveLab(null)}
          awardXP={awardXP}
          progress={progress}
          updateLabProgress={updateLabProgress}
          updateLabState={updateLabState}
          unlockDiscovery={unlockDiscovery}
          recordEvent={recordEvent}
        />
      )}

      {activeLab?.id === 'stats' && (
        <StatsLaboratory
          onComplete={handleCompleteLab}
          onClose={() => setActiveLab(null)}
          awardXP={awardXP}
          progress={progress}
          updateLabProgress={updateLabProgress}
          updateLabState={updateLabState}
          unlockDiscovery={unlockDiscovery}
          recordEvent={recordEvent}
        />
      )}

      {activeLab?.id === 'function' && (
        <FunctionGallery
          onComplete={handleCompleteLab}
          onClose={() => setActiveLab(null)}
          awardXP={awardXP}
          progress={progress}
          updateLabProgress={updateLabProgress}
          updateLabState={updateLabState}
          unlockDiscovery={unlockDiscovery}
          recordEvent={recordEvent}
        />
      )}

      {activeLab?.id === 'solid' && (
        <SolidGeometryLaboratory
          onComplete={handleCompleteLab}
          onClose={() => setActiveLab(null)}
          awardXP={awardXP}
          progress={progress}
          updateLabProgress={updateLabProgress}
          updateLabState={updateLabState}
          unlockDiscovery={unlockDiscovery}
          recordEvent={recordEvent}
        />
      )}
      </Suspense>
    </div>
  );
}
