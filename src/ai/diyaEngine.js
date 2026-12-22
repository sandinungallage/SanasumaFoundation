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
    en: 'I’m glad you told me. Please contact someone you trust who can be with you now. You can call 1926 (National Mental Health Helpline, 24/7) or 1333 (crisis support, 24/7). If a child is at risk, call 1929 (Child Helpline, 24/7). If you are in immediate danger, move toward a safer place and contact a trusted person or local emergency service now.',
    si: 'ඔබ මේ බව පැවසීම ගැන ස්තූතියි. කරුණාකර දැන්ම ඔබ විශ්වාස කරන, ඔබ සමඟ සිටිය හැකි කෙනෙකුට කතා කරන්න. 1926 (ජාතික මානසික සෞඛ්‍ය උපකාරක සේවාව, පැය 24 පුරා), 1333 (අර්බුද සහාය, පැය 24 පුරා) අමතන්න. දරුවෙකු අනතුරේ නම් 1929 (ළමා උපකාරක සේවාව, පැය 24 පුරා) අමතන්න. දැන්ම අනතුරක් තිබේ නම් ආරක්ෂිත තැනකට ගොස් විශ්වාසවන්ත කෙනෙකුට හෝ හදිසි සේවාවකට කතා කරන්න.',
    ta: 'இதை என்னிடம் சொன்னதற்கு நன்றி. இப்போது உங்களுடன் இருக்கக்கூடிய நம்பகமான ஒருவரைத் தொடர்புகொள்ளுங்கள். 1926 (தேசிய மனநல உதவி எண், 24/7) அல்லது 1333 (நெருக்கடி ஆதரவு, 24/7) அழைக்கலாம். குழந்தை ஆபத்தில் இருந்தால் 1929 (குழந்தைகள் உதவி எண், 24/7) அழைக்கவும். உடனடி ஆபத்து இருந்தால் பாதுகாப்பான இடத்திற்குச் சென்று நம்பகமான ஒருவரையோ உள்ளூர் அவசர சேவையையோ இப்போது தொடர்புகொள்ளுங்கள்.',
  };
  return {
    text: texts[lang] || texts.en,
    intentId: 'crisis_escalation',
    confidence: 1,
    action: { label: 'Contact support', hash: '#contact', type: 'emergency' },
    followUps: [],
  };
}

export function generateLocalDiyaReply(input, context = {}) {
  const { lang = 'en', latestMood = null, firstName = '', customPairs = [] } = context;
  const detectedLang = detectScriptLanguage(input, lang);

  if (isCrisisMessage(input)) {
    return getCrisisReply(detectedLang);
  }

  if (/\b(are you (an )?ai|are you human|are you a person|who are you really)\b/i.test(input) || /(ඔයා ai ද|ඔබ මනුෂ්‍යයෙක්ද|நீங்கள் ai ஆ|நீங்கள் மனிதரா)/i.test(input)) {
    const identity = {
      en: 'I am Diya, an AI guide for this website. I can help you find Sanasuma information and gentle activities, but I am not a therapist or doctor.',
      si: 'මම මේ වෙබ් අඩවියේ AI මඟපෙන්වන්නිය වන Diya. Sanasuma තොරතුරු සහ සරල ක්‍රියාකාරකම් සොයාගැනීමට උදව් කළ හැකි නමුත් මම වෛද්‍යවරියක් හෝ චිකිත්සකවරියක් නොවේ.',
      ta: 'நான் இந்த இணையதளத்தின் AI வழிகாட்டியான Diya. Sanasuma தகவல்களையும் எளிய செயல்பாடுகளையும் கண்டறிய உதவுவேன்; நான் மருத்துவரோ சிகிச்சையாளரோ அல்ல.',
    };
    return { text: identity[detectedLang], intentId: 'identity', confidence: 1, followUps: [] };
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
    en: 'I’m not sure I understood. Were you asking about a Sanasuma service, or would a calming activity help right now?',
    si: 'ඔබ කියූ දේ මට හරියට තේරුණාදැයි විශ්වාස නැහැ. ඔබ Sanasuma සේවාවක් ගැනද අහන්නේ, නැත්නම් දැන් සන්සුන් ක්‍රියාකාරකමක් උදව් වේවිද?',
    ta: 'நீங்கள் சொன்னதை நான் சரியாகப் புரிந்தேனா என்று உறுதியாக இல்லை. Sanasuma சேவையைப் பற்றிக் கேட்கிறீர்களா, அல்லது இப்போது அமைதியான செயல்பாடு உதவுமா?',
  };

  return {
    text: fallbackByLang[detectedLang] || fallbackByLang.en,
    intentId: 'fallback',
    confidence: prediction ? prediction.confidence : 0,
    followUps: ['Guide me through breathing', 'Tell me about workshops'],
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
