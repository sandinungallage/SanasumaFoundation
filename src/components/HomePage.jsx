import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Check,
  Compass,
  GraduationCap,
  Headphones,
  Heart,
  Lock,
  MessageCircle,
  PhoneCall,
  Radio,
  Sparkles,
  Users,
  Video,
  Wind,
} from 'lucide-react';
import { MOODS } from '../data/siteData';
import { TRANSLATIONS } from '../i18n';

export default function HomePage({ lang, onNavigate, onQuickMood, onOpenEmergency }) {
  const [selectedQuickMood, setSelectedQuickMood] = useState(null);
  const [storyVisible, setStoryVisible] = useState(false);
  const [storyPlaying, setStoryPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const storyRef = useRef(null);
  const storyVideoRef = useRef(null);
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(preference.matches);
    const updatePreference = () => setReducedMotion(preference.matches);
    preference.addEventListener?.('change', updatePreference);
    return () => preference.removeEventListener?.('change', updatePreference);
  }, []);

  useEffect(() => {
    const element = storyRef.current;
    if (!element || typeof IntersectionObserver === 'undefined') {
      setStoryVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setStoryVisible(entry.isIntersecting);
      if (!entry.isIntersecting) storyVideoRef.current?.pause();
    }, { threshold: 0.2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const playStory = () => {
    const video = storyVideoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.muted = false;
    video.controls = true;
    setStoryPlaying(true);
    video.play().catch(() => setStoryPlaying(false));
  };

  const returnToPreview = () => {
    const video = storyVideoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
    video.muted = true;
    video.controls = false;
    setStoryPlaying(false);
    if (storyVisible && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.play().catch(() => {});
    }
  };

  const handleSelectQuick = (mood) => {
    setSelectedQuickMood(mood);
    onQuickMood(mood);
  };

  return (
    <div id="home">
      {/* Hero */}
      <section className="hero hero-with-video">
        <video
          className="hero-background-video"
          src="/videos/hero.mp4"
          muted
          autoPlay={!reducedMotion}
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        />
        <div className="hero-video-shade" aria-hidden="true" />
        <svg
          className="hero-decor"
          width="420"
          height="420"
          viewBox="0 0 420 420"
          fill="none"
          aria-hidden="true"
          style={{ right: -90, top: -60 }}
        >
          <circle cx="210" cy="210" r="190" stroke="#1C5B57" strokeWidth="1" strokeDasharray="6 8" />
          <circle cx="210" cy="210" r="135" stroke="#C56A49" strokeWidth="1" strokeOpacity="0.45" />
        </svg>

        <div className="container hero-grid">
          <div>
            <span className="eyebrow">{t.tagline}</span>
            {lang === 'en' ? (
              <h1>
                Peace in every mind, <span className="serif-italic">hope in every heart.</span>
              </h1>
            ) : (
              <h1>{t.heroTitle}</h1>
            )}
            <p style={{ fontSize: '1.08rem', maxWidth: '56ch' }}>{t.heroSub}</p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigate('#wellbeing')}
              >
                {t.ctaWellbeing} <ArrowRight size={17} />
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => onNavigate('#mindplay')}
              >
                <Wind size={17} /> {t.ctaMindplay}
              </button>
            </div>

            <div className="trust-row">
              <span>✓ Browse without signing in</span>
              <span>✓ Entries stay in this browser</span>
              <span>✓ Preview experience</span>
            </div>

            <div className="support-strip">
              <p>
                <strong>Need immediate support?</strong> Call the National Mental Health Helpline at 1926.
              </p>
              <button
                type="button"
                className="btn btn-sm btn-urgent"
                onClick={onOpenEmergency}
              >
                <PhoneCall size={14} /> Support details
              </button>
            </div>
          </div>

          {/* Quick Check-in Card */}
          <div className="card card-glass" style={{ padding: '1.85rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '0.5rem',
                marginBottom: '0.25rem',
              }}
            >
              <div>
                <h2 style={{ fontSize: '1.4rem', marginBottom: '0.25rem' }}>
                  How are you feeling today?
                </h2>
                <p style={{ fontSize: '0.88rem', marginBottom: '1rem' }}>
                  Saved in local browser storage on this device.
                </p>
              </div>
              <span className="badge badge-primary">
                <Lock size={11} /> Private
              </span>
            </div>

            <div className="mood-grid">
              {MOODS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`mood-chip ${selectedQuickMood?.id === m.id ? 'selected' : ''}`}
                  aria-pressed={selectedQuickMood?.id === m.id}
                  aria-label={`I'm feeling ${m.label}`}
                  onClick={() => handleSelectQuick(m)}
                >
                  <span style={{ fontSize: '1.4rem' }} aria-hidden="true">
                    {m.emoji}
                  </span>
                  <span>{m.label}</span>
                </button>
              ))}
            </div>

            {selectedQuickMood ? (
              <div
                style={{
                  marginTop: '1rem',
                  padding: '0.85rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--primary-soft)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.75rem',
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ fontSize: '0.86rem', color: 'var(--primary)', fontWeight: 600 }}>
                  Saved &ldquo;{selectedQuickMood.label}&rdquo; on this device.
                </span>
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  onClick={() => onNavigate('#wellbeing')}
                >
                  Add a note or view week →
                </button>
              </div>
            ) : (
              <div
                style={{
                  marginTop: '1rem',
                  paddingTop: '0.9rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.75rem',
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ fontSize: '0.82rem', color: 'var(--ink-light)' }}>
                  Tap a feeling to save a check-in on this device.
                </span>
                <button
                  type="button"
                  className="btn btn-sm btn-ghost"
                  onClick={() => onNavigate('#wellbeing')}
                >
                  Open full space →
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="container story-video-wrap">
          <div
            className={`story-video${storyVisible ? ' is-visible' : ''}${storyPlaying ? ' is-playing' : ''}`}
            ref={storyRef}
          >
            <video
              ref={storyVideoRef}
              className="story-video-media"
              src="/videos/hero.mp4"
              poster="/images/hero-poster.jpg"
              muted
              autoPlay={!reducedMotion}
              loop={!storyPlaying}
              playsInline
              preload="none"
              aria-label="Sanasuma Foundation story video"
              onEnded={returnToPreview}
              onCanPlay={(event) => {
                if (storyVisible && !storyPlaying && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                  event.currentTarget.play().catch(() => {});
                }
              }}
            >
              <track kind="captions" src="/videos/hero.vtt" srcLang="en" label="English" />
            </video>
            {!storyPlaying && (
              <button className="story-video-overlay" type="button" onClick={playStory} aria-label="Play Watch our story with sound">
                <span className="story-video-shade" aria-hidden="true" />
                <span className="story-video-content">
                  <span className="story-play-button" aria-hidden="true"><Video size={25} /></span>
                  <span className="story-video-title">Watch our story</span>
                  <span className="story-video-tagline">Peace in Every Mind, Hope in Every Heart</span>
                </span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Three gentle steps */}
      <section className="section section-soft" id="steps">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Understand · Improve · Connect</span>
            <h2>Three gentle steps, at your own pace</h2>
            <p>
              Understand how you feel, try something small, and connect with people when you want
              more support.
            </p>
          </div>

          <div className="grid grid-3">
            <article className="card card-interactive step-card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.9rem',
                }}
              >
                <span className="badge badge-primary">
                  <Compass size={14} /> Understand
                </span>
                <span className="step-num">01</span>
              </div>
              <h3>Understand</h3>
              <p>
                Notice your moods, learn about your emotions and reflect on your well-being. It is
                for reflection, never a diagnosis.
              </p>
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={() => onNavigate('#wellbeing')}
              >
                Start a check-in →
              </button>
            </article>

            <article className="card card-interactive step-card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.9rem',
                }}
              >
                <span className="badge badge-primary">
                  <Wind size={14} /> Improve
                </span>
                <span className="step-num">02</span>
              </div>
              <h3>Improve</h3>
              <p>
                Build small habits with guided breathing, mindful breaks and calm Mind Play
                activities. Pause or leave any time.
              </p>
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={() => onNavigate('#mindplay')}
              >
                Take a calm break →
              </button>
            </article>

            <article className="card card-interactive step-card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.9rem',
                }}
              >
                <span className="badge badge-primary">
                  <Heart size={14} /> Connect
                </span>
                <span className="step-num">03</span>
              </div>
              <h3>Connect</h3>
              <p>
                Reach a real person: the helpline, a workshop for your school or workplace, or one
                of our volunteers.
              </p>
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={() => onNavigate('#contact')}
              >
                Find support →
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* Who it is for */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Who it is for</span>
            <h2>Made for the pressures you are really facing</h2>
          </div>

          <div className="grid grid-4">
            {[
              {
                title: 'Students',
                desc: 'Study pressure, exams, relationships and life transitions.',
                tag: 'Campuses & Schools',
                icon: GraduationCap,
                tint: '#e4f0ed',
              },
              {
                title: 'Employees',
                desc: 'Stress, balance and burnout. Your employer never sees your personal data.',
                tag: 'Private by default',
                icon: Briefcase,
                tint: '#efeff6',
              },
              {
                title: 'Women',
                desc: 'Quiet support for housewives and carers who give all day.',
                tag: 'Care for carers',
                icon: Heart,
                tint: '#fcedea',
              },
              {
                title: 'Workers',
                desc: 'Simple, audio-first guidance that uses little data.',
                tag: 'Low-data friendly',
                icon: Radio,
                tint: '#f3efe3',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card card-interactive">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.95rem',
                    }}
                  >
                    <div
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: 12,
                        background: item.tint,
                        color: 'var(--primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <span className="badge">{item.tag}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p style={{ marginBottom: 0 }}>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mind Play teaser */}
      <section className="section section-soft">
        <div className="container">
          <div
            className="card"
            style={{
              padding: '2.4rem',
              background: 'linear-gradient(135deg, #ffffff 0%, #eaf4f1 100%)',
            }}
          >
            <div className="grid grid-2" style={{ alignItems: 'center', gap: '2.2rem' }}>
              <div>
                <span className="eyebrow">Mind Play</span>
                <h2>A gentle place to pause</h2>
                <p>
                  Short, calm activities for a mental break. Nothing is timed, scored or lost. Sound
                  is off unless you choose it.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                  <span className="badge badge-primary">
                    <Check size={13} /> No scores
                  </span>
                  <span className="badge badge-primary">
                    <Check size={13} /> No streaks
                  </span>
                  <span className="badge badge-primary">
                    <Check size={13} /> Leave any time
                  </span>
                </div>
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-light)' }}>
                  Mind Play is for relaxation. It is not a treatment for any condition.
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onNavigate('#mindplay')}
                >
                  Open Mind Play <ArrowRight size={16} />
                </button>
              </div>

              <div className="breathing-stage" style={{ padding: '2rem' }}>
                <div className="bubble-halo idle" style={{ width: 196, height: 196 }}>
                  <div className="bubble-ring" style={{ width: 172, height: 172 }}>
                    <div className="bubble-core" style={{ width: 116, height: 116 }}>
                      <strong style={{ fontSize: '1.05rem' }}>Ready</strong>
                      <span style={{ fontSize: '0.78rem', opacity: 0.9 }}>3:00 pause</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <span className="eyebrow">Impact we have</span>
            <h2>Small steps, shared widely</h2>
          </div>

          <div className="grid grid-3">
            <div className="card" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.85rem',
                  color: 'var(--primary)',
                  lineHeight: 1.1,
                  marginBottom: '0.35rem',
                }}
              >
                [PLACEHOLDER]
              </div>
              <p style={{ fontWeight: 600, color: 'var(--ink)', marginBottom: 0 }}>
                People benefited
              </p>
            </div>
            <div className="card" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.85rem',
                  color: 'var(--primary)',
                  lineHeight: 1.1,
                  marginBottom: '0.35rem',
                }}
              >
                [PLACEHOLDER]
              </div>
              <p style={{ fontWeight: 600, color: 'var(--ink)', marginBottom: 0 }}>Workshops done</p>
            </div>
            <div className="card" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.85rem',
                  color: 'var(--primary)',
                  lineHeight: 1.1,
                  marginBottom: '0.35rem',
                }}
              >
                [PLACEHOLDER]
              </div>
              <p style={{ fontWeight: 600, color: 'var(--ink)', marginBottom: 0 }}>
                Projects and collabs
              </p>
            </div>
          </div>
          <p
            style={{
              textAlign: 'center',
              fontSize: '0.82rem',
              color: 'var(--ink-light)',
              marginTop: '1rem',
              marginBottom: 0,
            }}
          >
            Verified impact figures: [PLACEHOLDER].
          </p>
        </div>
      </section>

      {/* Magazine teaser */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Magazine</span>
            <h2>Read, watch, listen</h2>
          </div>

          <div className="grid grid-3">
            <button
              type="button"
              className="card card-interactive"
              style={{ textAlign: 'left', cursor: 'pointer' }}
              onClick={() => onNavigate('#magazine')}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: 'var(--primary-soft)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '0.85rem',
                }}
              >
                <BookOpen size={20} />
              </div>
              <h3>Articles</h3>
              <p>Plain-language reading on stress, sleep, relationships and self-care.</p>
              <span style={{ color: 'var(--primary)', fontWeight: 600 }}>Read →</span>
            </button>

            <button
              type="button"
              className="card card-interactive"
              style={{ textAlign: 'left', cursor: 'pointer' }}
              onClick={() => onNavigate('#magazine-videos')}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: 'var(--accent-soft)',
                  color: 'var(--accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '0.85rem',
                }}
              >
                <Video size={20} />
              </div>
              <h3>Videos</h3>
              <p>Short talks and guided exercises in Sinhala, Tamil and English.</p>
              <span style={{ color: 'var(--primary)', fontWeight: 600 }}>Watch →</span>
            </button>

            <button
              type="button"
              className="card card-interactive"
              style={{ textAlign: 'left', cursor: 'pointer' }}
              onClick={() => onNavigate('#magazine-featured')}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: 'var(--calm-dusk-soft)',
                  color: 'var(--calm-dusk)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '0.85rem',
                }}
              >
                <Headphones size={20} />
              </div>
              <h3>Podcasts</h3>
              <p>Audio for tired eyes and long journeys.</p>
              <span style={{ color: 'var(--primary)', fontWeight: 600 }}>Listen →</span>
            </button>
          </div>
        </div>
      </section>

      {/* Contact teaser */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Contact us</span>
            <h2>Talk to us, join us, help us</h2>
          </div>

          <div className="grid grid-4">
            <button
              type="button"
              className="card card-interactive"
              style={{ textAlign: 'left', cursor: 'pointer' }}
              onClick={() => onNavigate('#contact-form')}
            >
              <MessageCircle size={20} color="var(--primary)" style={{ marginBottom: '0.65rem' }} />
              <h3>Contact us</h3>
              <p style={{ marginBottom: 0 }}>Questions or ideas.</p>
            </button>

            <button
              type="button"
              className="card card-interactive"
              style={{ textAlign: 'left', cursor: 'pointer' }}
              onClick={() => onNavigate('#contact-workshop')}
            >
              <Users size={20} color="var(--primary)" style={{ marginBottom: '0.65rem' }} />
              <h3>Request a workshop</h3>
              <p style={{ marginBottom: 0 }}>For schools, campuses and workplaces.</p>
            </button>

            <button
              type="button"
              className="card card-interactive"
              style={{ textAlign: 'left', cursor: 'pointer' }}
              onClick={() => onNavigate('#contact-donate')}
            >
              <Heart size={20} color="var(--accent)" style={{ marginBottom: '0.65rem' }} />
              <h3>Donate</h3>
              <p style={{ marginBottom: 0 }}>Help us reach more people.</p>
            </button>

            <button
              type="button"
              className="card card-interactive"
              style={{ textAlign: 'left', cursor: 'pointer' }}
              onClick={() => onNavigate('#contact-volunteer')}
            >
              <Sparkles size={20} color="var(--primary)" style={{ marginBottom: '0.65rem' }} />
              <h3>Volunteer</h3>
              <p style={{ marginBottom: 0 }}>Give your time and skills.</p>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
