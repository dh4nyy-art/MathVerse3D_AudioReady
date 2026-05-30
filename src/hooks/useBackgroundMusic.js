import { useCallback, useEffect, useRef, useState } from 'react';

const AUDIO_SETTINGS_KEY = 'mathverse-audio-settings-v1';
const DEFAULT_TRACK = '/audio/mathverse-ambient-loop.mp3';
const DEFAULT_SETTINGS = {
  volume: 0.22,
  muted: false,
};

function loadAudioSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(AUDIO_SETTINGS_KEY) || 'null');
    return saved ? { ...DEFAULT_SETTINGS, ...saved } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

/**
 * Controls one looping background-music track for MathVerse.
 * Audio playback begins only after a user interaction, such as clicking
 * “Mulai Menjelajah”, to comply with browser autoplay restrictions.
 */
export function useBackgroundMusic(trackSrc = DEFAULT_TRACK) {
  const audioRef = useRef(null);
  const [settings, setSettings] = useState(loadAudioSettings);
  const [playbackState, setPlaybackState] = useState('idle'); // idle | playing | paused | blocked | error

  useEffect(() => {
    const audio = new Audio(trackSrc);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = settings.volume;
    audio.muted = settings.muted;
    audioRef.current = audio;

    const onPlaying = () => setPlaybackState('playing');
    const onPause = () => setPlaybackState((current) => (current === 'error' ? current : 'paused'));
    const onError = () => setPlaybackState('error');

    audio.addEventListener('playing', onPlaying);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('error', onError);

    return () => {
      audio.pause();
      audio.removeEventListener('playing', onPlaying);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('error', onError);
      audio.removeAttribute('src');
      audio.load();
      audioRef.current = null;
    };
    // The selected track should be initialized only when its file changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackSrc]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = settings.volume;
      audio.muted = settings.muted;
    }
    localStorage.setItem(AUDIO_SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);

  const startMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return false;
    try {
      await audio.play();
      setPlaybackState('playing');
      return true;
    } catch {
      setPlaybackState('blocked');
      return false;
    }
  }, []);

  const togglePlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    await startMusic();
  }, [startMusic]);

  const toggleMute = useCallback(() => {
    setSettings((previous) => ({ ...previous, muted: !previous.muted }));
  }, []);

  const changeVolume = useCallback((value) => {
    const volume = Math.min(1, Math.max(0, Number(value)));
    setSettings((previous) => ({ ...previous, volume, muted: volume === 0 ? true : previous.muted }));
  }, []);

  return {
    isPlaying: playbackState === 'playing',
    playbackState,
    muted: settings.muted,
    volume: settings.volume,
    startMusic,
    togglePlayback,
    toggleMute,
    changeVolume,
  };
}
