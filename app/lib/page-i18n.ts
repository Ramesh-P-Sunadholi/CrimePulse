import { useI18n, type LocaleCode } from "@/lib/i18n";

export interface PageStrings {
  nav: { guided: string; profile: string };
  guided: {
    eyebrow: string;
    title: string;
    intro: string;
    stepLabel: (current: number, total: number) => string;
    kindTitle: string;
    kinds: { theft: string; fraud: string; threat: string; assault: string };
    whenTitle: string;
    date: string;
    place: string;
    placePlaceholder: string;
    detailsTitle: string;
    detailsHint: string;
    detailsPlaceholder: string;
    back: string;
    next: string;
    analyze: string;
    analyzing: string;
    resultsTitle: string;
    noMatch: string;
    viewFiling: string;
  };
  profile: {
    eyebrow: string;
    title: string;
    intro: string;
    accountTitle: string;
    name: string;
    email: string;
    notSignedIn: string;
    preferencesTitle: string;
    languageLabel: string;
    languageHint: string;
    quickLinksTitle: string;
    openFiling: string;
    openLibrary: string;
  };
}

const EN: PageStrings = {
  nav: { guided: "Guided intake", profile: "Profile" },
  guided: {
    eyebrow: "Step-by-step",
    title: "Tell us what happened",
    intro:
      "Answer a few short questions. We will turn your answers into a description and find the offences that may apply.",
    stepLabel: (current, total) => `Step ${current} of ${total}`,
    kindTitle: "What kind of incident was it?",
    kinds: {
      theft: "Theft or robbery",
      fraud: "Online fraud or cheating",
      threat: "Threats or harassment",
      assault: "Physical attack or injury",
    },
    whenTitle: "When and where did it happen?",
    date: "Date of incident",
    place: "Place",
    placePlaceholder: "For example: bus stop near the market",
    detailsTitle: "Add any details",
    detailsHint:
      "This is the description we will analyse. Edit it to add anything important.",
    detailsPlaceholder: "Describe what happened in your own words.",
    back: "Back",
    next: "Continue",
    analyze: "Find applicable law",
    analyzing: "Analyzing…",
    resultsTitle: "Likely applicable offences",
    noMatch:
      "No matching offence found yet. Add more detail above or browse the offence library.",
    viewFiling: "View the case filing guide",
  },
  profile: {
    eyebrow: "Your account",
    title: "Profile",
    intro: "Your account details and display preferences.",
    accountTitle: "Account",
    name: "Name",
    email: "Email",
    notSignedIn: "You are not signed in.",
    preferencesTitle: "Preferences",
    languageLabel: "Language",
    languageHint: "Used for the app interface and offence information.",
    quickLinksTitle: "Quick links",
    openFiling: "Case filing guide",
    openLibrary: "Offence library",
  },
};

const HI: PageStrings = {
  nav: { guided: "चरणबद्ध विवरण", profile: "प्रोफ़ाइल" },
  guided: {
    eyebrow: "चरण-दर-चरण",
    title: "हमें बताइए क्या हुआ था",
    intro:
      "कुछ छोटे प्रश्नों के उत्तर दें। हम आपके उत्तरों से विवरण बनाएँगे और संभावित अपराध खोजेंगे।",
    stepLabel: (current, total) => `चरण ${current} / ${total}`,
    kindTitle: "घटना किस प्रकार की थी?",
    kinds: {
      theft: "चोरी या लूट",
      fraud: "ऑनलाइन धोखाधड़ी",
      threat: "धमकी या उत्पीड़न",
      assault: "शारीरिक हमला या चोट",
    },
    whenTitle: "घटना कब और कहाँ हुई?",
    date: "घटना की तारीख",
    place: "स्थान",
    placePlaceholder: "उदाहरण: बाज़ार के पास की बस स्टॉप",
    detailsTitle: "कोई अतिरिक्त विवरण जोड़ें",
    detailsHint:
      "इसी विवरण का विश्लेषण किया जाएगा। ज़रूरी बातें जोड़ने के लिए इसे संपादित करें।",
    detailsPlaceholder: "जो हुआ उसे अपने शब्दों में लिखें।",
    back: "पीछे",
    next: "आगे बढ़ें",
    analyze: "लागू कानून खोजें",
    analyzing: "विश्लेषण हो रहा है…",
    resultsTitle: "संभावित लागू अपराध",
    noMatch:
      "अभी कोई मेल खाने वाला अपराध नहीं मिला। ऊपर अधिक विवरण जोड़ें या अपराध सूची देखें।",
    viewFiling: "मामला दर्ज करने की मार्गदर्शिका देखें",
  },
  profile: {
    eyebrow: "आपका खाता",
    title: "प्रोफ़ाइल",
    intro: "आपके खाते का विवरण और प्रदर्शन की पसंद।",
    accountTitle: "खाता",
    name: "नाम",
    email: "ईमेल",
    notSignedIn: "आप साइन इन नहीं हैं।",
    preferencesTitle: "पसंद",
    languageLabel: "भाषा",
    languageHint: "ऐप के इंटरफ़ेस और अपराध की जानकारी के लिए उपयोग होती है।",
    quickLinksTitle: "त्वरित लिंक",
    openFiling: "मामला दर्ज करने की मार्गदर्शिका",
    openLibrary: "अपराध सूची",
  },
};

const TA: PageStrings = {
  nav: { guided: "வழிகாட்டி விவரம்", profile: "சுயவிவரம்" },
  guided: {
    eyebrow: "படிப்படியாக",
    title: "என்ன நடந்தது என்று சொல்லுங்கள்",
    intro:
      "சில குறுகிய கேள்விகளுக்குப் பதிலளிக்கவும். உங்கள் பதில்களிலிருந்து விவரம் உருவாக்கி, பொருந்தக்கூடிய குற்றங்களைக் கண்டறிவோம்.",
    stepLabel: (current, total) => `படி ${current} / ${total}`,
    kindTitle: "சம்பவம் எந்த வகையானது?",
    kinds: {
      theft: "திருட்டு அல்லது கொள்ளை",
      fraud: "ஆன்லைன் மோசடி",
      threat: "மிரட்டல் அல்லது தொந்தரவு",
      assault: "உடல் ரீதியான தாக்குதல் அல்லது காயம்",
    },
    whenTitle: "சம்பவம் எப்போது, எங்கே நடந்தது?",
    date: "சம்பவத் தேதி",
    place: "இடம்",
    placePlaceholder: "எடுத்துக்காட்டு: சந்தைக்கு அருகில் உள்ள பேருந்து நிறுத்தம்",
    detailsTitle: "கூடுதல் விவரங்களைச் சேர்க்கவும்",
    detailsHint:
      "இந்த விவரமே பகுப்பாய்வு செய்யப்படும். முக்கியமானவற்றைச் சேர்க்க இதைத் திருத்தவும்.",
    detailsPlaceholder: "நடந்ததை உங்கள் சொந்த வார்த்தைகளில் விவரியுங்கள்.",
    back: "பின்செல்",
    next: "தொடரவும்",
    analyze: "பொருந்தும் சட்டத்தைக் கண்டறி",
    analyzing: "ஆய்வு நடைபெறுகிறது…",
    resultsTitle: "பொருந்தக்கூடிய குற்றங்கள்",
    noMatch:
      "இன்னும் பொருந்தும் குற்றம் கிடைக்கவில்லை. மேலே கூடுதல் விவரம் சேர்க்கவும் அல்லது குற்றப் பட்டியலைப் பார்க்கவும்.",
    viewFiling: "வழக்கு பதிவு வழிகாட்டியைப் பார்க்கவும்",
  },
  profile: {
    eyebrow: "உங்கள் கணக்கு",
    title: "சுயவிவரம்",
    intro: "உங்கள் கணக்கு விவரங்களும் காட்சி விருப்பங்களும்.",
    accountTitle: "கணக்கு",
    name: "பெயர்",
    email: "மின்னஞ்சல்",
    notSignedIn: "நீங்கள் உள்நுழையவில்லை.",
    preferencesTitle: "விருப்பங்கள்",
    languageLabel: "மொழி",
    languageHint: "பயன்பாட்டு இடைமுகம் மற்றும் குற்றத் தகவலுக்குப் பயன்படுத்தப்படும்.",
    quickLinksTitle: "விரைவு இணைப்புகள்",
    openFiling: "வழக்கு பதிவு வழிகாட்டி",
    openLibrary: "குற்றப் பட்டியல்",
  },
};

const BN: PageStrings = {
  nav: { guided: "ধাপে ধাপে বিবরণ", profile: "প্রোফাইল" },
  guided: {
    eyebrow: "ধাপে ধাপে",
    title: "কী ঘটেছিল বলুন",
    intro:
      "কয়েকটি ছোট প্রশ্নের উত্তর দিন। আপনার উত্তর থেকে আমরা বিবরণ তৈরি করে সম্ভাব্য প্রযোজ্য অপরাধ খুঁজব।",
    stepLabel: (current, total) => `ধাপ ${current} / ${total}`,
    kindTitle: "ঘটনাটি কোন ধরনের ছিল?",
    kinds: {
      theft: "চুরি বা ছিনতাই",
      fraud: "অনলাইন প্রতারণা",
      threat: "হুমকি বা হয়রানি",
      assault: "শারীরিক আক্রমণ বা আঘাত",
    },
    whenTitle: "ঘটনাটি কখন ও কোথায় ঘটেছিল?",
    date: "ঘটনার তারিখ",
    place: "স্থান",
    placePlaceholder: "উদাহরণ: বাজারের কাছের বাস স্টপ",
    detailsTitle: "অতিরিক্ত বিবরণ যোগ করুন",
    detailsHint:
      "এই বিবরণটিই বিশ্লেষণ করা হবে। গুরুত্বপূর্ণ কিছু যোগ করতে এটি সম্পাদনা করুন।",
    detailsPlaceholder: "যা ঘটেছে তা নিজের ভাষায় লিখুন।",
    back: "পিছনে",
    next: "এগিয়ে যান",
    analyze: "প্রযোজ্য আইন খুঁজুন",
    analyzing: "বিশ্লেষণ হচ্ছে…",
    resultsTitle: "সম্ভাব্য প্রযোজ্য অপরাধ",
    noMatch:
      "এখনও কোনো মিলে যাওয়া অপরাধ পাওয়া যায়নি। উপরে আরও বিবরণ যোগ করুন বা অপরাধের তালিকা দেখুন।",
    viewFiling: "মামলা দায়ের নির্দেশিকা দেখুন",
  },
  profile: {
    eyebrow: "আপনার অ্যাকাউন্ট",
    title: "প্রোফাইল",
    intro: "আপনার অ্যাকাউন্টের বিবরণ ও প্রদর্শনের পছন্দ।",
    accountTitle: "অ্যাকাউন্ট",
    name: "নাম",
    email: "ইমেল",
    notSignedIn: "আপনি সাইন ইন করেননি।",
    preferencesTitle: "পছন্দসমূহ",
    languageLabel: "ভাষা",
    languageHint: "অ্যাপের ইন্টারফেস ও অপরাধের তথ্যের জন্য ব্যবহৃত হবে।",
    quickLinksTitle: "দ্রুত লিংক",
    openFiling: "মামলা দায়ের নির্দেশিকা",
    openLibrary: "অপরাধের তালিকা",
  },
};

const TE: PageStrings = {
  nav: { guided: "మార్గదర్శక వివరాలు", profile: "ప్రొఫైల్" },
  guided: {
    eyebrow: "దశల వారీగా",
    title: "ఏమి జరిగిందో చెప్పండి",
    intro:
      "కొన్ని చిన్న ప్రశ్నలకు సమాధానం ఇవ్వండి. మీ సమాధానాల నుంచి వివరణ తయారు చేసి వర్తించే నేరాలను కనుగొంటాము.",
    stepLabel: (current, total) => `దశ ${current} / ${total}`,
    kindTitle: "ఇది ఏ రకమైన సంఘటన?",
    kinds: {
      theft: "దొంగతనం లేదా దోపిడీ",
      fraud: "ఆన్‌లైన్ మోసం",
      threat: "బెదిరింపులు లేదా వేధింపులు",
      assault: "శారీరక దాడి లేదా గాయం",
    },
    whenTitle: "సంఘటన ఎప్పుడు, ఎక్కడ జరిగింది?",
    date: "సంఘటన తేదీ",
    place: "ప్రదేశం",
    placePlaceholder: "ఉదాహరణ: మార్కెట్ దగ్గర బస్ స్టాప్",
    detailsTitle: "ఏవైనా వివరాలు జోడించండి",
    detailsHint:
      "ఈ వివరణనే విశ్లేషిస్తాము. ముఖ్యమైనవి జోడించడానికి దీన్ని సవరించండి.",
    detailsPlaceholder: "జరిగింది మీ స్వంత మాటల్లో వివరించండి.",
    back: "వెనక్కి",
    next: "కొనసాగించు",
    analyze: "వర్తించే చట్టాన్ని కనుగొను",
    analyzing: "విశ్లేషిస్తోంది…",
    resultsTitle: "వర్తించే అవకాశం ఉన్న నేరాలు",
    noMatch:
      "ఇంకా సరిపోలే నేరం కనబడలేదు. పైన మరిన్ని వివరాలు జోడించండి లేదా నేరాల జాబితాను చూడండి.",
    viewFiling: "కేసు దాఖలు మార్గదర్శిని చూడండి",
  },
  profile: {
    eyebrow: "మీ ఖాతా",
    title: "ప్రొఫైల్",
    intro: "మీ ఖాతా వివరాలు మరియు ప్రదర్శన ప్రాధాన్యతలు.",
    accountTitle: "ఖాతా",
    name: "పేరు",
    email: "ఇమెయిల్",
    notSignedIn: "మీరు సైన్ ఇన్ చేయలేదు.",
    preferencesTitle: "ప్రాధాన్యతలు",
    languageLabel: "భాష",
    languageHint: "యాప్ ఇంటర్‌ఫేస్ మరియు నేర సమాచారానికి ఉపయోగించబడుతుంది.",
    quickLinksTitle: "త్వరిత లింకులు",
    openFiling: "కేసు దాఖలు మార్గదర్శిని",
    openLibrary: "నేరాల జాబితా",
  },
};

const KN: PageStrings = {
  nav: { guided: "ಮಾರ್ಗದರ್ಶಿತ ವಿವರ", profile: "ಪ್ರೊಫೈಲ್" },
  guided: {
    eyebrow: "ಹಂತ ಹಂತವಾಗಿ",
    title: "ಏನಾಯಿತು ಎಂದು ತಿಳಿಸಿ",
    intro:
      "ಕೆಲವು ಸಣ್ಣ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ. ನಿಮ್ಮ ಉತ್ತರಗಳಿಂದ ವಿವರಣೆ ರಚಿಸಿ ಅನ್ವಯವಾಗಬಹುದಾದ ಅಪರಾಧಗಳನ್ನು ಹುಡುಕುತ್ತೇವೆ.",
    stepLabel: (current, total) => `ಹಂತ ${current} / ${total}`,
    kindTitle: "ಘಟನೆ ಯಾವ ರೀತಿಯದು?",
    kinds: {
      theft: "ಕಳ್ಳತನ ಅಥವಾ ದರೋಡೆ",
      fraud: "ಆನ್‌ಲೈನ್ ವಂಚನೆ",
      threat: "ಬೆದರಿಕೆ ಅಥವಾ ಕಿರುಕುಳ",
      assault: "ದೈಹಿಕ ಹಲ್ಲೆ ಅಥವಾ ಗಾಯ",
    },
    whenTitle: "ಘಟನೆ ಯಾವಾಗ ಮತ್ತು ಎಲ್ಲಿ ನಡೆಯಿತು?",
    date: "ಘಟನೆಯ ದಿನಾಂಕ",
    place: "ಸ್ಥಳ",
    placePlaceholder: "ಉದಾಹರಣೆ: ಮಾರುಕಟ್ಟೆಯ ಬಳಿಯ ಬಸ್ ನಿಲ್ದಾಣ",
    detailsTitle: "ಹೆಚ್ಚಿನ ವಿವರಗಳನ್ನು ಸೇರಿಸಿ",
    detailsHint:
      "ಈ ವಿವರಣೆಯನ್ನೇ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತದೆ. ಮುಖ್ಯವಾದುದನ್ನು ಸೇರಿಸಲು ಇದನ್ನು ಸಂಪಾದಿಸಿ.",
    detailsPlaceholder: "ನಡೆದದ್ದನ್ನು ನಿಮ್ಮ ಸ್ವಂತ ಮಾತುಗಳಲ್ಲಿ ವಿವರಿಸಿ.",
    back: "ಹಿಂದೆ",
    next: "ಮುಂದುವರಿಸಿ",
    analyze: "ಅನ್ವಯವಾಗುವ ಕಾನೂನು ಹುಡುಕಿ",
    analyzing: "ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ…",
    resultsTitle: "ಅನ್ವಯವಾಗಬಹುದಾದ ಅಪರಾಧಗಳು",
    noMatch:
      "ಇನ್ನೂ ಹೊಂದಾಣಿಕೆಯಾಗುವ ಅಪರಾಧ ಸಿಕ್ಕಿಲ್ಲ. ಮೇಲೆ ಇನ್ನಷ್ಟು ವಿವರ ಸೇರಿಸಿ ಅಥವಾ ಅಪರಾಧಗಳ ಪಟ್ಟಿ ನೋಡಿ.",
    viewFiling: "ಪ್ರಕರಣ ದಾಖಲು ಮಾರ್ಗದರ್ಶಿ ನೋಡಿ",
  },
  profile: {
    eyebrow: "ನಿಮ್ಮ ಖಾತೆ",
    title: "ಪ್ರೊಫೈಲ್",
    intro: "ನಿಮ್ಮ ಖಾತೆಯ ವಿವರಗಳು ಮತ್ತು ಪ್ರದರ್ಶನದ ಆದ್ಯತೆಗಳು.",
    accountTitle: "ಖಾತೆ",
    name: "ಹೆಸರು",
    email: "ಇಮೇಲ್",
    notSignedIn: "ನೀವು ಸೈನ್ ಇನ್ ಆಗಿಲ್ಲ.",
    preferencesTitle: "ಆದ್ಯತೆಗಳು",
    languageLabel: "ಭಾಷೆ",
    languageHint: "ಅಪ್ಲಿಕೇಶನ್ ಇಂಟರ್ಫೇಸ್ ಮತ್ತು ಅಪರಾಧ ಮಾಹಿತಿಗೆ ಬಳಸಲಾಗುತ್ತದೆ.",
    quickLinksTitle: "ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು",
    openFiling: "ಪ್ರಕರಣ ದಾಖಲು ಮಾರ್ಗದರ್ಶಿ",
    openLibrary: "ಅಪರಾಧಗಳ ಪಟ್ಟಿ",
  },
};

const PAGE_UI: Record<LocaleCode, PageStrings> = {
  en: EN,
  hi: HI,
  ta: TA,
  bn: BN,
  te: TE,
  kn: KN,
};

export function usePageStrings(): PageStrings {
  const { locale } = useI18n();
  return PAGE_UI[locale];
}
