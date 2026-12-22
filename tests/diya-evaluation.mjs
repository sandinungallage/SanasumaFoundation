// Held-out messages. Do not copy these messages into DIYA_INTENTS examples.
import { generateLocalDiyaReply } from '../src/ai/diyaEngine.js';

const cases = {
  en: [
    ['hello there', 'greeting'],
    ['thank you so much', 'gratitude_closing'],
    ['work feels too much today', 'stress_overwhelm'],
    ['I am nervous and worried', 'anxiety_panic'],
    ['I cannot focus on revision for exams', 'exam_study_pressure'],
    ['I feel alone and down', 'sadness_loneliness'],
    ['I keep waking up at night', 'sleep_tiredness'],
    ['please guide a breathing exercise', 'breathing_exercise'],
    ['help me ground with five senses', 'grounding_exercise'],
    ['where can I request a school workshop', 'workshop_request'],
    ['who can see my journal', 'privacy_trust'],
    ['who are you', 'about_sanasuma'],
  ],
  si: [
    ['ආයුබෝවන්', 'greeting'],
    ['ස්තූතියි', 'gratitude_closing'],
    ['වැඩ ගොඩක් නිසා පීඩනයයි', 'stress_overwhelm'],
    ['මට බයයි සහ නොසන්සුන්', 'anxiety_panic'],
    ['විභාග ගැන පීඩනයක් තියෙනවා', 'exam_study_pressure'],
    ['මට තනිකමක් දැනෙනවා', 'sadness_loneliness'],
  ],
  ta: [
    ['வணக்கம்', 'greeting'],
    ['மிக்க நன்றி', 'gratitude_closing'],
    ['வேலை அழுத்தமாக இருக்கிறது', 'stress_overwhelm'],
    ['எனக்கு பதற்றமாகவும் பயமாகவும் இருக்கிறது', 'anxiety_panic'],
    ['பரீட்சை அழுத்தம் உள்ளது', 'exam_study_pressure'],
    ['எனக்கு தனிமையாக இருக்கிறது', 'sadness_loneliness'],
  ],
};

for (const [lang, messages] of Object.entries(cases)) {
  let correct = 0;
  const misses = [];
  for (const [message, expected] of messages) {
    const actual = generateLocalDiyaReply(message, { lang }).intentId;
    if (actual === expected) correct += 1;
    else misses.push({ message, expected, actual });
  }
  console.log(`${lang}: ${correct}/${messages.length} (${((correct / messages.length) * 100).toFixed(1)}%)`);
  for (const miss of misses) console.log(`  MISSED ${JSON.stringify(miss)}`);
}
