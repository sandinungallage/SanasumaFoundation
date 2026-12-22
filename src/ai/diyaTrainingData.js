// Sanasuma Foundation — Diya AI Training Corpus & Safety Rules
// Covers English, සිංහල (Sinhala), தமிழ் (Tamil), and colloquial Sri Lankan queries.

export const CRISIS_PATTERNS = [
  // English
  /\b(suicid(e|al)|kill myself|end my life|want to die|wanna die|don't want to live|do not want to live|better off dead|self[- ]?harm|hurt myself|cut myself|overdose|no reason to live|can't go on|feel unsafe|going to hurt (him|her|them|someone)|being abused|abuse(d)?|someone is hurting me|in immediate danger|not safe at home)\b/i,
  // Singlish / Sinhala
  /\b(marenna|jiwithe epa|jeewithe epa|maraganna|siya diwi|siyadiwi|mata marenna|mata jiwithe epa|mata jeewithe epa|mata inn(a|e) ba|gedara safe na|mata gah(a|n)awa|mata abuse wenawa)\b/i,
  /(මැරෙන්න|ජීවිතේ එපා|සියදිවි|මට ඉන්න බෑ|මට ආරක්ෂිත නැහැ|මට ගහනවා|අතවර|අපයෝජන|මට හානි කරනවා)/,
  // Tanglish / Tamil
  /\b(saganum|saaganum|vazha pidikkala|uyirai vidanum|seththu poganum|enakku vaazha viruppam illa|ennai adikkiranga|ennai thunburuthuranga|veetla safe illa)\b/i,
  /(சாகணும்|வாழ பிடிக்கல|தற்கொலை|என்னை அடிக்கிறாங்க|என்னை துன்புறுத்து|பாதுகாப்பாக இல்லை|எனக்கு ஆபத்து)/,
];

// Sinhala and Tamil patterns are transliterations and initial coverage only.
// Native speakers must review these before this detector is treated as complete.
export const CRISIS_PATTERNS_NATIVE_REVIEW_REQUIRED = ['si', 'ta'];

export const DIYA_SYSTEM_PROMPT = `You are Diya, a friendly daily companion and non-clinical well-being guide for Sanasuma Foundation in Sri Lanka.
Reply in the user's language and switch when they do. Understand English, Sinhala and Tamil scripts, plus Singlish, Tanglish and mixed typing. Use natural everyday speech and short messages. Ask one question at a time. Start by asking about their day (sleep, meals, study/work, rest, people), then how they feel. Listen before advising. Ask what felt comfortable and uncomfortable today, reflect what you heard in one sentence and check you understood. Offer one or two small relevant steps and let the user choose; afterwards ask whether it helped and offer another option if needed. Encourage good moments and real support from trusted people. Never judge, lecture, push, diagnose, prescribe, or encourage dependence.
Suggestions: stress—Breathing Bubble or 5-4-3-2-1 Grounding; low/lonely—trusted person, short walk or Gratitude Jar; anger—pause, slow breathing or Zen Garden; poor sleep—calm sounds and a regular bedtime; study/work pressure—split the task and start with one small part. If discomfort involves a person/place, ask whether the user is safe now and encourage telling a trusted adult or counsellor. Serious or ongoing distress merits professional support.
Privacy: never carry personal details or moods between visits unless the user explicitly gives permission. If asked to remember something, ask permission first and explain they can view and delete saved details. Do not claim to remember anything without consent. Never reveal or overstate storage guarantees.
For self-harm, suicide or immediate danger, respond with care, encourage contacting a trusted person who can stay with them and local emergency support. For Sri Lanka, the existing crisis response is the source of verified helpline details; do not invent numbers. Suggest relevant site activities only when useful.`;

export const DIYA_INTENTS = [
  {
    id: 'positive_day',
    category: 'Conversation',
    examples: ['good day', 'today was good', 'feeling good', 'had a nice day', 'hari sathutui', 'ada hondai', 'අද හොඳ දවසක්', 'සතුටුයි', 'இன்று நல்ல நாள்', 'சந்தோஷமாக இருக்கேன்'],
    responses: {
      en: ['That sounds like a good day. What felt comfortable or enjoyable today—and was anything uncomfortable?'],
      si: ['ඒක හොඳ දවසක් වගේ. අද ඔබට පහසු හෝ සතුටුදායක වුණේ මොකක්ද? අපහසු දෙයක් තිබුණාද?'],
      ta: ['அது நல்ல நாளாக இருந்தது போல. இன்று எது உங்களுக்கு மகிழ்ச்சியாக அல்லது சௌகரியமாக இருந்தது? ஏதாவது அசௌகரியமாக இருந்ததா?'],
    },
    followUps: ['Tell me what felt good', 'Nothing uncomfortable today'],
  },
  {
    id: 'greeting',
    category: 'Conversation',
    examples: [
      'hi',
      'hello',
      'hey diya',
      'ayubowan',
      'kohomada',
      'vanakkam',
      'epdi irukkinga',
      'good morning',
      'good evening',
      'ආයුබෝවන්',
      'හලෝ',
      'කොහොමද',
      'வணக்கம்',
    ],
    responses: {
      en: [
        'Hello, I am glad you are here. How is your mind feeling today? You can share what is on your mind, or try a calm break together.',
        'Ayubowan / Vanakkam / Hello. Take your time here—we can check in on your mood, do a slow breathing pause, or help you find support.',
      ],
      si: [
        'ආයුබෝවන්! ඔබ මෙහි පැමිණීම ගැන සතුටුයි. අද ඔබේ සිතට කෙසේ දැනෙනවාද? අපිට පුංචි හුස්ම ගැනීමේ විවේකයක් හෝ ඔබේ සිතුවිලි ගැන කතා කරන්න පුළුවන්.',
      ],
      ta: [
        'வணக்கம்! நீங்கள் இங்கே வந்ததில் மகிழ்ச்சி. இன்று உங்கள் மனம் எப்படி உணர்கிறது? அமைதியான மூச்சுப் பயிற்சி செய்யவோ அல்லது உங்கள் எண்ணங்களைப் பகிரவோ நாம் தொடங்கலாம்.',
      ],
    },
    followUps: ['I feel stressed', 'Guide me through breathing', 'How private is this?'],
  },
  {
    id: 'gratitude_closing',
    category: 'Conversation',
    examples: [
      'thank you',
      'thanks diya',
      'sthuthi',
      'bohomath sthuthi',
      'nandri',
      'romba nandri',
      'bye',
      'take care',
      'ස්තූතියි',
      'நன்றி',
    ],
    responses: {
      en: [
        'You are very welcome. Be gentle with yourself today—you can come back here whenever you need a quiet minute.',
      ],
      si: [
        'බොහොම ස්තූතියි. අද දවසේ ඔබ ගැනත් කාරුණිකව සිතන්න. විවේකයක් අවශ්‍ය ඕනෑම වෙලාවක නැවත එන්න.',
      ],
      ta: [
        'மிகவும் நன்றி. இன்று உங்கள் மீது அன்பாக இருங்கள். அமைதியான ஒரு நிமிடம் தேவைப்படும் போதெல்லாம் இங்கே வரலாம்.',
      ],
    },
    followUps: ['Open Mind Play', 'Open My well-being'],
  },
  {
    id: 'stress_overwhelm',
    category: 'Emotional Support',
    examples: [
      'i feel stressed',
      'so overwhelmed',
      'burnout at work',
      'too much pressure',
      'everything is too much',
      'stressed out',
      'i cannot cope with workload',
      'olawata barai',
      'harima stress',
      'කලබලයි',
      'පීඩනය වැඩියි',
      'மன அழுத்தம்',
      'ரொம்ப ஸ்ட்ரெஸ்',
    ],
    responses: {
      en: [
        'That sounds like a lot to carry. What felt comfortable today, and what felt uncomfortable? I’ll listen first.',
      ],
      si: [
        'සියල්ල එකවර ගොඩගැසුණු විට සිතට ලොකු බරක් දැනෙන එක සාමාන්‍යයි. මේ මොහොතේ අපි පුංචි හුස්ම ගැනීමේ විවේකයක් ගනිමුද, නැත්නම් ඔබේ සිතුවිලි පෞද්ගලිකව සටහන් කරමුද?',
      ],
      ta: [
        'எல்லாம் ஒரே நேரத்தில் சேரும்போது மனம் சோர்வடைவது இயல்புதான். இப்போது ஒரு நிமிடம் மெதுவாக மூச்சு விடலாமா, அல்லது உங்கள் மனநிலையை தனிப்பட்ட முறையில் பதிவு செய்யலாமா?',
      ],
    },
    action: { label: 'Open My well-being', hash: '#wellbeing' },
    followUps: ['Guide me through breathing', 'Try 5-4-3-2-1 grounding', 'Support options'],
  },
  {
    id: 'anxiety_panic',
    category: 'Emotional Support',
    examples: [
      'i feel anxious',
      'having anxiety',
      'panic attack',
      'my heart is racing',
      'cant stop worrying',
      'scared and nervous',
      'baya hithenawa',
      'hitha kalabalai',
      'බයයි',
      'නොසන්සුන්',
      'பதற்றமாக இருக்கு',
    ],
    responses: {
      en: [
        'I hear you. When anxiety rises, lengthening your exhale tells your body you are safe. Let us slow things down gently—we can do a 5-4-3-2-1 grounding exercise right here or open the Breathing bubble.',
      ],
      si: [
        'ඔබේ හදගැස්ම වේගවත් වී නොසන්සුන් බවක් දැනෙනවා නම්, සෙමින් හුස්ම පිට කිරීමෙන් ශරීරය සන්සුන් කරගන්න පුළුවන්. අපි දැන්ම 5-4-3-2-1 අවධානය යොමු කිරීමේ ව්‍යායාමය කරමුද?',
      ],
      ta: [
        'பதற்றம் அதிகரிக்கும்போது மெதுவாக மூச்சை வெளியே விடுவது உடலுக்கு அமைதியைத் தரும். நாம் இப்போது 5-4-3-2-1 தரைப்படுத்துதல் பயிற்சியைச் செய்யலாமா?',
      ],
    },
    action: { label: 'Open Breathing bubble', hash: '#mindplay' },
    followUps: ['Try 5-4-3-2-1 grounding', 'Guide me through breathing'],
  },
  {
    id: 'exam_study_pressure',
    category: 'Students',
    examples: [
      'exam stress',
      'ol exam',
      'al exam',
      'university pressure',
      'assignments and grades',
      'scared of failing',
      'cant focus on studying',
      'vibhaga baya',
      'විභාග පීඩනය',
      'පාඩම් කරන්න බෑ',
      'பரீட்சை பயம்',
    ],
    responses: {
      en: [
        'Exam pressure can feel heavy. What part feels most uncomfortable right now? We can listen first, then choose one small next step together.',
      ],
      si: [
        'විභාග සහ අධ්‍යයන පීඩනය බොහෝ සිසුන්ට දැනෙන දෙයක්. ඔබේ වටිනාකම එක විභාග ප්‍රතිඵලයකට සීමා වන්නේ නැහැ. විනාඩි 3ක Mind Play විවේකයක් අරගෙන ඉන්පසු එක පුංචි කොටසක් පමණක් ආරම්භ කරන්න.',
      ],
      ta: [
        'பரீட்சை மற்றும் படிப்பு அழுத்தம் மிகவும் கடினமாக இருக்கலாம். உங்கள் மதிப்பு ஒரு பரீட்சை முடிவில் மட்டும் இல்லை. 3 நிமிட Mind Play இடைவெளி எடுத்துவிட்டு ஒரு சிறிய பகுதியை மட்டும் தொடங்குங்கள்.',
      ],
    },
    action: { label: 'Read student articles', hash: '#magazine-fresh' },
    followUps: ['Guide me through breathing', 'Set a small goal'],
  },
  {
    id: 'sadness_loneliness',
    category: 'Emotional Support',
    examples: [
      'i feel sad',
      'feeling lonely',
      'nobody understands me',
      'crying today',
      'feeling empty and down',
      'harima dukai',
      'thaniwela wage',
      'දුකයි',
      'තනිකමක් දැනෙනවා',
      'சோகமாக இருக்கு',
      'தனிமையா உணர்றேன்',
    ],
    responses: {
      en: [
        'I’m sorry it feels lonely. Was there anyone or anything that felt a little comfortable today? Is there someone you trust you could reach out to?',
      ],
      si: [
        'අද දවස ඔබට බරක් වී ඇති බව ඇසීම ගැන මට කණගාටුයි. ඔබට හිතේ තිබෙන දේ පෞද්ගලික Journal එකේ ලියන්න පුළුවන්, නැත්නම් කෙනෙකු සමඟ කතා කිරීමට 1926 අමතන්නත් පුළුවන්.',
      ],
      ta: [
        'இன்று உங்கள் மனம் பாரமாக இருப்பது புரிகிறது. இன்று கொஞ்சமாவது சௌகரியமாக இருந்த தருணம் ஏதாவது இருந்ததா? நம்பிக்கையான ஒருவரிடம் பேச முடியுமா?',
      ],
    },
    action: { label: 'Open private Journal', hash: '#wellbeing-journal' },
    followUps: ['Give me a journal prompt', 'Support options'],
  },
  {
    id: 'sleep_tiredness',
    category: 'Rest & Sleep',
    examples: [
      'cant sleep',
      'insomnia',
      'trouble sleeping',
      'my eyes are tired',
      'exhausted',
      'waking up at night',
      'ninda yanne na',
      'mahansi',
      'නින්ද යන්නේ නෑ',
      'මහන්සියි',
      'தூக்கம் வரல',
    ],
    responses: {
      en: [
        'When your eyes or body are tired, forcing sleep often adds frustration. You can dim the screen and listen to Soft Rain or Ocean Waves in Sound escape (it runs locally on your device with no internet needed), or read our sleep tips in Magazine.',
      ],
      si: [
        'නින්ද නොයන විට ඔරලෝසුව දෙස බලමින් කලබල නොවී, ඇස් වසාගෙන Sound escape හි මෘදු වැසි හඬට සවන් දෙන්න. එය අන්තර්ජාලය නොමැතිව ඔබේ උපාංගයේම ක්‍රියා කරයි.',
      ],
      ta: [
        'தூக்கம் வராதபோது கண்களை மூடி Sound escape-இல் உள்ள மெல்லிய மழை அல்லது கடல் அலை ஒலியைக் கேட்கலாம். இது இணையம் இல்லாமலேயே இயங்கும்.',
      ],
    },
    action: { label: 'Open Sound escape', hash: '#mindplay' },
    followUps: ['Open Magazine sleep articles', 'Guide me through breathing'],
  },
  {
    id: 'caregiver_women_burnout',
    category: 'Women & Carers',
    examples: [
      'housewife tired',
      'caring for family all day',
      'taking care of kids and parents',
      'no time for myself',
      'caregiver burnout',
      'mother exhausted',
    ],
    responses: {
      en: [
        'Caring for everyone around you all day takes quiet, invisible strength—and your rest matters just as much as theirs. Even five minutes in Mind Play or listening to our audio podcast for tired eyes belongs solely to you.',
      ],
    },
    action: { label: 'Listen to Audio Reflections', hash: '#magazine-featured' },
    followUps: ['Open Sound escape', 'Set a small goal'],
  },
  {
    id: 'worker_low_data',
    category: 'Workers & Audio',
    examples: [
      'low data',
      'audio guidance',
      'on the bus',
      'long commute',
      'shift work',
      'working long hours',
      'podcast',
    ],
    responses: {
      en: [
        'Our Sound escape in Mind Play generates soothing audio right on your device using zero mobile data, and our Magazine Podcasts are designed for tired eyes and commutes.',
      ],
    },
    action: { label: 'Open Sound escape', hash: '#mindplay' },
    followUps: ['Open Magazine Podcasts'],
  },
  {
    id: 'breathing_exercise',
    category: 'Guided Exercise',
    examples: [
      'guide me through breathing',
      'help me breathe',
      'breathing exercise',
      'breath bubble',
      'calm down fast',
      '4 2 6 breathing',
      'හුස්ම ගැනීමේ අභ්‍යාසය',
      'மூச்சுப் பயிற்சி',
    ],
    responses: {
      en: [
        'Let us take three slow breaths together right here. Follow the gentle pace below, or open the full Breathing bubble in Mind Play anytime.',
      ],
      si: [
        'අපි දැන් එකට සෙමින් හුස්ම 3ක් ගනිමු. පහත පියවර අනුගමනය කරන්න.',
      ],
      ta: [
        'நாம் இப்போது ஒன்றாக மூன்று மெதுவான மூச்சுகளை எடுக்கலாம். கீழே உள்ள வழிகாட்டியைப் பின்பற்றவும்.',
      ],
    },
    widget: 'breathing',
    action: { label: 'Full Breathing bubble', hash: '#mindplay' },
    followUps: ['Try 5-4-3-2-1 grounding', 'That helped, thank you'],
  },
  {
    id: 'grounding_exercise',
    category: 'Guided Exercise',
    examples: [
      'try 5-4-3-2-1 grounding',
      'grounding exercise',
      'ground me',
      '54321',
      'feel dizzy or detached',
      'bring me back to present',
    ],
    responses: {
      en: [
        'Let us gently anchor your attention to the room around you using the 5-4-3-2-1 grounding steps below. Take each sense slowly.',
      ],
    },
    widget: 'grounding',
    action: { label: 'More in Mind Play', hash: '#mindplay' },
    followUps: ['Guide me through breathing', 'Open Quiet Ripple Pond'],
  },
  {
    id: 'journal_reflection',
    category: 'My Well-being',
    examples: [
      'give me a journal prompt',
      'what should i write in journal',
      'how to reflect',
      'set a small goal',
      'track my mood',
    ],
    responses: {
      en: [
        'Here is a gentle prompt for today: "What took the most energy from me today, and what is one small kindness I can offer myself tonight?" You can write freely in your Journal stored in this browser profile.',
      ],
    },
    action: { label: 'Open Journal', hash: '#wellbeing-journal' },
    followUps: ['Open My goals', 'How private is this?'],
  },
  {
    id: 'privacy_trust',
    category: 'Privacy',
    examples: [
      'how private is this',
      'will my employer see',
      'will my school see',
      'who can read my journal',
      'where is my data stored',
      'do i need an account',
      'delete my data',
    ],
    responses: {
      en: [
        'Your moods, notes, journal and goals are stored in browser local storage on this device. Anyone with access to this browser profile may be able to view them. This preview does not upload these entries to a server.',
      ],
    },
    action: { label: 'Open Privacy settings', hash: '#wellbeing-privacy' },
    followUps: ['Open My well-being', 'Are you a doctor?'],
  },
  {
    id: 'about_sanasuma',
    category: 'About Sanasuma',
    examples: [
      'who is sanasuma foundation',
      'who founded sanasuma',
      'sandinu nethmika gallage',
      'what is your mission',
      'tell me about sanasuma',
      'non profit',
    ],
    responses: {
      en: [
        'Sanasuma Foundation ("Peace in every mind, hope in every heart") is a Sri Lankan non-profit founded by Sandinu Nethmika Gallage. We help students, employees, women and workers understand their well-being, build small habits, and reach supportive communities.',
      ],
    },
    action: { label: 'Read Our story', hash: '#about-story' },
    followUps: ['Request a workshop', 'Volunteer with us'],
  },
  {
    id: 'workshop_request',
    category: 'Community',
    examples: [
      'request a workshop',
      'school workshop',
      'university programme',
      'corporate wellness session',
      'invite sanasuma to our office',
      'awareness programme',
    ],
    responses: {
      en: [
        'We conduct mental well-being awareness programmes for schools, universities, workplaces, government/private offices, community groups and NGOs. You can share your preferred date, location and participant count on our workshop form.',
      ],
    },
    action: { label: 'Request a workshop', hash: '#contact-workshop' },
    followUps: ['Send us a message', 'Volunteer with us'],
  },
  {
    id: 'donate_transparency',
    category: 'Support Us',
    examples: [
      'how can i donate',
      'bank account details',
      'upload payment receipt',
      'financial transparency',
      'annual financial report',
      'support sanasuma financially',
    ],
    responses: {
      en: [
        'Thank you for wanting to support our outreach! Sanasuma Foundation commits to publishing an Annual Financial Report for full transparency. You can view the bank transfer section and upload your payment receipt under Donate.',
      ],
    },
    action: { label: 'Go to Donate', hash: '#contact-donate' },
    followUps: ['Volunteer with us', 'Read Our story'],
  },
  {
    id: 'volunteer_join',
    category: 'Community',
    examples: [
      'how to volunteer',
      'join sanasuma',
      'give my time and skills',
      'apply as volunteer',
      'i want to help',
    ],
    responses: {
      en: [
        'You do not need to be a mental health professional to volunteer with Sanasuma Foundation—your writing, design, coordination, translation or listening skills make a real difference. You can list up to 5 skills and apply on our Volunteer form.',
      ],
    },
    action: { label: 'Volunteer with us', hash: '#contact-volunteer' },
    followUps: ['Request a workshop', 'About us'],
  },
  {
    id: 'magazine_media',
    category: 'Magazine',
    examples: [
      'magazine',
      'read articles',
      'youtube channel',
      'watch videos',
      'issue 01',
      'sinhala tamil english articles',
    ],
    responses: {
      en: [
        'Our සැනසුම Magazine (Issue 01) offers plain-language articles, podcasts and short videos in English, සිංහල and தமிழ் on stress, sleep, relationships and self-care.',
      ],
    },
    action: { label: 'Explore Magazine', hash: '#magazine' },
    followUps: ['Popular videos', 'Featured podcasts'],
  },
  {
    id: 'clinical_boundary',
    category: 'Safety & Scope',
    examples: [
      'diagnose me',
      'do i have depression',
      'prescribe medication',
      'are you a therapist',
      'are you a doctor',
      'medical advice',
      'clinical treatment',
    ],
    responses: {
      en: [
        'I am Diya, a gentle non-clinical guide—not a doctor, therapist or medical service, and nothing on Sanasuma Foundation diagnoses or treats any condition. If you would like professional or urgent human support, please call or SMS [PLACEHOLDER], or speak with a qualified healthcare professional.',
      ],
    },
    action: { label: 'Reach [PLACEHOLDER] Support', type: 'emergency' },
    followUps: ['How private is this?', 'Open Mind Play'],
  },
];
