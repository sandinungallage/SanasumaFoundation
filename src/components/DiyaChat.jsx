import React, { useEffect, useRef, useState } from 'react';
import {
  Brain,
  MessageCircle,
  Play,
  Plus,
  RotateCcw,
  Send,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Wind,
  X,
} from 'lucide-react';
import { GROUNDING_STEPS } from '../data/siteData';
import {
  askGeminiLive,
  diyaModel,
  generateLocalDiyaReply,
  loadCustomTraining,
  loadSessionGeminiKey,
  saveCustomTraining,
  saveSessionGeminiKey,
} from '../ai/diyaEngine';

const QUICK_PROMPTS = [
  'I feel stressed or overwhelmed',
  'Guide me through breathing',
  'How private is My well-being?',
  'Request a workshop for my school',
];

const MOOD_CHOICES = [
  { label: 'Good', icon: '🙂' },
  { label: 'Okay', icon: '😐' },
  { label: 'Stressed', icon: '😣' },
  { label: 'Sad', icon: '😔' },
  { label: 'Angry', icon: '😠' },
  { label: 'Tired', icon: '😴' },
  { label: 'Not sure', icon: '🤔' },
];

function InlineBreathingCard() {
  const [running, setRunning] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const phases = [
    { label: 'Breathe in gently (4s)', sec: 4 },
    { label: 'Hold softly (2s)', sec: 2 },
    { label: 'Breathe out slowly (6s)', sec: 6 },
  ];

  useEffect(() => {
    if (!running) return undefined;
    const t = setTimeout(() => {
      setPhaseIdx((i) => (i + 1) % phases.length);
    }, phases[phaseIdx].sec * 1000);
    return () => clearTimeout(t);
  }, [running, phaseIdx]);

  return (
    <div
      style={{
        marginTop: '0.6rem',
        padding: '0.75rem',
        borderRadius: 'var(--radius-sm)',
        background: 'var(--primary-soft)',
        border: '1px solid #c3ddd6',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
        <span style={{ fontWeight: 600, fontSize: '0.84rem', color: 'var(--primary)' }}>
          <Wind size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
          {running ? phases[phaseIdx].label : '4-2-6 Calm Breath'}
        </span>
        <button
          type="button"
          className="btn btn-sm btn-primary"
          style={{ padding: '0.25rem 0.65rem', fontSize: '0.76rem' }}
          onClick={() => setRunning((v) => !v)}
        >
          {running ? 'Pause' : 'Start'}
        </button>
      </div>
    </div>
  );
}

function InlineGroundingCard() {
  const [step, setStep] = useState(0);
  const current = GROUNDING_STEPS[step];

  return (
    <div
      style={{
        marginTop: '0.6rem',
        padding: '0.75rem',
        borderRadius: 'var(--radius-sm)',
        background: 'var(--surface-soft)',
        border: '1px solid var(--border)',
      }}
    >
      <strong style={{ display: 'block', fontSize: '0.84rem', color: 'var(--primary)' }}>
        {current.count} · {current.sense}
      </strong>
      <p style={{ fontSize: '0.82rem', margin: '0.2rem 0 0.55rem', color: 'var(--ink)' }}>
        {current.prompt}
      </p>
      <button
        type="button"
        className="btn btn-sm btn-outline"
        style={{ padding: '0.22rem 0.65rem', fontSize: '0.76rem' }}
        onClick={() => setStep((s) => (s + 1) % GROUNDING_STEPS.length)}
      >
        Next ({step + 1}/5) →
      </button>
    </div>
  );
}

export default function DiyaChat({
  onNavigate,
  onOpenEmergency,
  lang = 'en',
  firstName = '',
  latestMoodLabel = '',
}) {
  const [open, setOpen] = useState(false);
  const [showTrainer, setShowTrainer] = useState(false);
  const [customPairs, setCustomPairs] = useState(() => {
    const loaded = loadCustomTraining();
    diyaModel.rebuild(loaded);
    return loaded;
  });
  const [geminiKey, setGeminiKey] = useState(() => loadSessionGeminiKey());
  const [keyDraft, setKeyDraft] = useState(() => loadSessionGeminiKey());

  const [trainQ, setTrainQ] = useState('');
  const [trainA, setTrainA] = useState('');

  const buildWelcome = () => {
    const namePart = firstName ? ` ${firstName}` : '';
    return [
      {
        id: 'm1',
        from: 'diya',
        text: `Ayubowan / Vanakkam / Hello${namePart}. I’m Diya. How has your day been so far—how was your sleep, have you eaten, and how are study or work and rest going? You can answer in English, සිංහල, தமிழ், or a mix.`,
        followUps: ['Sleep was okay', 'I ate today', 'Study or work is a lot', 'I had some rest'],
        showMoodChoices: true,
      },
    ];
  };

  const [messages, setMessages] = useState(() => buildWelcome());
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, open, showTrainer]);

  const stats = diyaModel.getStats(customPairs);

  const sendMessage = async (text) => {
    const clean = text.trim();
    if (!clean || isTyping) return;

    const userMsg = { id: `u-${Date.now()}`, from: 'user', text: clean };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setIsTyping(true);

    const ctx = {
      lang,
      firstName,
      // Do not carry mood data from an earlier visit into this conversation.
      latestMood: null,
      customPairs,
    };

    try {
      let reply;
      if (geminiKey) {
        try {
          reply = await askGeminiLive({
            apiKey: geminiKey,
            history: nextHistory,
            userMessage: clean,
            context: ctx,
          });
        } catch {
          reply = generateLocalDiyaReply(clean, ctx);
        }
      } else {
        await new Promise((r) => setTimeout(r, 260));
        reply = generateLocalDiyaReply(clean, ctx);
      }

      const botMsg = {
        id: `d-${Date.now() + 1}`,
        from: 'diya',
        text: reply.text,
        action: reply.action,
        widget: reply.widget,
        followUps: reply.followUps,
        meta: reply.intentId,
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleAddTrainingPair = (e) => {
    e.preventDefault();
    if (!trainQ.trim() || !trainA.trim()) return;
    const next = [
      { id: `ct-${Date.now()}`, question: trainQ.trim(), answer: trainA.trim() },
      ...customPairs,
    ];
    setCustomPairs(next);
    saveCustomTraining(next);
    diyaModel.rebuild(next);
    setTrainQ('');
    setTrainA('');
  };

  const handleRemoveTrainingPair = (id) => {
    const next = customPairs.filter((p) => p.id !== id);
    setCustomPairs(next);
    saveCustomTraining(next);
    diyaModel.rebuild(next);
  };

  const handleSaveKey = () => {
    saveSessionGeminiKey(keyDraft);
    setGeminiKey(keyDraft.trim());
  };

  return (
    <>
      <button
        type="button"
        className="diya-fab"
        onClick={() => setOpen((v) => !v)}
        aria-label="Chat with Diya"
      >
        <MessageCircle size={19} />
        <span>Chat with Diya</span>
      </button>

      {open && (
        <div className="diya-drawer" role="dialog" aria-label="Chat with Diya">
          {/* Header */}
          <div
            style={{
              padding: '0.9rem 1.05rem',
              background: 'linear-gradient(135deg, var(--primary) 0%, #2a7872 100%)',
              color: '#ffffff',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={17} />
              <div>
                <strong style={{ display: 'block', fontSize: '0.95rem' }}>Chat with Diya</strong>
                <span style={{ fontSize: '0.72rem', opacity: 0.88 }}>
                  {geminiKey ? 'Gemini Live + Safety Guardrails' : `Trained NLP (${stats.utteranceCount} examples)`}
                </span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <button
                type="button"
                onClick={() => setShowTrainer((v) => !v)}
                aria-label="Train or configure Diya"
                title="Train Diya / AI settings"
                style={{
                  border: 'none',
                  background: showTrainer ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.16)',
                  color: '#fff',
                  borderRadius: 8,
                  padding: '0.32rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                }}
              >
                <SlidersHorizontal size={15} />
              </button>
              <button
                type="button"
                onClick={() => setMessages(buildWelcome())}
                aria-label="Reset conversation"
                title="Start fresh"
                style={{
                  border: 'none',
                  background: 'rgba(255,255,255,0.16)',
                  color: '#fff',
                  borderRadius: 8,
                  padding: '0.32rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                }}
              >
                <RotateCcw size={15} />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Chat with Diya"
                style={{
                  border: 'none',
                  background: 'rgba(255,255,255,0.16)',
                  color: '#fff',
                  borderRadius: 8,
                  padding: '0.32rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                }}
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {showTrainer ? (
            <div
              ref={scrollRef}
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '1rem',
                background: 'var(--bg)',
                display: 'grid',
                gap: '1rem',
                alignContent: 'start',
              }}
            >
              <div className="card" style={{ padding: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.35rem' }}>
                  <Brain size={16} color="var(--primary)" />
                  <strong style={{ fontSize: '0.92rem' }}>Diya Training Studio</strong>
                </div>
                <p style={{ fontSize: '0.8rem', marginBottom: '0.6rem' }}>
                  Trained locally across <strong>{stats.intentCount}</strong> well-being intents and{' '}
                  <strong>{stats.utteranceCount}</strong> EN / සිංහල / தமிழ் phrases, with
                  deterministic crisis escalation with unverified contact placeholders.
                </p>

                <form onSubmit={handleAddTrainingPair}>
                  <div className="form-group" style={{ marginBottom: '0.6rem' }}>
                    <label className="form-label" htmlFor="train-q" style={{ fontSize: '0.8rem' }}>
                      Add question / phrase
                    </label>
                    <input
                      id="train-q"
                      className="input"
                      style={{ padding: '0.48rem 0.7rem', fontSize: '0.85rem' }}
                      placeholder="e.g., Where are your workshops held?"
                      value={trainQ}
                      onChange={(e) => setTrainQ(e.target.value)}
                    />
                  </div>
                  <div className="form-group" style={{ marginBottom: '0.7rem' }}>
                    <label className="form-label" htmlFor="train-a" style={{ fontSize: '0.8rem' }}>
                      Trained Diya reply
                    </label>
                    <textarea
                      id="train-a"
                      className="textarea"
                      style={{ minHeight: 68, padding: '0.48rem 0.7rem', fontSize: '0.85rem' }}
                      placeholder="Write a warm, non-clinical answer..."
                      value={trainA}
                      onChange={(e) => setTrainA(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn btn-sm btn-primary">
                    <Plus size={14} /> Train phrase
                  </button>
                </form>

                {customPairs.length > 0 && (
                  <div style={{ marginTop: '0.85rem', display: 'grid', gap: '0.45rem' }}>
                    <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--ink-light)' }}>
                      Custom trained pairs ({customPairs.length})
                    </span>
                    {customPairs.map((pair) => (
                      <div
                        key={pair.id}
                        style={{
                          padding: '0.5rem 0.65rem',
                          borderRadius: 'var(--radius-sm)',
                          background: 'var(--surface-soft)',
                          border: '1px solid var(--border)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '0.5rem',
                          fontSize: '0.8rem',
                        }}
                      >
                        <div>
                          <strong style={{ display: 'block' }}>{pair.question}</strong>
                          <span style={{ color: 'var(--ink-muted)' }}>{pair.answer}</span>
                        </div>
                        <button
                          type="button"
                          className="btn btn-sm btn-ghost"
                          onClick={() => handleRemoveTrainingPair(pair.id)}
                          aria-label="Delete trained phrase"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="card" style={{ padding: '1rem' }}>
                <strong style={{ display: 'block', fontSize: '0.88rem', marginBottom: '0.25rem' }}>
                  Optional: Live Gemini API Mode
                </strong>
                <p style={{ fontSize: '0.78rem', marginBottom: '0.6rem' }}>
                  Paste a Gemini API key (kept only in sessionStorage for this tab) to route
                  non-crisis messages through Gemini 2.5 Flash. Leave empty for offline NLP.
                </p>
                <div style={{ display: 'flex', gap: '0.45rem' }}>
                  <input
                    type="password"
                    className="input"
                    style={{ padding: '0.45rem 0.7rem', fontSize: '0.82rem' }}
                    placeholder="AIza..."
                    value={keyDraft}
                    onChange={(e) => setKeyDraft(e.target.value)}
                  />
                  <button type="button" className="btn btn-sm btn-secondary" onClick={handleSaveKey}>
                    <Play size={12} /> Apply
                  </button>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => setShowTrainer(false)}
              >
                ← Back to chat
              </button>
            </div>
          ) : (
            <>
              <div
                ref={scrollRef}
                style={{
                  flex: 1,
                  overflowY: 'auto',
                  padding: '1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                  background: 'var(--bg)',
                }}
              >
                {messages.map((m, idx) => {
                  const isLastBot = m.from === 'diya' && idx === messages.length - 1;
                  return (
                    <div
                      key={m.id}
                      style={{
                        alignSelf: m.from === 'user' ? 'flex-end' : 'flex-start',
                        maxWidth: '88%',
                      }}
                    >
                      <div
                        style={{
                          padding: '0.72rem 0.92rem',
                          borderRadius: 'var(--radius-md)',
                          background: m.from === 'user' ? 'var(--primary)' : 'var(--surface)',
                          color: m.from === 'user' ? '#ffffff' : 'var(--ink)',
                          border: m.from === 'user' ? 'none' : '1px solid var(--border)',
                          fontSize: '0.88rem',
                          boxShadow: 'var(--shadow-sm)',
                        }}
                      >
                        <div>{m.text}</div>

                        {m.widget === 'breathing' && <InlineBreathingCard />}
                        {m.widget === 'grounding' && <InlineGroundingCard />}

                        {m.showMoodChoices && (
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.65rem' }}>
                            {MOOD_CHOICES.map((choice) => (
                              <button key={choice.label} type="button" className="tag-chip"
                                style={{ fontSize: '0.75rem', padding: '0.28rem 0.62rem' }}
                                onClick={() => sendMessage(`I feel ${choice.label.toLowerCase()}`)}>
                                {choice.icon} {choice.label}
                              </button>
                            ))}
                          </div>
                        )}

                        {m.action && (
                          <button
                            type="button"
                            className={`btn btn-sm ${
                              m.action.type === 'emergency' ? 'btn-urgent' : 'btn-secondary'
                            }`}
                            style={{ marginTop: '0.6rem' }}
                            onClick={() => {
                              if (m.action.type === 'emergency') {
                                onOpenEmergency();
                              } else if (m.action.hash) {
                                onNavigate(m.action.hash);
                                setOpen(false);
                              }
                            }}
                          >
                            {m.action.label} →
                          </button>
                        )}
                      </div>

                      {isLastBot && m.followUps && m.followUps.length > 0 && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.45rem' }}>
                          {m.followUps.map((chip) => (
                            <button
                              key={chip}
                              type="button"
                              className="tag-chip"
                              style={{ fontSize: '0.75rem', padding: '0.28rem 0.62rem' }}
                              onClick={() => sendMessage(chip)}
                            >
                              {chip}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}

                {isTyping && (
                  <div
                    style={{
                      alignSelf: 'flex-start',
                      padding: '0.55rem 0.85rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--surface)',
                      border: '1px solid var(--border)',
                      fontSize: '0.82rem',
                      color: 'var(--ink-light)',
                    }}
                  >
                    Diya is reflecting...
                  </div>
                )}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage(input);
                }}
                style={{
                  padding: '0.75rem',
                  borderTop: '1px solid var(--border)',
                  background: 'var(--surface)',
                  display: 'flex',
                  gap: '0.5rem',
                }}
              >
                <input
                  className="input"
                  placeholder="Write in English, සිංහල or தமிழ்..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  style={{ padding: '0.55rem 0.8rem' }}
                />
                <button
                  type="submit"
                  className="btn btn-sm btn-primary"
                  aria-label="Send message to Diya"
                  disabled={isTyping}
                >
                  <Send size={15} />
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </>
  );
}
