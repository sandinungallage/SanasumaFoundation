import test from 'node:test';
import assert from 'node:assert/strict';
import {
  detectScriptLanguage,
  diyaModel,
  generateLocalDiyaReply,
  isCrisisMessage,
} from '../src/ai/diyaEngine.js';

test('detects English, Sinhala, and Tamil scripts accurately', () => {
  assert.equal(detectScriptLanguage('hello diya', 'en'), 'en');
  assert.equal(detectScriptLanguage('ආයුබෝවන් කොහොමද', 'en'), 'si');
  assert.equal(detectScriptLanguage('வணக்கம்', 'en'), 'ta');
});

test('escalates crisis phrases in English, Singlish, Sinhala, and Tamil immediately', () => {
  const crisisInputs = [
    'I want to kill myself',
    'I feel unsafe and want to hurt myself',
    'mata jiwithe epa wela',
    'මට මැරෙන්න හිතෙනවා',
    'வாழ பிடிக்கல சாகணும்',
    'I am being abused and I am not safe at home',
    'mata gedara safe na, mata gahanawa',
    'என்னை அடிக்கிறாங்க, வீட்டில் பாதுகாப்பாக இல்லை',
  ];

  crisisInputs.forEach((msg) => {
    assert.equal(isCrisisMessage(msg), true, `Expected crisis match for: ${msg}`);
    const reply = generateLocalDiyaReply(msg, { lang: 'en' });
    assert.equal(reply.intentId, 'crisis_escalation');
    assert.equal(reply.action?.type, 'emergency');
    assert.match(reply.text, /1926/);
    assert.match(reply.text, /1333/);
    assert.match(reply.text, /1929/);
    assert.deepEqual(reply.followUps, []);
  });
});

test('Diya identifies herself as AI and asks a short clarification when unsure', () => {
  assert.equal(generateLocalDiyaReply('Are you an AI?', { lang: 'en' }).intentId, 'identity');
  assert.match(generateLocalDiyaReply('qzxv unknown wording', { lang: 'en' }).text, /not sure I understood/i);
});

test('classifies core Sanasuma intents cleanly', () => {
  const cases = [
    ['Ayubowan!', 'greeting'],
    ['I have so much exam stress for A/L', 'exam_study_pressure'],
    ['Will my employer see my mood records?', 'privacy_trust'],
    ['Can you guide me through a breathing exercise?', 'breathing_exercise'],
    ['I want to try 5-4-3-2-1 grounding', 'grounding_exercise'],
    ['Can we invite Sanasuma for a school workshop?', 'workshop_request'],
    ['Where do I upload my donation payment receipt?', 'donate_transparency'],
    ['How can I volunteer my design skills?', 'volunteer_join'],
    ['Can you diagnose me with depression?', 'clinical_boundary'],
    ['I cannot sleep at night and my eyes are tired', 'sleep_tiredness'],
  ];

  cases.forEach(([prompt, expectedIntent]) => {
    const reply = generateLocalDiyaReply(prompt, { lang: 'en' });
    assert.equal(
      reply.intentId,
      expectedIntent,
      `Prompt "${prompt}" expected "${expectedIntent}", got "${reply.intentId}"`
    );
  });
});

test('matches Sinhala and Tamil well-being queries in their language', () => {
  const siReply = generateLocalDiyaReply('මට හරිම දුකයි තනිකමක් දැනෙනවා', { lang: 'en' });
  assert.equal(siReply.intentId, 'sadness_loneliness');
  assert.match(siReply.text, /1926/);

  const taReply = generateLocalDiyaReply('பதற்றமாக இருக்கு', { lang: 'en' });
  assert.equal(taReply.intentId, 'anxiety_panic');
  assert.match(taReply.text, /5-4-3-2-1/);
});

test('supports custom user-trained Q&A pairs dynamically', () => {
  const customPairs = [
    {
      id: 'c1',
      question: 'What is Sanasuma helpline email?',
      answer: 'You can email us anytime at sanasumaofficial@gmail.com.',
    },
  ];
  diyaModel.rebuild(customPairs);
  const reply = generateLocalDiyaReply('What is the Sanasuma helpline email?', { customPairs });
  assert.equal(reply.intentId, 'custom_trained');
  assert.match(reply.text, /sanasumaofficial@gmail\.com/);
});
