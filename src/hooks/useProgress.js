import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_PROGRESS } from '../data/labs';

const STORAGE_KEY = 'mathverse-3d-progress-v3';
const LEGACY_KEYS = ['mathverse-3d-progress-v2', 'mathverse-3d-progress-v1'];

const DEFAULT_VECTOR_STATE = {
  parameters: { Ax: 4, Ay: 2, Bx: 2, By: 3 },
  view: { showPath: false, showComponents: false, additionMode: 'head-to-tail' },
  prediction: '', observationConfirmed: false,
  changedControls: { Ax: false, Ay: false, B: false },
  completedActivities: [], challengeDone: false, reflectionSelected: '', reflectionDone: false,
};
const DEFAULT_FUNCTION_STATE = {
  parameters: { a: 1, h: 0, k: 0 }, view: { showBaseGraph: true, showVertex: true, showAxis: true },
  prediction: '', observationConfirmed: false, changedControls: { a: false, h: false, k: false },
  completedActivities: [], challengeDone: false, reflectionSelected: '', reflectionDone: false,
};
const DEFAULT_CIRCLE_STATE = {
  parameters: { a: 0, b: 0, r: 4, tx: 5, ty: 3 }, prediction: '', observationConfirmed: false,
  changedControls: { a: false, b: false, r: false, target: false },
  statusVisited: [], completedActivities: [], challengeStarted: false, challengeDone: false,
  reflectionSelected: '', reflectionDone: false,
};
const DEFAULT_STATS_STATE = {
  dataPoints: [10, 10, 15, 15, 15, 20, 20], newValue: 15, outlierAdded: false,
  completedActivities: [], scatterUnlocked: false, showTrendline: false, unusualPointAdded: false,
  scatterData: [
    { x: 1, y: 52 }, { x: 2, y: 58 }, { x: 2, y: 61 }, { x: 3, y: 65 },
    { x: 4, y: 72 }, { x: 4, y: 75 }, { x: 5, y: 82 }, { x: 6, y: 88 },
  ],
  reflectionSelected: '', reflectionDone: false,
};
const DEFAULT_SOLID_STATE = {
  parameters: { length: 4, width: 3, height: 2 }, view: { showUnitCubes: false, showEdges: true, rotate: true },
  prediction: '', observationConfirmed: false, changedControls: { length: false, width: false, height: false },
  completedActivities: [], challengeDone: false, reflectionSelected: '', reflectionDone: false,
};

export const INITIAL_LAB_STATE = {
  vector: DEFAULT_VECTOR_STATE, function: DEFAULT_FUNCTION_STATE, circle: DEFAULT_CIRCLE_STATE,
  stats: DEFAULT_STATS_STATE, solid: DEFAULT_SOLID_STATE,
};

function clone(value) { return JSON.parse(JSON.stringify(value)); }
function freshProgress() { return { ...DEFAULT_PROGRESS, labState: clone(INITIAL_LAB_STATE), eventLog: [], schemaVersion: 3 }; }
function mergeObject(base, value = {}) { return { ...base, ...value }; }
function mergeLabState(saved = {}) {
  return {
    vector: { ...DEFAULT_VECTOR_STATE, ...(saved.vector || {}), parameters: mergeObject(DEFAULT_VECTOR_STATE.parameters, saved.vector?.parameters), view: mergeObject(DEFAULT_VECTOR_STATE.view, saved.vector?.view), changedControls: mergeObject(DEFAULT_VECTOR_STATE.changedControls, saved.vector?.changedControls), completedActivities: saved.vector?.completedActivities || [] },
    function: { ...DEFAULT_FUNCTION_STATE, ...(saved.function || {}), parameters: mergeObject(DEFAULT_FUNCTION_STATE.parameters, saved.function?.parameters), view: mergeObject(DEFAULT_FUNCTION_STATE.view, saved.function?.view), changedControls: mergeObject(DEFAULT_FUNCTION_STATE.changedControls, saved.function?.changedControls), completedActivities: saved.function?.completedActivities || [] },
    circle: { ...DEFAULT_CIRCLE_STATE, ...(saved.circle || {}), parameters: mergeObject(DEFAULT_CIRCLE_STATE.parameters, saved.circle?.parameters), changedControls: mergeObject(DEFAULT_CIRCLE_STATE.changedControls, saved.circle?.changedControls), statusVisited: saved.circle?.statusVisited || [], completedActivities: saved.circle?.completedActivities || [] },
    stats: { ...DEFAULT_STATS_STATE, ...(saved.stats || {}), dataPoints: saved.stats?.dataPoints || DEFAULT_STATS_STATE.dataPoints, scatterData: saved.stats?.scatterData || DEFAULT_STATS_STATE.scatterData, completedActivities: saved.stats?.completedActivities || [] },
    solid: { ...DEFAULT_SOLID_STATE, ...(saved.solid || {}), parameters: mergeObject(DEFAULT_SOLID_STATE.parameters, saved.solid?.parameters), view: mergeObject(DEFAULT_SOLID_STATE.view, saved.solid?.view), changedControls: mergeObject(DEFAULT_SOLID_STATE.changedControls, saved.solid?.changedControls), completedActivities: saved.solid?.completedActivities || [] },
  };
}

export function loadProgress() {
  try {
    let saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!saved) {
      for (const key of LEGACY_KEYS) {
        saved = JSON.parse(localStorage.getItem(key) || 'null');
        if (saved) break;
      }
    }
    if (!saved) return freshProgress();
    return {
      ...freshProgress(), ...saved,
      laboratoriesVisited: saved.laboratoriesVisited || [], badges: saved.badges || [],
      xpMilestones: saved.xpMilestones || [], discoveriesUnlocked: saved.discoveriesUnlocked || {},
      labProgress: saved.labProgress || {}, eventLog: saved.eventLog || [],
      labState: mergeLabState(saved.labState), schemaVersion: 3,
    };
  } catch { return freshProgress(); }
}

export function useProgress() {
  const [progress, setProgress] = useState(loadProgress);
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); }, [progress]);

  const setNickname = useCallback((nickname) => setProgress((prev) => ({ ...prev, nickname: nickname || 'Penjelajah' })), []);
  const recordEvent = useCallback((labId, action, payload = {}) => {
    setProgress((prev) => {
      const events = prev.eventLog || [];
      const last = events[events.length - 1];
      const now = Date.now();
      if (action === 'parameter_changed' && last?.labId === labId && last?.action === action && now - Date.parse(last.timestamp) < 450) {
        return { ...prev, eventLog: [...events.slice(0, -1), { timestamp: new Date(now).toISOString(), labId, action, payload }].slice(-1200) };
      }
      if (action === 'laboratory_opened' && last?.labId === labId && last?.action === action && now - Date.parse(last.timestamp) < 1500) return prev;
      return { ...prev, eventLog: [...events, { timestamp: new Date(now).toISOString(), labId, action, payload }].slice(-1200) };
    });
  }, []);
  const awardXP = useCallback((milestoneId, amount) => setProgress((prev) => (prev.xpMilestones || []).includes(milestoneId) ? prev : ({ ...prev, xp: prev.xp + amount, coins: (prev.coins || 0) + Math.floor(amount / 2), xpMilestones: [...(prev.xpMilestones || []), milestoneId] })), []);
  const updateLabProgress = useCallback((labId, status) => setProgress((prev) => ({ ...prev, labProgress: { ...prev.labProgress, [labId]: status }, laboratoriesVisited: (prev.laboratoriesVisited || []).includes(labId) ? prev.laboratoriesVisited : [...(prev.laboratoriesVisited || []), labId] })), []);
  const updateLabState = useCallback((labId, patchOrUpdater) => setProgress((prev) => { const current = prev.labState?.[labId] || {}; const next = typeof patchOrUpdater === 'function' ? patchOrUpdater(current) : { ...current, ...patchOrUpdater }; return { ...prev, labState: { ...prev.labState, [labId]: next } }; }), []);
  const unlockDiscovery = useCallback((labId, description) => setProgress((prev) => { const values = prev.discoveriesUnlocked?.[labId] || []; return values.includes(description) ? prev : { ...prev, discoveriesUnlocked: { ...prev.discoveriesUnlocked, [labId]: [...values, description] } }; }), []);
  const handleCompleteLab = useCallback((labId, badgeLabel) => setProgress((prev) => ({ ...prev, badges: (prev.badges || []).includes(badgeLabel) ? prev.badges : [...(prev.badges || []), badgeLabel], labProgress: { ...prev.labProgress, [labId]: 'Eksplorasi Selesai' } })), []);
  const exportProgressData = useCallback(() => { const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `mathverse-progress-${progress.nickname || 'siswa'}.json`; a.click(); URL.revokeObjectURL(url); }, [progress]);
  const handleReset = useCallback(() => { if (window.confirm('Yakin ingin mereset seluruh progres eksplorasi?')) { [STORAGE_KEY, ...LEGACY_KEYS].forEach((key) => localStorage.removeItem(key)); setProgress(freshProgress()); } }, []);
  return { progress, setProgress, setNickname, awardXP, updateLabProgress, updateLabState, unlockDiscovery, recordEvent, handleCompleteLab, exportProgressData, handleReset };
}
