export const MOODS = [
  {
    id: 'calm',
    label: 'Calm',
    emoji: '🌿',
    color: '#2d7a74',
    level: 5,
    suggestions: [
      {
        title: 'Savour a quiet minute',
        desc: 'Notice three small things around you that feel steady right now.',
        actionLabel: 'Open Sound escape',
        target: '#mindplay',
      },
      {
        title: 'Write a short gratitude note',
        desc: 'Jot down one small moment from today you want to remember.',
        actionLabel: 'Open Journal',
        target: '#wellbeing-journal',
      },
    ],
  },
  {
    id: 'hopeful',
    label: 'Hopeful',
    emoji: '🌤️',
    color: '#3f8f6b',
    level: 5,
    suggestions: [
      {
        title: 'Set one small, kind goal',
        desc: 'Turn that steady energy into a gentle step with no deadline.',
        actionLabel: 'Add a goal',
        target: '#wellbeing-goals',
      },
      {
        title: 'Read something uplifting',
        desc: 'Explore everyday stories and practical reflections in Magazine.',
        actionLabel: 'Browse Magazine',
        target: '#magazine-fresh',
      },
    ],
  },
  {
    id: 'grateful',
    label: 'Grateful',
    emoji: '💛',
    color: '#c9873b',
    level: 4,
    suggestions: [
      {
        title: 'Capture what helped today',
        desc: 'Saving a short note helps you revisit what works on harder days.',
        actionLabel: 'Open Journal',
        target: '#wellbeing-journal',
      },
      {
        title: 'Take a 3-minute pause',
        desc: 'Keep your shoulders soft with a slow breathing break.',
        actionLabel: 'Breathing bubble',
        target: '#mindplay',
      },
    ],
  },
  {
    id: 'tired',
    label: 'Tired',
    emoji: '🌙',
    color: '#6b6f8e',
    level: 3,
    suggestions: [
      {
        title: 'Listen without reading',
        desc: 'Rest your eyes with soft rain or gentle waves on your device.',
        actionLabel: 'Open Sound escape',
        target: '#mindplay',
      },
      {
        title: 'Permission to do less',
        desc: 'Pick just one tiny rest goal—like drinking water or stepping away from screens.',
        actionLabel: 'Gentle goals',
        target: '#wellbeing-goals',
      },
    ],
  },
  {
    id: 'anxious',
    label: 'Anxious',
    emoji: '🌊',
    color: '#5c5a7e',
    level: 2,
    suggestions: [
      {
        title: 'Breathe with the bubble',
        desc: 'Slow exhales signal your body that you are safe to soften.',
        actionLabel: 'Open Breathing bubble',
        target: '#mindplay',
      },
      {
        title: '5-4-3-2-1 Grounding',
        desc: 'Gently bring your attention back to the room around you.',
        actionLabel: 'Try Grounding',
        target: '#mindplay',
      },
    ],
  },
  {
    id: 'stressed',
    label: 'Stressed',
    emoji: '🪨',
    color: '#b0644a',
    level: 2,
    suggestions: [
      {
        title: 'Put a thought in the Ripple Pond',
        desc: 'Tap the calm water and let your shoulders drop for a minute.',
        actionLabel: 'Open Mind Play',
        target: '#mindplay',
      },
      {
        title: 'Read: Small boundaries for busy days',
        desc: 'Plain-language ideas for students, employees and carers.',
        actionLabel: 'Read article',
        target: '#magazine-fresh',
      },
    ],
  },
  {
    id: 'sad',
    label: 'Sad',
    emoji: '🌧️',
    color: '#4e6f86',
    level: 2,
    suggestions: [
      {
        title: 'Put words on paper, only for you',
        desc: 'No neat sentences needed. Your journal stays strictly on this device.',
        actionLabel: 'Write privately',
        target: '#wellbeing-journal',
      },
      {
        title: 'Connect with someone real',
        desc: 'If it feels heavy, you can call or SMS 1926 anytime—no account needed.',
        actionLabel: 'Support options',
        target: 'EMERGENCY',
      },
    ],
  },
  {
    id: 'overwhelmed',
    label: 'Overwhelmed',
    emoji: '🫧',
    color: '#9c514a',
    level: 1,
    suggestions: [
      {
        title: 'Take one slow breath first',
        desc: 'You do not have to solve everything today. Pause here for a minute.',
        actionLabel: 'Open Breathing bubble',
        target: '#mindplay',
      },
      {
        title: 'Reach out for support',
        desc: 'Free, confidential support is available via 1926 whenever you need a voice.',
        actionLabel: 'Need help now?',
        target: 'EMERGENCY',
      },
    ],
  },
];

export const CONTEXT_TAGS = [
  'Study / Exams',
  'Work',
  'Sleep',
  'Family',
  'Relationships',
  'Health',
  'Finances',
  'Rest',
  'Everyday',
];

export const DEFAULT_GOALS = [
  { id: 'g1', text: 'Drink a glass of water and stretch my shoulders', done: false },
  { id: 'g2', text: 'Step away from screens for 10 minutes before sleep', done: false },
  { id: 'g3', text: 'Send one honest message to someone I trust', done: false },
];

export const MAGAZINE_POSTS = [
  {
    id: 'art-1',
    type: 'Article',
    category: 'Stress',
    language: 'English',
    readTime: '4 min read',
    featured: true,
    fresh: true,
    title: 'When study or work pressure follows you home',
    excerpt:
      'Simple, non-judgmental ways to create a gentle evening boundary even when tomorrow still feels busy.',
    body: [
      'Many students and working people carry the day’s unfinished tasks straight into bed. Even after closing a laptop or textbook, the mind keeps rehearsing what is next.',
      'A helpful shift is not forcing yourself to "stop thinking", which rarely works. Instead, give your brain a clear closing cue: write down three things waiting for tomorrow on paper, close the notebook, and wash your face or change into comfortable clothes.',
      'Small physical transitions remind your nervous system that you are off duty for tonight. Even five minutes of quiet breathing or warm tea can mark the edge between effort and rest.',
    ],
  },
  {
    id: 'art-2',
    type: 'Article',
    category: 'Sleep',
    language: 'සිංහල',
    readTime: '3 min read',
    featured: false,
    fresh: true,
    title: 'නින්ද නොයන රාත්‍රියක සිත සන්සුන් කරගන්නා පුංචි පියවර',
    excerpt:
      'රාත්‍රී කාලයේ සිතට දැනෙන නොසන්සුන් බව අඩු කරගෙන සුව නින්දකට සූදානම් වීමට සරල ක්‍රම කිහිපයක්.',
    body: [
      'දවසේ වැඩ කටයුතු අවසන් වූ පසුවත් සිත නොයෙක් සිතුවිලි වලින් පිරී තිබෙන විට නින්දට වැටීම අපහසු විය හැකිය.',
      'නින්දට පෙර විනාඩි 15ක් පමණ දුරකථන තිරයෙන් ඈත් වී, සෙමින් හුස්ම ගැනීමේ අභ්‍යාසයක යෙදීමෙන් ශරීරයට විවේක ගැනීමට සංඥාවක් ලබා දිය හැකිය.',
      'ඔබට නින්ද නොයන්නේ නම් ඔරලෝසුව දෙස බලමින් කලබල නොවී, මෘදු ශබ්දයකට සවන් දෙමින් ඇඳ මත සැහැල්ලුවෙන් රැඳෙන්න.',
    ],
  },
  {
    id: 'art-3',
    type: 'Article',
    category: 'Self-care',
    language: 'தமிழ்',
    readTime: '4 min read',
    featured: true,
    fresh: true,
    title: 'அன்றாடப் பொறுப்புகளுக்கு நடுவில் உங்களுக்கான ஒரு சிறிய இடைவெளி',
    excerpt:
      'குடும்பம் மற்றும் வேலைப் பொறுப்புகளைச் சுமப்பவர்கள் தங்களின் மன அமைதியை எவ்வாறு மென்மையாகப் பேணலாம்.',
    body: [
      'மற்றவர்களைக் கவனிப்பதில் முழு நாளையும் செலவிடும் பலர், தங்களின் சொந்த உணர்வுகளைக் கவனிக்க மறந்துவிடுகிறார்கள்.',
      'ஒவ்வொரு நாளும் குறைந்தது ஐந்து நிமிடங்களாவது அமைதியாக அமர்ந்து, உங்கள் மூச்சையும் மனநிலையையும் கவனிப்பது சுயநலமல்ல; அது உங்களைப் புதுப்பிக்கும் ஒரு சிறிய அக்கறையாகும்.',
    ],
  },
  {
    id: 'art-4',
    type: 'Podcast',
    category: 'Self-care',
    language: 'English',
    readTime: '7 min audio',
    featured: true,
    fresh: false,
    title: 'Audio for tired eyes: Caring for yourself while caring for others',
    excerpt:
      'A gentle spoken reflection for women, carers and workers travelling home after a long day.',
    body: [
      'If your eyes are tired from screens or your hands have been busy all day, you do not have to read a long guide. Let this short audio reflection remind you that your well-being matters just as much as everyone else you look after.',
      'Take one slow breath in through your nose, and let your shoulders drop as you exhale.',
    ],
  },
  {
    id: 'art-5',
    type: 'Article',
    category: 'Relationships',
    language: 'English',
    readTime: '5 min read',
    featured: false,
    fresh: true,
    title: 'How to tell a friend "I’m struggling" without feeling like a burden',
    excerpt:
      'Short, natural sentence starters when you want support from someone close to you.',
    body: [
      'Many of us stay quiet because we worry about worrying the people we love. Yet most friends feel honoured—not burdened—when invited into an honest moment.',
      'You can keep it simple: "Hey, I don’t need you to fix anything today, I just needed to say things feel heavy right now." Or: "Do you have ten minutes for a quiet tea or call?"',
    ],
  },
  {
    id: 'art-6',
    type: 'Podcast',
    category: 'Stress',
    language: 'සිංහල',
    readTime: '6 min audio',
    featured: true,
    fresh: false,
    title: 'ගමන් බිමන් අතරතුර සිත සැහැල්ලු කරන හඬ සටහන',
    excerpt:
      'දවසේ වෙහෙස නිවාගෙන සිතට සැනසුමක් ලබාගැනීමට අඩු දත්ත භාවිතයෙන් සවන් දිය හැකි කෙටි වැඩසටහන.',
    body: [
      'බස් රථයේ හෝ දුම්රියේ ගමන් කරන අතරතුර, ඇස් පියාගෙන සවන් දීමට හැකි පරිදි සකස් කළ මෘදු මඟපෙන්වීමකි.',
    ],
  },
];

export const POPULAR_VIDEOS = [
  {
    id: 'vid-1',
    language: 'English',
    duration: '04:15',
    title: '3-Minute Desk Reset for Busy Workdays',
    desc: 'A calm seated breath and shoulder release you can follow anywhere.',
  },
  {
    id: 'vid-2',
    language: 'සිංහල',
    duration: '05:40',
    title: 'විභාග පීඩනය සහ සිතේ නොසන්සුන් බව හඳුනාගැනීම',
    desc: 'සිසුන් සඳහා සරලව මානසික සුවතාවය රැකගන්නා ආකාරය.',
  },
  {
    id: 'vid-3',
    language: 'தமிழ்',
    duration: '04:50',
    title: 'மன அழுத்தத்தைக் குறைக்கும் எளிய மூச்சுப் பயிற்சி',
    desc: 'அன்றாட வாழ்வில் அமைதியை உணர உதவும் சிறிய வழிகாட்டல்.',
  },
];

export const PARTNERS = [
  { id: 'p1', name: 'Community Youth Circle', kind: 'Youth & Campus Partner' },
  { id: 'p2', name: 'Lanka Learning Collective', kind: 'Student Well-being' },
  { id: 'p3', name: 'Harbour Workplace Initiative', kind: 'Employee Care' },
  { id: 'p4', name: 'Sarvodaya Neighbourhood Guild', kind: 'Community Outreach' },
  { id: 'p5', name: 'Women’s Care Network', kind: 'Caregiver Support' },
  { id: 'p6', name: 'Open Mind Library', kind: 'Multilingual Resources' },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'University Listening Circle',
    location: 'Colombo · Awareness Workshop',
    caption: 'Students exploring everyday stress tools and peer support.',
    tone: '#dcece8',
  },
  {
    id: 'gal-2',
    title: 'Workplace Calm Break Session',
    location: 'Kandy · Employee Well-being',
    caption: 'Practical breathing habits and burnout prevention for teams.',
    tone: '#f5e6dc',
  },
  {
    id: 'gal-3',
    title: 'Community Mothers & Carers Meet',
    location: 'Galle · Neighbourhood Outreach',
    caption: 'Safe, quiet space for women who care for everyone else.',
    tone: '#e7e6f2',
  },
  {
    id: 'gal-4',
    title: 'Sanasuma Volunteer Orientation',
    location: 'Colombo · Volunteer Circle',
    caption: 'Training empathetic listeners and multilingual creators.',
    tone: '#e5efe4',
  },
];

export const KIND_THOUGHTS = [
  'You do not have to carry everything at once. One small step is enough for today.',
  'Feeling tired is information, not a personal failure.',
  'You are allowed to rest even before everything on your list is finished.',
  'Asking for support is a sign of care for yourself and the people around you.',
  'Hard feelings rise and shift like weather—you do not have to fight every cloud.',
];

export const GROUNDING_STEPS = [
  { count: 5, sense: 'See', prompt: 'Look around slowly and name 5 things you can see.' },
  { count: 4, sense: 'Feel', prompt: 'Notice 4 things you can physically feel (chair, feet on floor, fabric).' },
  { count: 3, sense: 'Hear', prompt: 'Listen gently for 3 sounds near or far.' },
  { count: 2, sense: 'Smell', prompt: 'Notice 2 subtle scents in the air around you.' },
  { count: 1, sense: 'Taste / Breath', prompt: 'Take 1 slow breath and notice how it feels.' },
];

export const TRANSLATIONS = {
  en: {
    brand: 'SanasumaFoundation',
    tagline: 'Building a mentally healthier society',
    heroTitle: 'Peace in every mind, hope in every heart.',
    heroSub:
      'Sanasuma Foundation is a non-profit helping students, employees, women and workers understand their well-being, build small habits and find the right support.',
    ctaWellbeing: 'Explore my well-being',
    ctaMindplay: 'Mind Play',
    needHelp: 'Need help now?',
  },
  si: {
    brand: 'SanasumaFoundation',
    tagline: 'මානසිකව සුවපත් සමාජයක් ගොඩනැගීම',
    heroTitle: 'සෑම සිතකම සැනසුම, සෑම හදකම බලාපොරොත්තුව.',
    heroSub:
      'සැනසුම පදනම යනු සිසුන්ට, සේවකයින්ට, කාන්තාවන්ට සහ වැඩ කරන ජනතාවට තම මානසික සුවතාවය හඳුනාගැනීමට සහ නිවැරදි සහය ලබාගැනීමට උපකාර කරන ලාභ නොලබන ආයතනයකි.',
    ctaWellbeing: 'මගේ සුවතාවය බලන්න',
    ctaMindplay: 'Mind Play',
    needHelp: 'දැන් උදව් අවශ්‍යද?',
  },
  ta: {
    brand: 'SanasumaFoundation',
    tagline: 'மனநலமிக்க ஆரோக்கியமான சமூகத்தை உருவாக்குதல்',
    heroTitle: 'ஒவ்வொரு மனதிலும் அமைதி, ஒவ்வொரு இதயத்திலும் நம்பிக்கை.',
    heroSub:
      'மாணவர்கள், பணியாளர்கள், பெண்கள் மற்றும் தொழிலாளர்கள் தங்கள் மனநலத்தைப் புரிந்துகொண்டு சரியான ஆதரவைப் பெற உதவும் இலாப நோக்கற்ற அமைப்பு சனசும அறக்கட்டளை.',
    ctaWellbeing: 'என் மனநலனைப் பார்க்க',
    ctaMindplay: 'Mind Play',
    needHelp: 'உடனடி உதவி தேவையா?',
  },
};
