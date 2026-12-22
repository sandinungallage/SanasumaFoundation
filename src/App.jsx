import React, { useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import HomePage from './components/HomePage';
import AboutPage from './components/AboutPage';
import WellbeingPage from './components/WellbeingPage';
import MindPlayPage from './components/MindPlayPage';
import MagazinePage from './components/MagazinePage';
import ContactPage from './components/ContactPage';
import Footer from './components/Footer';
import DiyaChat from './components/DiyaChat';
import { AuthModal, EmergencyModal, ProfileModal } from './components/Modals';
import { DEFAULT_GOALS, MOODS } from './data/siteData';
import {
  clearAllWellbeingData,
  defaultProfile,
  loadAuth,
  loadCheckins,
  loadGoals,
  loadJournal,
  loadLang,
  loadProfile,
  saveAuth,
  saveCheckins,
  saveGoals,
  saveJournal,
  saveLang,
  saveProfile,
} from './utils/storage';

function resolvePageFromHash(hash) {
  const clean = hash || '#home';
  if (clean.startsWith('#about')) return 'about';
  if (clean.startsWith('#wellbeing')) return 'wellbeing';
  if (clean.startsWith('#mindplay')) return 'mindplay';
  if (clean.startsWith('#magazine')) return 'magazine';
  if (clean.startsWith('#contact')) return 'contact';
  return 'home';
}

function resolveWellbeingTab(hash) {
  if (hash === '#wellbeing-history') return 'history';
  if (hash === '#wellbeing-journal') return 'journal';
  if (hash === '#wellbeing-goals') return 'goals';
  if (hash === '#wellbeing-privacy') return 'privacy';
  return 'today';
}

export default function App() {
  const [routeHash, setRouteHash] = useState(() => window.location.hash || '#home');
  const [lang, setLang] = useState(() => loadLang());
  const [checkins, setCheckins] = useState(() => loadCheckins());
  const [journal, setJournal] = useState(() => loadJournal());
  const [goals, setGoals] = useState(() => loadGoals());
  const [profile, setProfile] = useState(() => loadProfile());
  const [auth, setAuth] = useState(() => loadAuth());

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [authMode, setAuthMode] = useState(null);
  const [toast, setToast] = useState('');

  const showToast = useCallback((msg) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(''), 3400);
    return () => clearTimeout(timer);
  }, [toast]);

  const navigate = useCallback((hash) => {
    const targetHash = hash || '#home';
    setRouteHash(targetHash);
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }

    setTimeout(() => {
      const id = targetHash.replace('#', '');
      const el = document.getElementById(id);
      if (el && id !== 'home' && id !== 'about' && id !== 'wellbeing' && id !== 'mindplay' && id !== 'magazine' && id !== 'contact') {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 40);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRouteHash(window.location.hash || '#home');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleChangeLang = (code) => {
    setLang(code);
    saveLang(code);
  };

  const handleQuickMood = (mood) => {
    const next = [
      {
        id: `chk-${Date.now()}`,
        date: new Date().toISOString(),
        moodId: mood.id,
        intensity: 3,
        tags: [],
        note: '',
      },
      ...checkins,
    ];
    setCheckins(next);
    saveCheckins(next);
    showToast(`Saved "${mood.label}" privately on this device.`);
  };

  const handleAddCheckin = (entry) => {
    const next = [entry, ...checkins];
    setCheckins(next);
    saveCheckins(next);
  };

  const handleDeleteCheckin = (id) => {
    const next = checkins.filter((c) => c.id !== id);
    setCheckins(next);
    saveCheckins(next);
    showToast('Check-in removed.');
  };

  const handleSaveJournalEntry = (entry) => {
    const exists = journal.some((j) => j.id === entry.id);
    const next = exists
      ? journal.map((j) => (j.id === entry.id ? entry : j))
      : [entry, ...journal];
    setJournal(next);
    saveJournal(next);
  };

  const handleDeleteJournalEntry = (id) => {
    const next = journal.filter((j) => j.id !== id);
    setJournal(next);
    saveJournal(next);
    showToast('Journal entry deleted.');
  };

  const handleToggleGoal = (id) => {
    const next = goals.map((g) => (g.id === id ? { ...g, done: !g.done } : g));
    setGoals(next);
    saveGoals(next);
  };

  const handleAddGoal = (text) => {
    const next = [{ id: `g-${Date.now()}`, text, done: false }, ...goals];
    setGoals(next);
    saveGoals(next);
  };

  const handleDeleteGoal = (id) => {
    const next = goals.filter((g) => g.id !== id);
    setGoals(next);
    saveGoals(next);
  };

  const handleSaveProfile = (nextProfile) => {
    setProfile(nextProfile);
    saveProfile(nextProfile);
    if (nextProfile.language === 'සිංහල') handleChangeLang('si');
    else if (nextProfile.language === 'தமிழ்') handleChangeLang('ta');
    else handleChangeLang('en');
  };

  const handlePreviewSignIn = ({ email, firstName, lastName, dob }) => {
    const nextAuth = { signedIn: true, name: firstName || 'Friend' };
    setAuth(nextAuth);
    saveAuth(nextAuth);
    const nextProfile = {
      ...profile,
      email: email || profile.email,
      firstName: firstName || profile.firstName,
      lastName: lastName || profile.lastName,
      dob: dob || profile.dob,
    };
    setProfile(nextProfile);
    saveProfile(nextProfile);
    showToast(`Signed in to preview as ${nextAuth.name}.`);
  };

  const handleClearAllData = () => {
    clearAllWellbeingData();
    setCheckins([]);
    setJournal([]);
    setGoals(DEFAULT_GOALS);
    setProfile(defaultProfile);
    setAuth({ signedIn: false, name: '' });
  };

  const activePage = resolvePageFromHash(routeHash);
  const wellbeingTab = resolveWellbeingTab(routeHash);

  return (
    <div className="app-shell">
      <Header
        activeRoute={routeHash}
        onNavigate={navigate}
        lang={lang}
        onChangeLang={handleChangeLang}
        onOpenEmergency={() => setEmergencyOpen(true)}
        onOpenProfile={() => setProfileOpen(true)}
        onOpenAuth={(mode) => setAuthMode(mode)}
        auth={auth}
        profile={profile}
      />

      <main>
        {activePage === 'home' && (
          <HomePage
            lang={lang}
            onNavigate={navigate}
            onQuickMood={handleQuickMood}
            onOpenEmergency={() => setEmergencyOpen(true)}
          />
        )}

        {activePage === 'about' && <AboutPage />}

        {activePage === 'wellbeing' && (
          <WellbeingPage
            activeTab={wellbeingTab}
            onSelectTab={(tab, hash) => navigate(hash)}
            checkins={checkins}
            onAddCheckin={handleAddCheckin}
            onDeleteCheckin={handleDeleteCheckin}
            journal={journal}
            onSaveJournalEntry={handleSaveJournalEntry}
            onDeleteJournalEntry={handleDeleteJournalEntry}
            goals={goals}
            onToggleGoal={handleToggleGoal}
            onAddGoal={handleAddGoal}
            onDeleteGoal={handleDeleteGoal}
            onClearAllData={handleClearAllData}
            profile={profile}
            onNavigate={navigate}
            onOpenEmergency={() => setEmergencyOpen(true)}
            showToast={showToast}
          />
        )}

        {activePage === 'mindplay' && (
          <MindPlayPage onOpenEmergency={() => setEmergencyOpen(true)} />
        )}

        {activePage === 'magazine' && <MagazinePage onNavigate={navigate} />}

        {activePage === 'contact' && <ContactPage showToast={showToast} />}
      </main>

      <Footer onNavigate={navigate} onOpenEmergency={() => setEmergencyOpen(true)} />

      <DiyaChat
        onNavigate={navigate}
        onOpenEmergency={() => setEmergencyOpen(true)}
        lang={lang}
        firstName={profile.firstName || auth.name || ''}
        latestMoodLabel={
          checkins[0]
            ? MOODS.find((m) => m.id === checkins[0].moodId)?.label || ''
            : ''
        }
      />

      <EmergencyModal open={emergencyOpen} onClose={() => setEmergencyOpen(false)} />

      <ProfileModal
        open={profileOpen}
        profile={profile}
        onSave={handleSaveProfile}
        onClose={() => setProfileOpen(false)}
        showToast={showToast}
      />

      <AuthModal
        mode={authMode}
        onSwitchMode={setAuthMode}
        onClose={() => setAuthMode(null)}
        onPreviewSignIn={handlePreviewSignIn}
        showToast={showToast}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
