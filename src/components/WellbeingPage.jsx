import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Calendar,
  CheckCircle2,
  Circle,
  Edit3,
  Lock,
  Plus,
  Shield,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { CONTEXT_TAGS, MOODS } from '../data/siteData';

function getGreeting(firstName) {
  const hour = new Date().getHours();
  const base = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  return firstName ? `${base}, ${firstName}` : base;
}

function getLast7Days() {
  const days = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString(undefined, { weekday: 'short' });
    days.push({ key, label });
  }
  return days;
}

export default function WellbeingPage({
  activeTab,
  onSelectTab,
  checkins,
  onAddCheckin,
  onDeleteCheckin,
  journal,
  onSaveJournalEntry,
  onDeleteJournalEntry,
  goals,
  onToggleGoal,
  onAddGoal,
  onDeleteGoal,
  onClearAllData,
  profile,
  onNavigate,
  onOpenEmergency,
  showToast,
}) {
  // Check-in form state
  const [selectedMood, setSelectedMood] = useState(null);
  const [intensity, setIntensity] = useState(3);
  const [selectedTags, setSelectedTags] = useState([]);
  const [note, setNote] = useState('');
  const [skippedToday, setSkippedToday] = useState(false);

  // Journal form state
  const [entryTitle, setEntryTitle] = useState('');
  const [entryBody, setEntryBody] = useState('');
  const [editingEntryId, setEditingEntryId] = useState(null);

  // Add goal modal
  const [goalModalOpen, setGoalModalOpen] = useState(false);
  const [newGoalText, setNewGoalText] = useState('');

  // Two-tap delete confirmation
  const [confirmDeleteStep, setConfirmDeleteStep] = useState(false);

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSaveCheckin = (e) => {
    e.preventDefault();
    if (!selectedMood) {
      showToast('Choose how you are feeling first, or skip for today.');
      return;
    }
    onAddCheckin({
      id: `chk-${Date.now()}`,
      date: new Date().toISOString(),
      moodId: selectedMood.id,
      intensity,
      tags: selectedTags,
      note: note.trim(),
    });
    setNote('');
    setSelectedTags([]);
    setSkippedToday(false);
    showToast('Check-in saved privately on this device.');
  };

  const handleSkipToday = (e) => {
    e.preventDefault();
    setSkippedToday(true);
    showToast('No problem at all. You can check in whenever you feel like it.');
  };

  const latestCheckin = checkins[0] || null;
  const activeMoodObj =
    selectedMood ||
    (latestCheckin ? MOODS.find((m) => m.id === latestCheckin.moodId) : null) ||
    MOODS[0];

  const weekData = useMemo(() => {
    const days = getLast7Days();
    return days.map((d) => {
      const match = checkins.find((c) => c.date.slice(0, 10) === d.key);
      const mood = match ? MOODS.find((m) => m.id === match.moodId) : null;
      return { ...d, mood, checkin: match };
    });
  }, [checkins]);

  const handleJournalSubmit = (e) => {
    e.preventDefault();
    if (!entryBody.trim()) {
      showToast('Write a few words before saving your journal entry.');
      return;
    }
    onSaveJournalEntry({
      id: editingEntryId || `jrn-${Date.now()}`,
      title: entryTitle.trim(),
      body: entryBody.trim(),
      updatedAt: new Date().toISOString(),
    });
    setEntryTitle('');
    setEntryBody('');
    setEditingEntryId(null);
    showToast('Journal entry saved privately.');
  };

  const handleGoalSubmit = (e) => {
    e.preventDefault();
    if (!newGoalText.trim()) return;
    onAddGoal(newGoalText.trim());
    setNewGoalText('');
    setGoalModalOpen(false);
    showToast('Gentle goal added.');
  };

  const handleDeleteAllTap = () => {
    if (!confirmDeleteStep) {
      setConfirmDeleteStep(true);
      return;
    }
    onClearAllData();
    setConfirmDeleteStep(false);
    showToast('All your local well-being information has been deleted.');
  };

  return (
    <div id="wellbeing">
      {/* Intro Hero */}
      <section className="hero" style={{ paddingBottom: '2.5rem' }}>
        <div className="container">
          <span className="eyebrow">Your personal well-being space</span>
          <h1>Your Well-being Journey Starts Here.</h1>
          <p style={{ maxWidth: '64ch', fontSize: '1.05rem' }}>
            Take a moment for yourself. Reflect on how you feel, understand your emotions, track
            your progress and build healthier everyday habits with your personal well-being space. A
            well-being space to reflect, one day at a time.
          </p>

          <div className="grid grid-4" style={{ marginTop: '1.5rem' }}>
            <div className="card">
              <strong style={{ display: 'block', marginBottom: '0.3rem', color: 'var(--primary)' }}>
                Your Space. Stored Locally.
              </strong>
              <p style={{ fontSize: '0.88rem', marginBottom: 0 }}>
                Your personal mood records, journal entries and well-being goals are stored locally.
                you can access your personal dashboard.
              </p>
            </div>
            <div className="card">
              <strong style={{ display: 'block', marginBottom: '0.3rem', color: 'var(--primary)' }}>
                Understand Yourself
              </strong>
              <p style={{ fontSize: '0.88rem', marginBottom: 0 }}>
                Reflect on your emotions and recognise your daily feelings.
              </p>
            </div>
            <div className="card">
              <strong style={{ display: 'block', marginBottom: '0.3rem', color: 'var(--primary)' }}>
                Track Your Progress
              </strong>
              <p style={{ fontSize: '0.88rem', marginBottom: 0 }}>
                Explore your mood history and personal well-being journey.
              </p>
            </div>
            <div className="card">
              <strong style={{ display: 'block', marginBottom: '0.3rem', color: 'var(--primary)' }}>
                Build Healthy Habits
              </strong>
              <p style={{ fontSize: '0.88rem', marginBottom: 0 }}>
                Set gentle goals and discover activities that support your well-being.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Workspace */}
      <section className="section section-soft" style={{ paddingTop: '2.5rem' }}>
        <div className="container">
          {/* Sub-navigation */}
          <div className="tab-bar" role="tablist" aria-label="My well-being sections">
            {[
              { id: 'today', label: 'Today', hash: '#wellbeing' },
              { id: 'history', label: 'Mood history', hash: '#wellbeing-history' },
              { id: 'journal', label: 'Journal', hash: '#wellbeing-journal' },
              { id: 'goals', label: 'My goals', hash: '#wellbeing-goals' },
              { id: 'privacy', label: 'Privacy settings', hash: '#wellbeing-privacy' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => onSelectTab(tab.id, tab.hash)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Privacy Guarantee Banner */}
          <div
            className="card"
            style={{
              background: 'var(--primary-soft)',
              borderColor: '#c3ddd6',
              display: 'flex',
              alignItems: 'center',
              gap: '0.85rem',
              padding: '0.95rem 1.25rem',
              marginBottom: '1.75rem',
            }}
          >
            <Lock size={19} color="var(--primary)" style={{ flexShrink: 0 }} />
            <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--primary)' }}>
              <strong>Stored in this browser</strong> — Your moods and notes are on this device. Anyone using this browser profile may access them. Your
              employer or school never sees them.
            </p>
          </div>

          {/* TAB: TODAY */}
          {activeTab === 'today' && (
            <div className="grid grid-2" style={{ alignItems: 'start', gap: '1.75rem' }}>
              <div className="card" style={{ padding: '1.75rem' }}>
                <h2 style={{ marginBottom: '0.25rem' }}>{getGreeting(profile.firstName)}</h2>
                <p style={{ marginBottom: '1.35rem' }}>
                  Take your time. There are no right or wrong answers, and you can skip anything you
                  like.
                </p>

                {skippedToday ? (
                  <div
                    style={{
                      padding: '1.25rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--surface-soft)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <p style={{ marginBottom: '0.75rem', color: 'var(--ink)' }}>
                      You chose to skip checking in for now. Take your day gently.
                    </p>
                    <button
                      type="button"
                      className="btn btn-sm btn-secondary"
                      onClick={() => setSkippedToday(false)}
                    >
                      Check in anyway
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSaveCheckin}>
                    <h3 style={{ fontSize: '1.15rem', marginBottom: '0.2rem' }}>
                      How are you feeling right now?
                    </h3>
                    <p style={{ fontSize: '0.86rem', marginBottom: '0.85rem' }}>
                      Choose the one that fits best.
                    </p>

                    <div className="mood-grid" style={{ marginBottom: '1.35rem' }}>
                      {MOODS.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          className={`mood-chip ${selectedMood?.id === m.id ? 'selected' : ''}`}
                          onClick={() => setSelectedMood(m)}
                        >
                          <span style={{ fontSize: '1.35rem' }} aria-hidden="true">
                            {m.emoji}
                          </span>
                          <span>{m.label}</span>
                        </button>
                      ))}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="intensity-range">
                        How strong does it feel? (optional)
                      </label>
                      <input
                        id="intensity-range"
                        type="range"
                        min="1"
                        max="5"
                        value={intensity}
                        onChange={(e) => setIntensity(Number(e.target.value))}
                        style={{ accentColor: 'var(--primary)' }}
                      />
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '0.8rem',
                          color: 'var(--ink-light)',
                        }}
                      >
                        <span>A little</span>
                        <span>Moderate ({intensity}/5)</span>
                        <span>A lot</span>
                      </div>
                    </div>

                    <div className="form-group">
                      <span className="form-label">What is it linked to? (optional)</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                        {CONTEXT_TAGS.map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            className={`tag-chip ${selectedTags.includes(tag) ? 'selected' : ''}`}
                            onClick={() => toggleTag(tag)}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="private-note">
                        Add a private note (optional)
                      </label>
                      <textarea
                        id="private-note"
                        className="textarea"
                        placeholder="Write freely—no one else can read this."
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                      />
                      <span className="form-hint">
                        Stored in this browser. You can edit or delete it any time.
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                      <button type="submit" className="btn btn-primary">
                        Save check-in
                      </button>
                      <a
                        href="#wellbeing"
                        onClick={handleSkipToday}
                        style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--ink-muted)' }}
                      >
                        Skip for today
                      </a>
                    </div>
                  </form>
                )}
              </div>

              {/* Right Column: Your week + Gentle goals + Suggestions */}
              <div style={{ display: 'grid', gap: '1.35rem' }}>
                {/* Your week */}
                <div className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                    <h3 style={{ marginBottom: 0 }}>Your week</h3>
                    <span className="badge badge-primary">7-day reflection</span>
                  </div>
                  <p style={{ fontSize: '0.84rem', marginBottom: '1rem' }}>
                    This is a reflection of the moods you choose to record. It is not a clinical
                    result.
                  </p>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(7, 1fr)',
                      gap: '0.45rem',
                      alignItems: 'end',
                      padding: '1rem 0.65rem 0.75rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--surface-soft)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    {weekData.map((day, idx) => {
                      const height = day.mood ? day.mood.level * 18 + 16 : 14;
                      const isToday = idx === weekData.length - 1;
                      return (
                        <div
                          key={day.key}
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '0.35rem',
                          }}
                          title={day.mood ? `${day.label}: ${day.mood.label}` : `${day.label}: No entry`}
                        >
                          <span style={{ fontSize: '1.02rem', minHeight: 22 }}>
                            {day.mood ? day.mood.emoji : '·'}
                          </span>
                          <div
                            style={{
                              width: '100%',
                              maxWidth: 32,
                              height,
                              borderRadius: 9,
                              background: day.mood ? day.mood.color : 'var(--border-strong)',
                              opacity: day.mood ? 0.9 : 0.35,
                              transition: 'height 0.3s ease',
                            }}
                          />
                          <span
                            style={{
                              fontSize: '0.74rem',
                              fontWeight: isToday ? 700 : 500,
                              color: isToday ? 'var(--primary)' : 'var(--ink-light)',
                            }}
                          >
                            {isToday ? 'Today' : day.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Gentle goals preview */}
                <div className="card">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.8rem',
                      gap: '0.5rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <h3 style={{ marginBottom: 0 }}>Gentle goals</h3>
                      <span className="badge">
                        {goals.filter((g) => g.done).length}/{goals.length}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm btn-secondary"
                      onClick={() => setGoalModalOpen(true)}
                    >
                      <Plus size={14} /> Add a goal
                    </button>
                  </div>
                  <div style={{ display: 'grid', gap: '0.55rem' }}>
                    {goals.slice(0, 4).map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => onToggleGoal(g.id)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.6rem',
                          padding: '0.6rem 0.75rem',
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid var(--border)',
                          background: g.done ? 'var(--success-soft)' : 'var(--surface)',
                          cursor: 'pointer',
                          textAlign: 'left',
                          color: 'var(--ink)',
                        }}
                      >
                        {g.done ? (
                          <CheckCircle2 size={18} color="var(--success)" />
                        ) : (
                          <Circle size={18} color="var(--ink-light)" />
                        )}
                        <span
                          style={{
                            textDecoration: g.done ? 'line-through' : 'none',
                            opacity: g.done ? 0.72 : 1,
                            fontSize: '0.9rem',
                          }}
                        >
                          {g.text}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Small things you might like */}
                <div className="card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.25rem' }}>
                    <Sparkles size={17} color="var(--primary)" />
                    <h3 style={{ marginBottom: 0 }}>Small things you might like</h3>
                  </div>
                  <p style={{ fontSize: '0.84rem', marginBottom: '0.9rem' }}>
                    Chosen from how you said you feel ({activeMoodObj.label}), never from a
                    diagnosis.
                  </p>
                  <div style={{ display: 'grid', gap: '0.7rem' }}>
                    {activeMoodObj.suggestions.map((sug) => (
                      <div
                        key={sug.title}
                        style={{
                          padding: '0.9rem',
                          borderRadius: 'var(--radius-sm)',
                          background: 'var(--surface-soft)',
                          border: '1px solid var(--border)',
                        }}
                      >
                        <strong style={{ display: 'block', fontSize: '0.94rem', color: 'var(--ink)' }}>
                          {sug.title}
                        </strong>
                        <p style={{ fontSize: '0.84rem', margin: '0.2rem 0 0.55rem' }}>{sug.desc}</p>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline"
                          onClick={() =>
                            sug.target === 'EMERGENCY'
                              ? onOpenEmergency()
                              : onNavigate(sug.target)
                          }
                        >
                          {sug.actionLabel} →
                        </button>
                      </div>
                    ))}
                  </div>
                  <p style={{ fontSize: '0.78rem', color: 'var(--ink-light)', marginTop: '0.85rem', marginBottom: 0 }}>
                    Suggestions are optional. They are for relaxation and self-care, not treatment or
                    medical advice.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB: MOOD HISTORY */}
          {activeTab === 'history' && (
            <div className="card" style={{ padding: '1.75rem' }}>
              <h2>Mood history</h2>
              <p>
                A gentle look back at the moods you chose to record. It is not a clinical result.
              </p>

              <h3 style={{ marginTop: '1.5rem' }}>Your check-ins</h3>
              {checkins.length === 0 ? (
                <div
                  style={{
                    padding: '2rem',
                    textAlign: 'center',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--surface-soft)',
                    border: '1px dashed var(--border-strong)',
                  }}
                >
                  <Calendar size={26} color="var(--ink-light)" style={{ marginBottom: '0.5rem' }} />
                  <p style={{ marginBottom: '0.75rem' }}>
                    You haven&apos;t saved a check-in yet. Whenever you&apos;re ready, start from
                    Today.
                  </p>
                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    onClick={() => onSelectTab('today', '#wellbeing')}
                  >
                    Go to Today
                  </button>
                </div>
              ) : (
                <div style={{ display: 'grid', gap: '0.85rem' }}>
                  {checkins.map((item) => {
                    const mood = MOODS.find((m) => m.id === item.moodId) || MOODS[0];
                    return (
                      <div
                        key={item.id}
                        style={{
                          padding: '1rem 1.15rem',
                          borderRadius: 'var(--radius-md)',
                          border: '1px solid var(--border)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                          gap: '1rem',
                        }}
                      >
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
                            <span style={{ fontSize: '1.2rem' }}>{mood.emoji}</span>
                            <strong>{mood.label}</strong>
                            <span className="badge">Intensity {item.intensity}/5</span>
                            <span style={{ fontSize: '0.82rem', color: 'var(--ink-light)' }}>
                              {new Date(item.date).toLocaleString()}
                            </span>
                          </div>
                          {item.tags && item.tags.length > 0 && (
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.5rem' }}>
                              {item.tags.map((t) => (
                                <span key={t} className="badge badge-primary">
                                  {t}
                                </span>
                              ))}
                            </div>
                          )}
                          {item.note && (
                            <p style={{ marginTop: '0.55rem', marginBottom: 0, color: 'var(--ink)' }}>
                              {item.note}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          className="btn btn-sm btn-ghost"
                          onClick={() => onDeleteCheckin(item.id)}
                          aria-label="Delete check-in"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB: JOURNAL */}
          {activeTab === 'journal' && (
            <div className="grid grid-2" style={{ alignItems: 'start', gap: '1.75rem' }}>
              <div className="card" style={{ padding: '1.75rem' }}>
                <h2>Journal</h2>
                <p>A private space for your thoughts. Stored in this browser.</p>
                <form onSubmit={handleJournalSubmit}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="journal-title">
                      Title (optional)
                    </label>
                    <input
                      id="journal-title"
                      className="input"
                      placeholder="Give this thought a title, or leave blank"
                      value={entryTitle}
                      onChange={(e) => setEntryTitle(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="journal-body">
                      Your entry
                    </label>
                    <textarea
                      id="journal-body"
                      className="textarea"
                      style={{ minHeight: 160 }}
                      placeholder="What is on your mind today?"
                      value={entryBody}
                      onChange={(e) => setEntryBody(e.target.value)}
                    />
                  </div>
                  <div style={{ display: 'flex', gap: '0.65rem' }}>
                    <button type="submit" className="btn btn-primary">
                      {editingEntryId ? 'Update entry' : 'Save entry'}
                    </button>
                    {editingEntryId && (
                      <button
                        type="button"
                        className="btn btn-outline"
                        onClick={() => {
                          setEditingEntryId(null);
                          setEntryTitle('');
                          setEntryBody('');
                        }}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </div>

              <div className="card" style={{ padding: '1.75rem' }}>
                <h3>Your entries</h3>
                {journal.length === 0 ? (
                  <div
                    style={{
                      padding: '1.75rem',
                      textAlign: 'center',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--surface-soft)',
                      border: '1px dashed var(--border-strong)',
                    }}
                  >
                    <BookOpen size={24} color="var(--ink-light)" style={{ marginBottom: '0.45rem' }} />
                    <p style={{ marginBottom: 0 }}>
                      Your entries appear here, stored privately on this device.
                    </p>
                  </div>
                ) : (
                  <div style={{ display: 'grid', gap: '0.85rem' }}>
                    {journal.map((entry) => (
                      <div
                        key={entry.id}
                        style={{
                          padding: '1rem',
                          borderRadius: 'var(--radius-md)',
                          border: '1px solid var(--border)',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                          <strong>{entry.title || 'Untitled note'}</strong>
                          <div style={{ display: 'flex', gap: '0.25rem' }}>
                            <button
                              type="button"
                              className="btn btn-sm btn-ghost"
                              onClick={() => {
                                setEditingEntryId(entry.id);
                                setEntryTitle(entry.title || '');
                                setEntryBody(entry.body);
                              }}
                              aria-label="Edit entry"
                            >
                              <Edit3 size={14} />
                            </button>
                            <button
                              type="button"
                              className="btn btn-sm btn-ghost"
                              onClick={() => onDeleteJournalEntry(entry.id)}
                              aria-label="Delete entry"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                        <span style={{ fontSize: '0.78rem', color: 'var(--ink-light)' }}>
                          {new Date(entry.updatedAt).toLocaleString()}
                        </span>
                        <p style={{ marginTop: '0.5rem', marginBottom: 0, whiteSpace: 'pre-wrap' }}>
                          {entry.body}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB: MY GOALS */}
          {activeTab === 'goals' && (
            <div className="card" style={{ padding: '1.75rem' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '1rem',
                  flexWrap: 'wrap',
                  marginBottom: '1.25rem',
                }}
              >
                <div>
                  <h2>My goals</h2>
                  <p style={{ marginBottom: 0 }}>
                    Small, kind goals. Tick them off whenever you are ready. There is no pressure
                    and no deadline.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setGoalModalOpen(true)}
                >
                  <Plus size={16} /> Add a goal
                </button>
              </div>

              <div style={{ display: 'grid', gap: '0.7rem' }}>
                {goals.map((g) => (
                  <div
                    key={g.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                      padding: '0.85rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border)',
                      background: g.done ? 'var(--success-soft)' : 'var(--surface)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => onToggleGoal(g.id)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.7rem',
                        border: 'none',
                        background: 'transparent',
                        cursor: 'pointer',
                        textAlign: 'left',
                        flex: 1,
                        color: 'var(--ink)',
                      }}
                    >
                      {g.done ? (
                        <CheckCircle2 size={20} color="var(--success)" />
                      ) : (
                        <Circle size={20} color="var(--ink-light)" />
                      )}
                      <span
                        style={{
                          textDecoration: g.done ? 'line-through' : 'none',
                          opacity: g.done ? 0.72 : 1,
                        }}
                      >
                        {g.text}
                      </span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-ghost"
                      onClick={() => onDeleteGoal(g.id)}
                      aria-label="Remove goal"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: PRIVACY SETTINGS */}
          {activeTab === 'privacy' && (
            <div className="card" style={{ padding: '1.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <Shield size={22} color="var(--primary)" />
                <h2 style={{ marginBottom: 0 }}>Privacy settings</h2>
              </div>
              <p>You are in control of your personal well-being information.</p>

              <ul style={{ paddingLeft: '1.25rem', color: 'var(--ink-muted)', display: 'grid', gap: '0.65rem' }}>
                <li>
                  <strong>Stored in this browser.</strong> Your moods, notes, journal and goals are
                  stored in this browser on this device. Anyone with access to this browser profile may be able to view them.
                </li>
                <li>
                  <strong>How it is stored.</strong> In this preview, your information is kept only
                  in this browser on this device. It is not sent to any server, so it will not
                  follow you to another device.
                </li>
                <li>
                  <strong>How it is used.</strong> It is used only to show your own dashboard, chart
                  and suggestions. Nothing is used to diagnose you.
                </li>
                <li>
                  <strong>Preview sign-in.</strong> Sign-in here is a demonstration and is not yet
                  connected to real accounts.
                </li>
              </ul>

              <div
                style={{
                  marginTop: '1.75rem',
                  padding: '1.35rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--danger-soft)',
                  border: '1px solid #f2d2ce',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                  <AlertTriangle size={18} color="var(--danger)" />
                  <h3 style={{ marginBottom: 0, color: 'var(--danger)' }}>
                    Delete your information
                  </h3>
                </div>
                <p style={{ fontSize: '0.92rem', color: '#6b2922' }}>
                  Tap a button twice to confirm. This cannot be undone.
                </p>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className={confirmDeleteStep ? 'btn btn-danger' : 'btn btn-urgent'}
                    onClick={handleDeleteAllTap}
                  >
                    <Trash2 size={16} />
                    {confirmDeleteStep
                      ? 'Tap again to permanently delete all local data'
                      : 'Delete all my well-being information'}
                  </button>
                  {confirmDeleteStep && (
                    <button
                      type="button"
                      className="btn btn-sm btn-ghost"
                      onClick={() => setConfirmDeleteStep(false)}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Add a goal Modal */}
      {goalModalOpen && (
        <div className="modal-backdrop" onClick={() => setGoalModalOpen(false)}>
          <div role="dialog" aria-modal="true" className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <h2 style={{ marginBottom: 0 }}>Add a goal</h2>
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={() => setGoalModalOpen(false)}
                aria-label="Close Add a goal modal"
              >
                <X size={18} />
              </button>
            </div>
            <p>Keep it small and kind. You can change it any time.</p>
            <form onSubmit={handleGoalSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="new-goal-input">
                  Gentle goal
                </label>
                <input
                  id="new-goal-input"
                  className="input"
                  placeholder="e.g., Step outside for 5 minutes of fresh air"
                  value={newGoalText}
                  onChange={(e) => setNewGoalText(e.target.value)}
                  autoFocus
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.65rem' }}>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setGoalModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
