import { CRISIS_PATTERNS, DIYA_INTENTS, DIYA_SYSTEM_PROMPT } from './diyaTrainingData.js';

const CUSTOM_TRAIN_KEY = 'sanasuma_diya_custom_training_v1';
const GEMINI_KEY_STORAGE = 'sanasuma_diya_gemini_key_session';

export function loadCustomTraining() {
  try {
    const raw = localStorage.getItem(CUSTOM_TRAIN_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCustomTraining(items) {
  try {
    localStorage.setItem(CUSTOM_TRAIN_KEY, JSON.stringify(items));
  } catch {
    // ignore quota errors
  }
}

export function loadSessionGeminiKey() {
  try {
    return sessionStorage.getItem(GEMINI_KEY_STORAGE) || '';
  } catch {
    return '';
  }
}

export function saveSessionGeminiKey(key) {
  try {
    if (key) sessionStorage.setItem(GEMINI_KEY_STORAGE, key.trim());
    else sessionStorage.removeItem(GEMINI_KEY_STORAGE);
  } catch {
    // ignore
  }
}

export function detectScriptLanguage(text, fallback = 'en') {
  if (/[\u0D80-\u0DFF]/.test(text)) return 'si';
  if (/[\u0B80-\u0BFF]/.test(text)) return 'ta';
  return fallback || 'en';
}

export function isCrisisMessage(text) {
  if (!text) return false;
  return CRISIS_PATTERNS.some((rx) => rx.test(text));
}

export function tokenize(text) {
  const clean = String(text || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .trim();
  if (!clean) return [];
  const words = clean.split(/\s+/).filter(Boolean);
  const tokens = [...words];
  // Add character 3-grams for fuzzy matching across inflections & typos
  words.forEach((w) => {
    if (w.length >= 4) {
      for (let i = 0; i <= w.length - 3; i += 1) {
        tokens.push(`~${w.slice(i, i + 3)}`);
      }
    }
  });
  return tokens;
}

class DiyaTrainedModel {
  constructor() {
    this.docs = [];
    this.idf = new Map();
    this.customCount = 0;
    this.rebuild([]);
  }

  rebuild(customPairs = []) {
    this.customCount = customPairs.length;
    const rawDocs = [];

    DIYA_INTENTS.forEach((intent) => {
      intent.examples.forEach((ex) => {
        rawDocs.push({
          type: 'intent',
          intent,
          text: ex,
          tokens: tokenize(ex),
        });
      });
    });

    customPairs.forEach((pair) => {
      if (pair.question && pair.answer) {
        rawDocs.push({
          type: 'custom',
          pair,
          text: pair.question,
          tokens: tokenize(pair.question),
        });
      }
    });

    // Compute IDF
    const df = new Map();
    rawDocs.forEach((doc) => {
      const unique = new Set(doc.tokens);
      unique.forEach((t) => df.set(t, (df.get(t) || 0) + 1));
    });

    const N = Math.max(1, rawDocs.length);
    this.idf = new Map();
    df.forEach((count, token) => {
      this.idf.set(token, Math.log((N + 1) / (count + 1)) + 1);
    });

    this.docs = rawDocs.map((doc) => ({
      ...doc,
      vec: this.vectorize(doc.tokens),
    }));
  }

  vectorize(tokens) {
    const tf = new Map();
    tokens.forEach((t) => tf.set(t, (tf.get(t) || 0) + 1));
    const vec = new Map();
    let normSq = 0;
    tf.forEach((count, t) => {
      const idf = this.idf.get(t) || 1.0;
      const w = (1 + Math.log(count)) * idf;
      vec.set(t, w);
      normSq += w * w;
    });
    return { vec, norm: Math.sqrt(normSq) || 1 };
  }

  cosineSimilarity(a, b) {
    let dot = 0;
    a.vec.forEach((val, key) => {
      const bVal = b.vec.get(key);
      if (bVal) dot += val * bVal;
    });
    return dot / (a.norm * b.norm);
  }

  predict(query) {
    const qTokens = tokenize(query);
    if (qTokens.length === 0) return null;
    const qVec = this.vectorize(qTokens);

    let bestDoc = null;
    let bestScore = 0;

    this.docs.forEach((doc) => {
      const score = this.cosineSimilarity(qVec, doc.vec);
      if (score > bestScore) {
        bestScore = score;
        bestDoc = doc;
      }
    });

    return bestDoc ? { doc: bestDoc, confidence: bestScore } : null;
  }

  getStats(customPairs = []) {
    return {
      intentCount: DIYA_INTENTS.length,
      utteranceCount:
        DIYA_INTENTS.reduce((sum, i) => sum + i.examples.length, 0) + customPairs.length,
      customCount: customPairs.length,
    };
  }
}

export const diyaModel = new DiyaTrainedModel();

export function getCrisisReply(lang = 'en') {
  const texts = {
    en: 'I am really glad you reached out. You do not have to carry this alone. Please connect with a trusted person nearby now. Call 1926, the National Mental Health Helpline. Emergency service instructions: [PLACEHOLDER]. If possible, go to a nearby emergency department or ask someone to accompany you.',
    si: 'ඔබ මේ ගැන කතා කිරීම ගැන මම සතුටු වෙනවා. ඔබ තනි වී නැහැ. කරුණාකර දැන්ම ඔබ විශ්වාස කරන අයෙකු සමඟ සම්බන්ධ වන්න. 1926 ජාතික මානසික සෞඛ්‍ය උපකාරක සේවාව අමතන්න. හදිසි සේවා උපදෙස්: [PLACEHOLDER].',
    ta: 'நீங்கள் இதைப்பற்றிப் பேசியதற்கு நன்றி. நீங்கள் தனியாக இல்லை. தயவுசெய்து இப்போது நீங்கள் நம்பும் ஒருவரைத் தொடர்புகொள்ளுங்கள். தேசிய மனநல உதவி எண்ணான 1926-ஐ அழைக்கவும். அவசர சேவை வழிமுறைகள்: [PLACEHOLDER].',
  };
  return {
    text: texts[lang] || texts.en,
    intentId: 'crisis_escalation',
    confidence: 1,
    action: { label: 'Open support options', type: 'emergency' },
    followUps: ['Open Breathing bubble'],
  };
}

export function generateLocalDiyaReply(input, context = {}) {
  const { lang = 'en', latestMood = null, firstName = '', customPairs = [] } = context;
  const detectedLang = detectScriptLanguage(input, lang);

  if (isCrisisMessage(input)) {
    return getCrisisReply(detectedLang);
  }

  if (diyaModel.customCount !== customPairs.length) {
    diyaModel.rebuild(customPairs);
  }

  const prediction = diyaModel.predict(input);

  if (prediction && prediction.confidence >= 0.22) {
    const { doc, confidence } = prediction;

    if (doc.type === 'custom') {
      return {
        text: doc.pair.answer,
        intentId: 'custom_trained',
        confidence,
        followUps: ['Open My well-being', 'Open Mind Play'],
      };
    }

    const { intent } = doc;
    const pool = intent.responses[detectedLang] || intent.responses.en;
    const replyText = pool[Math.floor(Math.random() * pool.length)];

    let personalized = replyText;
    if (intent.id === 'greeting' && firstName) {
      personalized = `${firstName}, ${replyText.charAt(0).toLowerCase()}${replyText.slice(1)}`;
    } else if (intent.id === 'greeting' && latestMood) {
      personalized += ` (I noticed your recent check-in was "${latestMood}"—we can take things at whatever pace feels comfortable.)`;
    }

    return {
      text: personalized,
      intentId: intent.id,
      confidence,
      action: intent.action,
      widget: intent.widget,
      followUps: intent.followUps || [],
    };
  }

  const fallbackByLang = {
    en: 'Thank you for sharing that with me. While I am still learning, I can guide you to a calming breathing pause, your private well-being check-in, Magazine resources, or ways to call the National Mental Health Helpline at 1926. What feels most helpful right now?',
    si: 'ඔබ එය මා සමඟ බෙදාගැනීම ගැන ස්තූතියි. ඔබට හුස්ම ගැනීමේ විවේකයක්, පෞද්ගලික සුවතා සටහනක්, Magazine ලිපි හෝ 1926 අමතන්න මට උදව් කළ හැකියි.',
    ta: 'இதை என்னுடன் பகிர்ந்ததற்கு நன்றி. அமைதியான மூச்சுப் பயிற்சி, உங்கள் தனிப்பட்ட மனநலப் பதிவு, Magazine கட்டுரைகள் அல்லது 1926-ஐ அழைக்க நான் உதவ முடியும்.',
  };

  return {
    text: fallbackByLang[detectedLang] || fallbackByLang.en,
    intentId: 'fallback',
    confidence: prediction ? prediction.confidence : 0,
    action: { label: 'Explore My well-being', hash: '#wellbeing' },
    followUps: ['Guide me through breathing', 'How private is this?', 'Request a workshop'],
  };
}

export async function askGeminiLive({ apiKey, history = [], userMessage, context = {} }) {
  if (isCrisisMessage(userMessage)) {
    return getCrisisReply(detectScriptLanguage(userMessage, context.lang));
  }

  const moodContext = context.latestMood
    ? `User's latest local check-in mood: ${context.latestMood}.`
    : 'No check-in recorded yet.';
  const nameContext = context.firstName ? `User first name: ${context.firstName}.` : '';

  const contents = [
    ...history.slice(-6).map((m) => ({
      role: m.from === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }],
    })),
    { role: 'user', parts: [{ text: userMessage }] },
  ];

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: `${DIYA_SYSTEM_PROMPT}\n${moodContext} ${nameContext}` }],
        },
        contents,
        generationConfig: {
          temperature: 0.6,
          maxOutputTokens: 260,
        },
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`Gemini request failed (${response.status})`);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
  if (!text) throw new Error('Empty Gemini response');

  return {
    text,
    intentId: 'gemini_live',
    confidence: 1,
    followUps: ['Guide me through breathing', 'Open My well-being'],
  };
}
