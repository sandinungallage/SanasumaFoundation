import React, { useEffect, useState } from 'react';
import {
  Check,
  Droplets,
  Moon,
  Pause,
  Play,
  RefreshCw,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
  Wind,
} from 'lucide-react';
import { GROUNDING_STEPS, KIND_THOUGHTS } from '../data/siteData';
import { soundEngine } from '../utils/soundEngine';

const BREATH_PHASES = [
  { key: 'inhale', label: 'Breathe in', seconds: 4 },
  { key: 'hold', label: 'Hold gently', seconds: 2 },
  { key: 'exhale', label: 'Breathe out', seconds: 6 },
];

const SOUND_TRACKS = [
  { id: 'rain', label: 'Soft Rain', desc: 'Gentle patter on leaves' },
  { id: 'waves', label: 'Ocean Waves', desc: 'Slow evening tide' },
  { id: 'breeze', label: 'Forest Breeze', desc: 'Quiet air through trees' },
  { id: 'bowl', label: 'Warm Singing Bowl', desc: 'Soft harmonic hum' },
];

export default function MindPlayPage({ onOpenEmergency }) {
  const [breathingActive, setBreathingActive] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [duskMode, setDuskMode] = useState(false);

  const [activeSounds, setActiveSounds] = useState({});
  const [volume, setVolume] = useState(0.45);

  const [groundingIdx, setGroundingIdx] = useState(0);
  const [thoughtIdx, setThoughtIdx] = useState(0);

  const [ripples, setRipples] = useState([]);
  const [floatingThoughts, setFloatingThoughts] = useState([]);
  const [letGoNote, setLetGoNote] = useState('');

  useEffect(() => {
    if (!breathingActive) return undefined;

    const currentPhase = BREATH_PHASES[phaseIndex];
    const phaseTimer = setTimeout(() => {
      setPhaseIndex((prev) => (prev + 1) % BREATH_PHASES.length);
    }, currentPhase.seconds * 1000);

    return () => clearTimeout(phaseTimer);
  }, [breathingActive, phaseIndex]);

  useEffect(() => {
    if (!breathingActive) return undefined;
    const interval = setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [breathingActive]);

  useEffect(() => {
    return () => {
      soundEngine.stopAll();
    };
  }, []);

  const toggleSound = (id) => {
    setActiveSounds((prev) => {
      const nextOn = !prev[id];
      if (nextOn) {
        soundEngine.setVolume(volume);
        soundEngine.startSound(id);
      } else {
        soundEngine.stopSound(id);
      }
      return { ...prev, [id]: nextOn };
    });
  };

  const handleVolumeChange = (val) => {
    setVolume(val);
    soundEngine.setVolume(val);
  };

  const handleStopAllSounds = () => {
    soundEngine.stopAll();
    setActiveSounds({});
  };

  const currentPhase = breathingActive ? BREATH_PHASES[phaseIndex] : null;
  const remainingSuggested = Math.max(0, 180 - elapsedSec);
  const formatClock = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const handlePondClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = `rip-${Date.now()}-${Math.random()}`;
    setRipples((prev) => [...prev.slice(-10), { id, x, y }]);
    if (letGoNote.trim()) {
      setFloatingThoughts((prev) => [
        ...prev.slice(-4),
        { id: `th-${Date.now()}`, x, y, text: letGoNote.trim() },
      ]);
      setLetGoNote('');
    }
  };

  const anySoundPlaying = Object.values(activeSounds).some(Boolean);

  return (
    <div id="mindplay">
      <section className="hero" style={{ paddingBottom: '2.5rem' }}>
        <div className="container">
          <span className="eyebrow">MindPlay</span>
          <h1>
            A gentle place to <span className="serif-italic">pause</span>
          </h1>
          <p style={{ maxWidth: '60ch', fontSize: '1.05rem' }}>
            Short, calm activities for a mental break. Play for a minute or an hour. Nothing is
            timed, scored or lost.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span className="badge badge-primary">
              <Check size={13} /> No scores
            </span>
            <span className="badge badge-primary">
              <Check size={13} /> No streaks
            </span>
            <span className="badge badge-primary">
              <Check size={13} /> Sound off by default
            </span>
            <span className="badge badge-primary">
              <Check size={13} /> Leave any time
            </span>
          </div>
        </div>
      </section>

      {/* Breathing bubble & Sound escape */}
      <section className="section section-soft" style={{ paddingTop: '2.5rem' }}>
        <div className="container">
          <div className="grid grid-2" style={{ gap: '1.75rem', alignItems: 'start' }}>
            {/* Breathing bubble */}
            <div className="card" style={{ padding: '1.85rem' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '0.35rem',
                }}
              >
                <h2 style={{ marginBottom: 0 }}>Breathing bubble</h2>
                <button
                  type="button"
                  className="btn btn-sm btn-outline"
                  onClick={() => setDuskMode((v) => !v)}
                  title="Dim breathing backdrop for tired eyes"
                >
                  {duskMode ? <Sun size={14} /> : <Moon size={14} />}
                  {duskMode ? 'Daylight' : 'Soft dusk'}
                </button>
              </div>
              <p>
                Breathe in as the bubble grows, and out as it softens. Stop at any moment.
              </p>

              <div className={`breathing-stage ${duskMode ? 'dusk' : ''}`} style={{ marginBottom: '1.15rem' }}>
                <div className={`bubble-halo ${breathingActive ? '' : 'idle'}`}>
                  <div className={`bubble-ring ${currentPhase ? currentPhase.key : ''}`}>
                    <div className="bubble-core">
                      <strong style={{ fontSize: '1.12rem' }}>
                        {currentPhase ? currentPhase.label : 'Ready'}
                      </strong>
                      <span style={{ fontSize: '0.88rem', opacity: 0.9 }}>
                        {formatClock(remainingSuggested)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.75rem',
                  flexWrap: 'wrap',
                  marginBottom: '0.75rem',
                }}
              >
                <div style={{ display: 'flex', gap: '0.6rem' }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setBreathingActive((v) => !v)}
                  >
                    {breathingActive ? <Pause size={16} /> : <Play size={16} />}
                    {breathingActive ? 'Pause' : 'Start breathing'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => {
                      setBreathingActive(false);
                      setPhaseIndex(0);
                      setElapsedSec(0);
                    }}
                  >
                    <RefreshCw size={15} /> Reset
                  </button>
                </div>
              </div>

              <p style={{ fontSize: '0.82rem', color: 'var(--ink-light)', marginBottom: 0 }}>
                Suggested break: about 3 minutes. You can leave at any time.
              </p>
            </div>

            {/* Sound escape */}
            <div className="card" style={{ padding: '1.85rem' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <h2 style={{ marginBottom: '0.35rem' }}>Sound escape</h2>
                {anySoundPlaying && (
                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={handleStopAllSounds}
                  >
                    <VolumeX size={14} /> Mute all
                  </button>
                )}
              </div>
              <p>Soft sounds to settle into. Sound is off until you choose to play.</p>

              <div style={{ display: 'grid', gap: '0.65rem', marginBottom: '1.25rem' }}>
                {SOUND_TRACKS.map((track) => {
                  const isOn = Boolean(activeSounds[track.id]);
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => toggleSound(track.id)}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0.9rem 1.05rem',
                        borderRadius: 'var(--radius-md)',
                        border: `1.5px solid ${isOn ? 'var(--primary)' : 'var(--border)'}`,
                        background: isOn ? 'var(--primary-soft)' : 'var(--surface-soft)',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'all 0.16s ease',
                      }}
                    >
                      <div>
                        <strong style={{ display: 'block', color: 'var(--ink)' }}>
                          {track.label}
                        </strong>
                        <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                          {track.desc}
                        </span>
                      </div>
                      <span className={`badge ${isOn ? 'badge-primary' : ''}`}>
                        {isOn ? (
                          <span className="eq-bars" aria-hidden="true">
                            <span />
                            <span />
                            <span />
                          </span>
                        ) : (
                          <Play size={13} />
                        )}
                        {isOn ? 'Playing' : 'Off'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="form-group" style={{ marginBottom: '0.75rem' }}>
                <label className="form-label" htmlFor="sound-volume">
                  <Volume2 size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                  Volume ({Math.round(volume * 100)}%)
                </label>
                <input
                  id="sound-volume"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={(e) => handleVolumeChange(Number(e.target.value))}
                  style={{ accentColor: 'var(--primary)' }}
                />
              </div>

              <p style={{ fontSize: '0.82rem', color: 'var(--ink-light)', marginBottom: 0 }}>
                These sounds are made on your device and need no internet.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* All activities */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Calm breaks</span>
            <h2>All activities</h2>
          </div>

          <div className="grid grid-3" style={{ gap: '1.5rem' }}>
            {/* 5-4-3-2-1 Grounding */}
            <div className="card">
              <span className="badge badge-primary" style={{ marginBottom: '0.75rem' }}>
                <Wind size={13} /> Sensory Grounding
              </span>
              <h3>5-4-3-2-1 Grounding</h3>
              <div
                style={{
                  padding: '1.15rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--surface-soft)',
                  border: '1px solid var(--border)',
                  marginBottom: '1rem',
                  minHeight: 130,
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.45rem',
                    color: 'var(--primary)',
                    marginBottom: '0.35rem',
                  }}
                >
                  {GROUNDING_STEPS[groundingIdx].count} · {GROUNDING_STEPS[groundingIdx].sense}
                </div>
                <p style={{ marginBottom: 0, color: 'var(--ink)' }}>
                  {GROUNDING_STEPS[groundingIdx].prompt}
                </p>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button
                  type="button"
                  className="btn btn-sm btn-outline"
                  onClick={() => setGroundingIdx((i) => (i + 1) % GROUNDING_STEPS.length)}
                >
                  Next step →
                </button>
                <span style={{ fontSize: '0.8rem', color: 'var(--ink-light)' }}>
                  {groundingIdx + 1} of {GROUNDING_STEPS.length}
                </span>
              </div>
            </div>

            {/* Quiet Ripple Pond */}
            <div className="card">
              <span className="badge badge-primary" style={{ marginBottom: '0.75rem' }}>
                <Droplets size={13} /> Interactive Water
              </span>
              <h3>Quiet Ripple Pond</h3>
              <p style={{ fontSize: '0.86rem' }}>
                Tap the water to send a slow ripple. Optional: type a worry and tap the pond to
                watch it gently fade.
              </p>
              <input
                className="input"
                placeholder="Optional thought to set down..."
                value={letGoNote}
                onChange={(e) => setLetGoNote(e.target.value)}
                style={{ marginBottom: '0.7rem', padding: '0.52rem 0.78rem' }}
              />
              <div
                className="ripple-pond"
                role="button"
                tabIndex={0}
                aria-label="Tap to create a calm water ripple"
                onClick={handlePondClick}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setRipples((prev) => [
                      ...prev.slice(-10),
                      { id: `rip-${Date.now()}`, x: 140, y: 110 },
                    ]);
                  }
                }}
              >
                {ripples.map((r) => (
                  <span key={r.id} className="pond-ripple" style={{ left: r.x, top: r.y }} />
                ))}
                {floatingThoughts.map((ft) => (
                  <span
                    key={ft.id}
                    className="pond-floating-thought"
                    style={{ left: ft.x, top: ft.y }}
                  >
                    {ft.text}
                  </span>
                ))}
                <span
                  style={{
                    position: 'absolute',
                    bottom: 10,
                    left: 12,
                    fontSize: '0.78rem',
                    color: 'var(--primary)',
                    opacity: 0.78,
                  }}
                >
                  Tap anywhere on the water
                </span>
              </div>
            </div>

            {/* Kind Thought Cards */}
            <div
              className="card"
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
            >
              <div>
                <span className="badge badge-primary" style={{ marginBottom: '0.75rem' }}>
                  <Sparkles size={13} /> Gentle Reminder
                </span>
                <h3>Kind thought cards</h3>
                <div
                  style={{
                    padding: '1.35rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'linear-gradient(145deg, #f6f1e7 0%, #efe9dc 100%)',
                    border: '1px solid var(--border)',
                    minHeight: 155,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <p
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.12rem',
                      fontStyle: 'italic',
                      color: 'var(--ink)',
                      marginBottom: 0,
                    }}
                  >
                    &ldquo;{KIND_THOUGHTS[thoughtIdx]}&rdquo;
                  </p>
                </div>
              </div>
              <div
                style={{
                  marginTop: '1rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <button
                  type="button"
                  className="btn btn-sm btn-secondary"
                  onClick={() => setThoughtIdx((i) => (i + 1) % KIND_THOUGHTS.length)}
                >
                  Another card →
                </button>
                <span style={{ fontSize: '0.8rem', color: 'var(--ink-light)' }}>
                  {thoughtIdx + 1} / {KIND_THOUGHTS.length}
                </span>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div
            className="card"
            style={{
              marginTop: '2rem',
              background: 'var(--surface-soft)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              flexWrap: 'wrap',
            }}
          >
            <p style={{ margin: 0, fontSize: '0.9rem' }}>
              Mind Play is for relaxation. It is not a treatment for any condition. If you feel
              unsafe, use the Need help now? button.
            </p>
            <button type="button" className="btn btn-sm btn-urgent" onClick={onOpenEmergency}>
              Need help now?
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
