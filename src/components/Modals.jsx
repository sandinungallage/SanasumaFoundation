import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  MessageSquare,
  PhoneCall,
  ShieldAlert,
  Upload,
  User,
  X,
} from 'lucide-react';
import { computeAge, computeProfileCompletion } from '../utils/storage';

const INTEREST_OPTIONS = [
  'Stress & burnout',
  'Study & exams',
  'Sleep',
  'Mindfulness & breathing',
  'Relationships',
  'Caregiver support',
  'Volunteering',
];

export function EmergencyModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
          <span className="eyebrow" style={{ color: 'var(--danger)', marginBottom: 0 }}>
            Take a breath
          </span>
          <button
            type="button"
            className="btn btn-sm btn-ghost"
            onClick={onClose}
            aria-label="Close emergency support"
          >
            <X size={18} />
          </button>
        </div>

        <h2>You are not alone</h2>
        <p>Choose how you would like to reach the National Mental Health Helpline.</p>

        <div style={{ display: 'grid', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <a
            href="tel:1926"
            className="card card-interactive"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '1rem 1.2rem',
              borderColor: '#f2d2ce',
              background: 'var(--danger-soft)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <PhoneCall size={20} color="var(--danger)" />
              <div>
                <strong style={{ display: 'block', color: 'var(--danger)' }}>Call 1926</strong>
                <span style={{ fontSize: '0.86rem', color: '#6b2922' }}>Speak to someone now</span>
              </div>
            </div>
            <span style={{ fontWeight: 700, color: 'var(--danger)' }}>Call →</span>
          </a>

          <a
            href="sms:1926"
            className="card card-interactive"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '1rem 1.2rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <MessageSquare size={20} color="var(--primary)" />
              <div>
                <strong style={{ display: 'block', color: 'var(--ink)' }}>SMS 1926</strong>
                <span style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                  Send a text message
                </span>
              </div>
            </div>
            <span style={{ fontWeight: 700, color: 'var(--primary)' }}>SMS →</span>
          </a>

          <div
            className="card"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '1rem 1.2rem',
              background: 'var(--surface-soft)',
            }}
          >
            <div>
              <strong style={{ display: 'block', color: 'var(--ink)' }}>WhatsApp</strong>
              <span style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                Number to be added by the foundation
              </span>
            </div>
            <span className="badge">Pending setup</span>
          </div>
        </div>

        <div
          style={{
            padding: '0.9rem 1rem',
            borderRadius: 'var(--radius-sm)',
            background: '#fff7ed',
            border: '1px solid #fed7aa',
            display: 'flex',
            gap: '0.6rem',
            alignItems: 'flex-start',
            marginBottom: '0.75rem',
          }}
        >
          <ShieldAlert size={18} color="#b45309" style={{ flexShrink: 0, marginTop: 2 }} />
          <p style={{ margin: 0, fontSize: '0.88rem', color: '#78350f' }}>
            If you or someone near you is in immediate danger, call <strong>119</strong> or go to
            the nearest hospital.
          </p>
        </div>

        <p style={{ fontSize: '0.78rem', color: 'var(--ink-light)', marginBottom: 0 }}>
          Helpline details should be checked before launch.
        </p>
      </div>
    </div>
  );
}

export function AuthModal({ mode, onSwitchMode, onClose, onPreviewSignIn, showToast }) {
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [birthday, setBirthday] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [agreed, setAgreed] = useState(false);

  if (!mode) return null;

  const pwRules = {
    minLen: password.length >= 8,
    firstCap: /^[A-Z]/.test(password),
    hasSymbol: /[^A-Za-z0-9]/.test(password),
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'signup') {
      if (!pwRules.minLen || !pwRules.firstCap || !pwRules.hasSymbol) {
        showToast('Please match all password guidelines.');
        return;
      }
      if (password !== confirmPw) {
        showToast('Passwords do not match.');
        return;
      }
      if (!agreed) {
        showToast('Please accept the terms of use.');
        return;
      }
      onPreviewSignIn({
        email: email || 'guest@preview.local',
        firstName: firstName || 'Friend',
        lastName,
        dob: birthday,
      });
      onClose();
      return;
    }

    onPreviewSignIn({
      email: email || 'guest@preview.local',
      firstName: email.split('@')[0] || 'Friend',
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
          <strong style={{ color: 'var(--primary)', fontFamily: 'var(--font-display)' }}>
            SanasumaFoundation
          </strong>
          <button
            type="button"
            className="btn btn-sm btn-ghost"
            onClick={onClose}
            aria-label="Close authentication modal"
          >
            <X size={18} />
          </button>
        </div>

        <h2>{mode === 'signin' ? 'Sign in' : 'Sign up'}</h2>

        <form onSubmit={handleSubmit}>
          {mode === 'signin' ? (
            <>
              <div className="form-group">
                <label className="form-label" htmlFor="auth-user">
                  Email or username
                </label>
                <input
                  id="auth-user"
                  className="input"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="auth-pw">
                  Password
                </label>
                <input
                  id="auth-pw"
                  type="password"
                  className="input"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div style={{ marginBottom: '1rem', fontSize: '0.86rem' }}>
                <a
                  href="#home"
                  style={{ color: 'var(--primary)', fontWeight: 600 }}
                  onClick={(e) => {
                    e.preventDefault();
                    showToast('Password reset is disabled in preview mode.');
                  }}
                >
                  Forgot password?
                </a>
              </div>
            </>
          ) : (
            <>
              <div className="form-group">
                <label className="form-label" htmlFor="su-email">
                  Email
                </label>
                <input
                  id="su-email"
                  type="email"
                  className="input"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="grid grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="su-first">
                    First name
                  </label>
                  <input
                    id="su-first"
                    className="input"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="su-last">
                    Last name
                  </label>
                  <input
                    id="su-last"
                    className="input"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="su-bday">
                  Birthday
                </label>
                <input
                  id="su-bday"
                  type="date"
                  className="input"
                  value={birthday}
                  onChange={(e) => setBirthday(e.target.value)}
                />
              </div>
              <div className="grid grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="su-pw">
                    Password
                  </label>
                  <input
                    id="su-pw"
                    type="password"
                    className="input"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="su-pw2">
                    Password (confirm)
                  </label>
                  <input
                    id="su-pw2"
                    type="password"
                    className="input"
                    required
                    value={confirmPw}
                    onChange={(e) => setConfirmPw(e.target.value)}
                  />
                </div>
              </div>
              <ul
                style={{
                  listStyle: 'none',
                  padding: '0.75rem',
                  margin: '0 0 1rem',
                  background: 'var(--surface-soft)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.84rem',
                  display: 'grid',
                  gap: '0.35rem',
                }}
              >
                <li style={{ color: pwRules.minLen ? 'var(--success)' : 'var(--ink-muted)' }}>
                  {pwRules.minLen ? '✓' : '•'} At least 8 characters
                </li>
                <li style={{ color: pwRules.firstCap ? 'var(--success)' : 'var(--ink-muted)' }}>
                  {pwRules.firstCap ? '✓' : '•'} First letter is a capital letter
                </li>
                <li style={{ color: pwRules.hasSymbol ? 'var(--success)' : 'var(--ink-muted)' }}>
                  {pwRules.hasSymbol ? '✓' : '•'} Contains one symbol, like ! @ # $ %
                </li>
              </ul>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  marginBottom: '1rem',
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                />
                <span>I have read and agree to the terms of use.</span>
              </label>
            </>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            {mode === 'signin' ? 'Sign in' : 'Create preview account'}
          </button>
        </form>

        <div
          style={{
            textAlign: 'center',
            margin: '1rem 0 0.75rem',
            fontSize: '0.84rem',
            color: 'var(--ink-light)',
          }}
        >
          {mode === 'signin' ? 'or sign in with' : 'or sign up with'}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem', marginBottom: '1rem' }}>
          <button
            type="button"
            className="btn btn-sm btn-outline"
            onClick={() => {
              onPreviewSignIn({ firstName: 'Guest', email: 'google-preview@local' });
              onClose();
            }}
          >
            Google (Preview)
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline"
            onClick={() => {
              onPreviewSignIn({ firstName: 'Guest', email: 'apple-preview@local' });
              onClose();
            }}
          >
            Apple (Preview)
          </button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.84rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <button
            type="button"
            className="btn btn-sm btn-ghost"
            onClick={() => onSwitchMode(mode === 'signin' ? 'signup' : 'signin')}
          >
            {mode === 'signin' ? 'New here? Sign up' : 'Already have an account? Sign in'}
          </button>
          <span style={{ color: 'var(--ink-light)', fontSize: '0.78rem' }}>
            Preview only. Nothing is saved or sent yet.
          </span>
        </div>

        <div
          style={{
            marginTop: '1rem',
            paddingTop: '0.75rem',
            borderTop: '1px solid var(--border)',
            textAlign: 'center',
            fontSize: '0.8rem',
            color: 'var(--ink-muted)',
          }}
        >
          <strong>Peace in Every Mind, Hope in Every Heart.</strong> Sanasuma Foundation
        </div>
      </div>
    </div>
  );
}

export function ProfileModal({ open, profile, onSave, onClose, showToast }) {
  const [draft, setDraft] = useState(profile);
  const [confirmDiscard, setConfirmDiscard] = useState(false);

  useEffect(() => {
    if (open) {
      setDraft(profile);
      setConfirmDiscard(false);
    }
  }, [open, profile]);

  const hasChanges = useMemo(
    () => JSON.stringify(draft) !== JSON.stringify(profile),
    [draft, profile]
  );

  if (!open) return null;

  const completion = computeProfileCompletion(draft);
  const computedAge = computeAge(draft.dob);

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast('Please choose an image up to 5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const size = 160;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        const smallDataUrl = canvas.toDataURL('image/webp', 0.82);
        setDraft((prev) => ({ ...prev, avatar: smallDataUrl }));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const toggleInterest = (item) => {
    setDraft((prev) => {
      const list = prev.interests || [];
      return {
        ...prev,
        interests: list.includes(item) ? list.filter((i) => i !== item) : [...list, item],
      };
    });
  };

  const attemptClose = () => {
    if (hasChanges) {
      setConfirmDiscard(true);
    } else {
      onClose();
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    onSave(draft);
    onClose();
    showToast('Your profile has been saved on this device.');
  };

  return (
    <div className="modal-backdrop" onClick={attemptClose}>
      <div className="modal-panel modal-panel-wide" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
          <div>
            <h2 style={{ marginBottom: '0.1rem' }}>Your profile</h2>
            <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>Edit profile</span>
          </div>
          <button
            type="button"
            className="btn btn-sm btn-ghost"
            onClick={attemptClose}
            aria-label="Close profile"
          >
            <X size={18} />
          </button>
        </div>

        {/* Completion meter */}
        <div
          style={{
            padding: '0.85rem 1rem',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--surface-soft)',
            border: '1px solid var(--border)',
            marginBottom: '1.25rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', marginBottom: '0.4rem' }}>
            <span>
              Profile completion: <strong>{completion}%</strong>
            </span>
            <span style={{ color: 'var(--ink-light)' }}>
              Optional. Add only what you are comfortable sharing.
            </span>
          </div>
          <div style={{ height: 7, background: 'var(--border)', borderRadius: 99, overflow: 'hidden' }}>
            <div
              style={{
                width: `${completion}%`,
                height: '100%',
                background: 'var(--primary)',
                transition: 'width 0.3s ease',
              }}
            />
          </div>
        </div>

        <form onSubmit={handleSave}>
          <h3>Profile picture (optional)</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: '50%',
                background: 'var(--primary-soft)',
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                border: '1.5px solid var(--border)',
              }}
            >
              {draft.avatar ? (
                <img src={draft.avatar} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <User size={28} />
              )}
            </div>
            <div>
              <label className="btn btn-sm btn-outline" style={{ cursor: 'pointer', marginBottom: '0.35rem' }}>
                <Upload size={14} /> Upload photo
                <input
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  style={{ display: 'none' }}
                  onChange={handleAvatarUpload}
                />
              </label>
              {draft.avatar && (
                <button
                  type="button"
                  className="btn btn-sm btn-ghost"
                  style={{ marginLeft: '0.4rem' }}
                  onClick={() => setDraft((prev) => ({ ...prev, avatar: '' }))}
                >
                  Remove
                </button>
              )}
              <p className="form-hint" style={{ margin: 0 }}>
                JPG, JPEG, PNG or WEBP, up to 5 MB. It is shrunk to a small square and kept only in
                your account on this device.
              </p>
            </div>
          </div>

          <h3>Personal details</h3>
          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="prof-first">
                First name
              </label>
              <input
                id="prof-first"
                className="input"
                value={draft.firstName}
                onChange={(e) => setDraft({ ...draft, firstName: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="prof-last">
                Last name (optional)
              </label>
              <input
                id="prof-last"
                className="input"
                value={draft.lastName}
                onChange={(e) => setDraft({ ...draft, lastName: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="prof-dob">
                Date of birth (optional)
              </label>
              <input
                id="prof-dob"
                type="date"
                className="input"
                value={draft.dob}
                onChange={(e) => setDraft({ ...draft, dob: e.target.value })}
              />
            </div>
            <div className="form-group">
              <span className="form-label">Age</span>
              <div
                className="input"
                style={{ background: 'var(--surface-soft)', color: 'var(--ink-muted)' }}
              >
                {computedAge || 'Worked out from your date of birth.'}
              </div>
            </div>
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="prof-gender">
                Gender (optional)
              </label>
              <select
                id="prof-gender"
                className="select"
                value={draft.gender}
                onChange={(e) => setDraft({ ...draft, gender: e.target.value })}
              >
                <option value="">Prefer not to say</option>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Non-binary">Non-binary</option>
                <option value="Self-describe">Self-describe</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="prof-phone">
                Contact number (optional)
              </label>
              <input
                id="prof-phone"
                type="tel"
                className="input"
                value={draft.phone}
                onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="prof-country">
                Country (optional)
              </label>
              <input
                id="prof-country"
                className="input"
                value={draft.country}
                onChange={(e) => setDraft({ ...draft, country: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="prof-email">
                Email address
              </label>
              <input id="prof-email" className="input" value={draft.email} readOnly disabled />
              <span className="form-hint">Your registered email cannot be changed here.</span>
            </div>
          </div>

          <h3 style={{ marginTop: '0.5rem' }}>Preferences</h3>
          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="prof-lang">
                Preferred language
              </label>
              <select
                id="prof-lang"
                className="select"
                value={draft.language}
                onChange={(e) => setDraft({ ...draft, language: e.target.value })}
              >
                <option value="English">English</option>
                <option value="සිංහල">සිංහල</option>
                <option value="தமிழ்">தமிழ்</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="prof-occ">
                Occupation (optional)
              </label>
              <input
                id="prof-occ"
                className="input"
                placeholder="e.g., Student, Teacher, Engineer, Homemaker"
                value={draft.occupation}
                onChange={(e) => setDraft({ ...draft, occupation: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <span className="form-label">Areas of interest (optional)</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {INTEREST_OPTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`tag-chip ${(draft.interests || []).includes(item) ? 'selected' : ''}`}
                  onClick={() => toggleInterest(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <p style={{ fontSize: '0.82rem', color: 'var(--ink-light)' }}>
            Only you can see this profile. It is never shown to other users, employers or partner
            organisations, and is not used for advertising. In this preview it is saved only in
            this browser.
          </p>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.65rem' }}>
            <button type="button" className="btn btn-outline" onClick={attemptClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Check size={16} /> Save profile
            </button>
          </div>
        </form>

        {/* Discard changes dialog */}
        {confirmDiscard && (
          <div className="modal-backdrop" onClick={() => setConfirmDiscard(false)}>
            <div className="modal-panel" style={{ maxWidth: 420 }} onClick={(e) => e.stopPropagation()}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <AlertCircle size={20} color="var(--accent)" />
                <h3 style={{ marginBottom: 0 }}>Discard your changes?</h3>
              </div>
              <p>You have changes that have not been saved.</p>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
                <button
                  type="button"
                  className="btn btn-sm btn-outline"
                  onClick={() => setConfirmDiscard(false)}
                >
                  Keep editing
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-danger"
                  onClick={() => {
                    setConfirmDiscard(false);
                    onClose();
                  }}
                >
                  Discard changes
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
