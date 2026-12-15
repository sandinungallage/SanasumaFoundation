import { DEFAULT_GOALS } from '../data/siteData';

const KEYS = {
  checkins: 'sanasuma_checkins_v1',
  journal: 'sanasuma_journal_v1',
  goals: 'sanasuma_goals_v1',
  profile: 'sanasuma_profile_v1',
  lang: 'sanasuma_lang_v1',
  auth: 'sanasuma_auth_v1',
};

function safeRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export const defaultProfile = {
  avatar: '',
  firstName: '',
  lastName: '',
  dob: '',
  gender: '',
  phone: '',
  country: 'Sri Lanka',
  email: 'guest@preview.local',
  language: 'English',
  occupation: '',
  interests: [],
};

export function loadCheckins() {
  return safeRead(KEYS.checkins, []);
}

export function saveCheckins(list) {
  safeWrite(KEYS.checkins, list);
}

export function loadJournal() {
  return safeRead(KEYS.journal, []);
}

export function saveJournal(entries) {
  safeWrite(KEYS.journal, entries);
}

export function loadGoals() {
  return safeRead(KEYS.goals, DEFAULT_GOALS);
}

export function saveGoals(goals) {
  safeWrite(KEYS.goals, goals);
}

export function loadProfile() {
  return { ...defaultProfile, ...safeRead(KEYS.profile, {}) };
}

export function saveProfile(profile) {
  safeWrite(KEYS.profile, profile);
}

export function loadLang() {
  return safeRead(KEYS.lang, 'en');
}

export function saveLang(lang) {
  safeWrite(KEYS.lang, lang);
}

export function loadAuth() {
  return safeRead(KEYS.auth, { signedIn: false, name: '' });
}

export function saveAuth(auth) {
  safeWrite(KEYS.auth, auth);
}

export function clearAllWellbeingData() {
  Object.values(KEYS).forEach((k) => {
    try {
      localStorage.removeItem(k);
    } catch {
      // ignore
    }
  });
}

export function computeAge(dob) {
  if (!dob) return '';
  const birth = new Date(dob);
  if (Number.isNaN(birth.getTime())) return '';
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }
  return age >= 0 && age < 130 ? `${age} years` : '';
}

export function computeProfileCompletion(profile) {
  const fields = [
    profile.avatar,
    profile.firstName,
    profile.lastName,
    profile.dob,
    profile.gender,
    profile.phone,
    profile.country,
    profile.occupation,
    profile.interests && profile.interests.length > 0 ? 'yes' : '',
  ];
  const filled = fields.filter((v) => Boolean(String(v || '').trim())).length;
  return Math.round((filled / fields.length) * 100);
}
