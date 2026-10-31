import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { OFFENCE_TEXT } from "@/lib/offence-translations";

export const LOCALES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "ta", label: "தமிழ்" },
  { code: "bn", label: "বাংলা" },
  { code: "te", label: "తెలుగు" },
  { code: "kn", label: "ಕನ್ನಡ" },
] as const;

export type LocaleCode = (typeof LOCALES)[number]["code"];

interface UiStrings {
  nav: { analyze: string; library: string; filing: string };
  language: string;
  disclaimer: string;
  common: { punishment: string; documents: string; filingRoute: string };
  flags: {
    punishable: string;
    courtCanConsider: string;
    cognizable: string;
    bailable: string;
  };
  analyze: {
    eyebrow: string;
    title: string;
    intro: string;
    placeholder: string;
    attachPdf: string;
    removePdf: string;
    pdfNotPdf: string;
    pdfTooLarge: string;
    examples: string[];
    analyzing: string;
    submit: string;
    error: string;
    noMatchTitle: string;
    noMatchBody: string;
    resultsTitle: string;
  };
  library: {
    title: string;
    intro: string;
    search: string;
    loading: string;
    noMatch: (query: string) => string;
  };
  filing: {
    title: string;
    intro: string;
    loading: string;
    noDocuments: string;
  };
}

const EN: UiStrings = {
  nav: {
    analyze: "Analyze incident",
    library: "Offence library",
    filing: "Case filing",
  },
  language: "Language",
  disclaimer:
    "Preliminary legal information only. It is not a substitute for advice from a qualified lawyer.",
  common: {
    punishment: "Punishment",
    documents: "Documents for filing",
    filingRoute: "Filing route",
  },
  flags: {
    punishable: "Punishable under law",
    courtCanConsider: "Court can consider the matter",
    cognizable: "Cognizable (police may arrest without warrant)",
    bailable: "Bailable",
  },
  analyze: {
    eyebrow: "Legal guidance in plain language",
    title: "What happened?",
    intro:
      "Ask a question or describe an incident in your own words, about crimes, offences, police procedure, courts, appeals, or filing a case. We will identify the Act and Section that may apply, the punishment, and the documents you need.",
    placeholder:
      "For example: Someone broke into my shop at night and took cash. What is the punishment and how do I file a case?",
    attachPdf: "Attach a PDF",
    removePdf: "Remove PDF",
    pdfNotPdf: "Please choose a PDF file.",
    pdfTooLarge: "The PDF must be 10 MB or smaller.",
    examples: [
      "Someone took my phone from my bag in the bus.",
      "A person received money online and never delivered the goods.",
      "My neighbour keeps sending threatening messages to kill me.",
    ],
    analyzing: "Analyzing…",
    submit: "Find applicable law",
    error: "We could not analyze this incident. Please try again.",
    noMatchTitle: "No matching offence found",
    noMatchBody:
      "Try describing the actions in more detail, or browse the Offence library.",
    resultsTitle: "Likely applicable offences",
  },
  library: {
    title: "Offence library",
    intro:
      "Browse offences, the Act and Section they fall under, and their punishments.",
    search: "Search by offence, Act or Section",
    loading: "Loading offences…",
    noMatch: (query) => `No offences match “${query}”.`,
  },
  filing: {
    title: "Case filing guide",
    intro:
      "Choose an offence to see the documents usually needed and where to file them.",
    loading: "Loading…",
    noDocuments: "No documents listed for this offence yet.",
  },
};

const UI: Record<LocaleCode, UiStrings> = {
  en: EN,
  hi: {
    nav: {
      analyze: "घटना का विश्लेषण",
      library: "अपराध सूची",
      filing: "मामला दर्ज करना",
    },
    language: "भाषा",
    disclaimer:
      "यह केवल प्रारंभिक कानूनी जानकारी है। यह किसी योग्य वकील की सलाह का विकल्प नहीं है।",
    common: {
      punishment: "सज़ा",
      documents: "मामला दर्ज करने के दस्तावेज़",
      filingRoute: "दर्ज करने का तरीका",
    },
    flags: {
      punishable: "कानून के तहत दंडनीय",
      courtCanConsider: "अदालत मामले पर विचार कर सकती है",
      cognizable: "संज्ञेय (पुलिस बिना वारंट गिरफ़्तार कर सकती है)",
      bailable: "जमानती",
    },
    analyze: {
      eyebrow: "सरल भाषा में कानूनी मार्गदर्शन",
      title: "क्या हुआ था?",
      intro:
        "घटना को अपने शब्दों में लिखें। हम वह अधिनियम और धारा बताएँगे जो लागू हो सकती है, उसकी सज़ा, और मामला दर्ज करने के लिए आवश्यक दस्तावेज़।",
      placeholder:
        "उदाहरण: रात में किसी ने मेरी दुकान का ताला तोड़कर काउंटर से नकदी ले ली।",
      attachPdf: "PDF संलग्न करें",
      removePdf: "PDF हटाएँ",
      pdfNotPdf: "कृपया PDF फ़ाइल चुनें।",
      pdfTooLarge: "PDF 10 MB या उससे छोटी होनी चाहिए।",
      examples: [
        "किसी ने बस में मेरा फ़ोन मेरे बैग से निकाल लिया।",
        "किसी व्यक्ति ने ऑनलाइन पैसे लिए और सामान कभी नहीं दिया।",
        "मेरा पड़ोसी मुझे जान से मारने की धमकी वाले संदेश भेजता रहता है।",
      ],
      analyzing: "विश्लेषण हो रहा है…",
      submit: "लागू कानून खोजें",
      error: "हम इस घटना का विश्लेषण नहीं कर सके। कृपया फिर से प्रयास करें।",
      noMatchTitle: "कोई मेल खाने वाला अपराध नहीं मिला",
      noMatchBody:
        "घटना को अधिक विस्तार से लिखने का प्रयास करें, या अपराध सूची देखें।",
      resultsTitle: "संभावित लागू अपराध",
    },
    library: {
      title: "अपराध सूची",
      intro: "अपराध, उनके अधिनियम और धारा, और उनकी सज़ा देखें।",
      search: "अपराध, अधिनियम या धारा से खोजें",
      loading: "अपराध लोड हो रहे हैं…",
      noMatch: (query) => `“${query}” से कोई अपराध मेल नहीं खाता।`,
    },
    filing: {
      title: "मामला दर्ज करने की मार्गदर्शिका",
      intro:
        "कोई अपराध चुनें और देखें कि आम तौर पर कौन से दस्तावेज़ चाहिए और उन्हें कहाँ दर्ज करना है।",
      loading: "लोड हो रहा है…",
      noDocuments: "इस अपराध के लिए अभी कोई दस्तावेज़ सूचीबद्ध नहीं है।",
    },
  },
  ta: {
    nav: {
      analyze: "சம்பவ பகுப்பாய்வு",
      library: "குற்றப் பட்டியல்",
      filing: "வழக்கு பதிவு",
    },
    language: "மொழி",
    disclaimer:
      "இது ஆரம்ப சட்டத் தகவல் மட்டுமே. தகுதியான வழக்கறிஞரின் ஆலோசனைக்கு மாற்றாகாது.",
    common: {
      punishment: "தண்டனை",
      documents: "வழக்கு பதிவுக்கான ஆவணங்கள்",
      filingRoute: "பதிவு செய்யும் வழி",
    },
    flags: {
      punishable: "சட்டப்படி தண்டனைக்குரியது",
      courtCanConsider: "நீதிமன்றம் இந்த விஷயத்தை பரிசீலிக்க முடியும்",
      cognizable: "கண்டறியக்கூடியது (காவல்துறை வாரண்ட் இல்லாமல் கைது செய்யலாம்)",
      bailable: "ஜாமீனில் விடுவிக்கத்தக்கது",
    },
    analyze: {
      eyebrow: "எளிய மொழியில் சட்ட வழிகாட்டுதல்",
      title: "என்ன நடந்தது?",
      intro:
        "சம்பவத்தை உங்கள் சொந்த வார்த்தைகளில் விவரியுங்கள். பொருந்தக்கூடிய சட்டப் பிரிவு, தண்டனை, மற்றும் வழக்கு பதிவு செய்ய தேவையான ஆவணங்களை நாங்கள் அடையாளம் காண்போம்.",
      placeholder:
        "எடுத்துக்காட்டு: இரவில் யாரோ என் கடையை உடைத்து கல்லாவிலிருந்து பணத்தை எடுத்துச் சென்றார்கள்.",
      attachPdf: "PDF இணைக்கவும்",
      removePdf: "PDF ஐ அகற்று",
      pdfNotPdf: "தயவுசெய்து PDF கோப்பைத் தேர்ந்தெடுக்கவும்.",
      pdfTooLarge: "PDF 10 MB அல்லது அதற்குக் குறைவாக இருக்க வேண்டும்.",
      examples: [
        "பேருந்தில் என் பையிலிருந்து யாரோ என் தொலைபேசியை எடுத்துச் சென்றார்கள்.",
        "ஒருவர் ஆன்லைனில் பணம் பெற்றார், ஆனால் பொருளை ஒருபோதும் அனுப்பவில்லை.",
        "என் அண்டை வீட்டார் என்னைக் கொல்லப்போவதாக மிரட்டும் செய்திகளை தொடர்ந்து அனுப்புகிறார்.",
      ],
      analyzing: "ஆய்வு நடைபெறுகிறது…",
      submit: "பொருந்தும் சட்டத்தைக் கண்டறி",
      error:
        "இந்த சம்பவத்தை எங்களால் பகுப்பாய்வு செய்ய முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
      noMatchTitle: "பொருந்தும் குற்றம் எதுவும் கிடைக்கவில்லை",
      noMatchBody:
        "சம்பவத்தை இன்னும் விரிவாக விவரிக்கவும், அல்லது குற்றப் பட்டியலைப் பார்க்கவும்.",
      resultsTitle: "பொருந்தக்கூடிய குற்றங்கள்",
    },
    library: {
      title: "குற்றப் பட்டியல்",
      intro:
        "குற்றங்கள், அவை வரும் சட்டம் மற்றும் பிரிவு, மற்றும் அவற்றின் தண்டனைகளை உலாவுங்கள்.",
      search: "குற்றம், சட்டம் அல்லது பிரிவு மூலம் தேடுக",
      loading: "குற்றங்கள் ஏற்றப்படுகின்றன…",
      noMatch: (query) => `“${query}” உடன் பொருந்தும் குற்றங்கள் இல்லை.`,
    },
    filing: {
      title: "வழக்கு பதிவு வழிகாட்டி",
      intro:
        "ஒரு குற்றத்தைத் தேர்ந்தெடுத்து பொதுவாக தேவைப்படும் ஆவணங்கள் மற்றும் பதிவு செய்ய வேண்டிய இடத்தைப் பாருங்கள்.",
      loading: "ஏற்றப்படுகிறது…",
      noDocuments: "இந்தக் குற்றத்திற்கு இதுவரை ஆவணங்கள் எதுவும் பட்டியலிடப்படவில்லை.",
    },
  },
  bn: {
    nav: {
      analyze: "ঘটনা বিশ্লেষণ",
      library: "অপরাধের তালিকা",
      filing: "মামলা দায়ের",
    },
    language: "ভাষা",
    disclaimer:
      "এটি শুধুমাত্র প্রাথমিক আইনি তথ্য। এটি একজন যোগ্য আইনজীবীর পরামর্শের বিকল্প নয়।",
    common: {
      punishment: "শাস্তি",
      documents: "মামলা দায়েরের নথিপত্র",
      filingRoute: "দায়েরের উপায়",
    },
    flags: {
      punishable: "আইনে দণ্ডনীয়",
      courtCanConsider: "আদালত বিষয়টি বিবেচনা করতে পারে",
      cognizable: "আমলযোগ্য (পুলিশ ওয়ারেন্ট ছাড়া গ্রেপ্তার করতে পারে)",
      bailable: "জামিনযোগ্য",
    },
    analyze: {
      eyebrow: "সহজ ভাষায় আইনি নির্দেশিকা",
      title: "কী ঘটেছিল?",
      intro:
        "ঘটনাটি আপনার নিজের ভাষায় লিখুন। প্রযোজ্য হতে পারে এমন আইন ও ধারা, শাস্তি, এবং মামলা দায়েরের জন্য প্রয়োজনীয় নথিপত্র আমরা জানাব।",
      placeholder:
        "উদাহরণ: রাতে কেউ আমার দোকানের তালা ভেঙে কাউন্টার থেকে টাকা নিয়ে গেছে।",
      attachPdf: "PDF যুক্ত করুন",
      removePdf: "PDF সরান",
      pdfNotPdf: "অনুগ্রহ করে একটি PDF ফাইল বেছে নিন।",
      pdfTooLarge: "PDF ১০ MB বা তার চেয়ে ছোট হতে হবে।",
      examples: [
        "বাসে আমার ব্যাগ থেকে কেউ আমার ফোন নিয়ে গেছে।",
        "একজন অনলাইনে টাকা পেয়েছে কিন্তু পণ্য কখনও পাঠায়নি।",
        "আমার প্রতিবেশী আমাকে খুনের হুমকি দিয়ে ক্রমাগত বার্তা পাঠাচ্ছে।",
      ],
      analyzing: "বিশ্লেষণ হচ্ছে…",
      submit: "প্রযোজ্য আইন খুঁজুন",
      error: "আমরা এই ঘটনাটি বিশ্লেষণ করতে পারিনি। আবার চেষ্টা করুন।",
      noMatchTitle: "কোনো মিলে যাওয়া অপরাধ পাওয়া যায়নি",
      noMatchBody:
        "ঘটনাটি আরও বিস্তারিতভাবে লিখে দেখুন, অথবা অপরাধের তালিকা দেখুন।",
      resultsTitle: "সম্ভাব্য প্রযোজ্য অপরাধ",
    },
    library: {
      title: "অপরাধের তালিকা",
      intro:
        "অপরাধ, সেগুলি যে আইন ও ধারার অধীনে পড়ে এবং তাদের শাস্তি দেখুন।",
      search: "অপরাধ, আইন বা ধারা দিয়ে খুঁজুন",
      loading: "অপরাধ লোড হচ্ছে…",
      noMatch: (query) => `“${query}”-এর সঙ্গে কোনো অপরাধ মেলেনি।`,
    },
    filing: {
      title: "মামলা দায়ের নির্দেশিকা",
      intro:
        "একটি অপরাধ বেছে নিন এবং সাধারণত কী কী নথি লাগে ও কোথায় দায়ের করতে হয় তা দেখুন।",
      loading: "লোড হচ্ছে…",
      noDocuments: "এই অপরাধের জন্য এখনও কোনো নথি তালিকাভুক্ত নেই।",
    },
  },
  te: {
    nav: {
      analyze: "సంఘటన విశ్లేషణ",
      library: "నేరాల జాబితా",
      filing: "కేసు దాఖలు",
    },
    language: "భాష",
    disclaimer:
      "ఇది ప్రాథమిక చట్ట సమాచారం మాత్రమే. అర్హత కలిగిన న్యాయవాది సలహాకు ఇది ప్రత్యామ్నాయం కాదు.",
    common: {
      punishment: "శిక్ష",
      documents: "కేసు దాఖలు కోసం పత్రాలు",
      filingRoute: "దాఖలు చేయు విధానం",
    },
    flags: {
      punishable: "చట్టం ప్రకారం శిక్షార్హం",
      courtCanConsider: "ఈ విషయాన్ని కోర్టు పరిగణించగలదు",
      cognizable: "సంజ్ఞేయం (పోలీసులు వారెంట్ లేకుండా అరెస్ట్ చేయగలరు)",
      bailable: "బెయిల్ పొందదగినది",
    },
    analyze: {
      eyebrow: "సరళమైన భాషలో చట్టపరమైన మార్గదర్శకత్వం",
      title: "ఏమి జరిగింది?",
      intro:
        "సంఘటనను మీ స్వంత మాటల్లో వివరించండి. వర్తించే చట్టం మరియు సెక్షన్, శిక్ష, కేసు దాఖలుకు అవసరమైన పత్రాలను మేము చూపిస్తాము.",
      placeholder:
        "ఉదాహరణ: రాత్రి ఎవరో నా దుకాణం తాళం పగలగొట్టి కౌంటర్ నుంచి డబ్బు తీసుకెళ్లారు.",
      attachPdf: "PDF జత చేయండి",
      removePdf: "PDF తొలగించు",
      pdfNotPdf: "దయచేసి PDF ఫైల్‌ను ఎంచుకోండి.",
      pdfTooLarge: "PDF 10 MB లేదా అంతకంటే చిన్నదిగా ఉండాలి.",
      examples: [
        "బస్సులో ఎవరో నా బ్యాగ్ నుంచి నా ఫోన్ తీసుకెళ్లారు.",
        "ఒక వ్యక్తి ఆన్‌లైన్‌లో డబ్బు తీసుకున్నాడు కానీ వస్తువు ఇవ్వలేదు.",
        "నా పొరుగువాడు నన్ను చంపుతానని బెదిరించే సందేశాలు పంపుతూనే ఉన్నాడు.",
      ],
      analyzing: "విశ్లేషిస్తోంది…",
      submit: "వర్తించే చట్టాన్ని కనుగొను",
      error:
        "ఈ సంఘటనను మేము విశ్లేషించలేకపోయాము. దయచేసి మళ్లీ ప్రయత్నించండి.",
      noMatchTitle: "సరిపోలే నేరం కనబడలేదు",
      noMatchBody:
        "సంఘటనను మరింత వివరంగా రాయండి, లేదా నేరాల జాబితాను చూడండి.",
      resultsTitle: "వర్తించే అవకాశం ఉన్న నేరాలు",
    },
    library: {
      title: "నేరాల జాబితా",
      intro:
        "నేరాలు, అవి వచ్చే చట్టం మరియు సెక్షన్, వాటి శిక్షలను చూడండి.",
      search: "నేరం, చట్టం లేదా సెక్షన్ ద్వారా వెతకండి",
      loading: "నేరాలు లోడ్ అవుతున్నాయి…",
      noMatch: (query) => `“${query}”కు సరిపోయే నేరాలు లేవు.`,
    },
    filing: {
      title: "కేసు దాఖలు మార్గదర్శిని",
      intro:
        "ఒక నేరాన్ని ఎంచుకుని సాధారణంగా అవసరమయ్యే పత్రాలు మరియు ఎక్కడ దాఖలు చేయాలో చూడండి.",
      loading: "లోడ్ అవుతోంది…",
      noDocuments: "ఈ నేరానికి ఇంకా పత్రాలు జాబితా చేయబడలేదు.",
    },
  },
  kn: {
    nav: {
      analyze: "ಘಟನೆಯ ವಿಶ್ಲೇಷಣೆ",
      library: "ಅಪರಾಧಗಳ ಪಟ್ಟಿ",
      filing: "ಪ್ರಕರಣ ದಾಖಲು",
    },
    language: "ಭಾಷೆ",
    disclaimer:
      "ಇದು ಪ್ರಾಥಮಿಕ ಕಾನೂನು ಮಾಹಿತಿ ಮಾತ್ರ. ಅರ್ಹ ವಕೀಲರ ಸಲಹೆಗೆ ಇದು ಬದಲಿಯಲ್ಲ.",
    common: {
      punishment: "ಶಿಕ್ಷೆ",
      documents: "ಪ್ರಕರಣ ದಾಖಲಿಸಲು ದಾಖಲೆಗಳು",
      filingRoute: "ದಾಖಲಿಸುವ ವಿಧಾನ",
    },
    flags: {
      punishable: "ಕಾನೂನಿನ ಪ್ರಕಾರ ಶಿಕ್ಷಾರ್ಹ",
      courtCanConsider: "ನ್ಯಾಯಾಲಯ ಪ್ರಕರಣವನ್ನು ಪರಿಗಣಿಸಬಹುದು",
      cognizable: "ಸಂಜ್ಞೇಯ (ಪೊಲೀಸರು ವಾರಂಟ್ ಇಲ್ಲದೆ ಬಂಧಿಸಬಹುದು)",
      bailable: "ಜಾಮೀನು ನೀಡಬಹುದಾದ",
    },
    analyze: {
      eyebrow: "ಸರಳ ಭಾಷೆಯಲ್ಲಿ ಕಾನೂನು ಮಾರ್ಗದರ್ಶನ",
      title: "ಏನಾಯಿತು?",
      intro:
        "ಘಟನೆಯನ್ನು ನಿಮ್ಮ ಸ್ವಂತ ಮಾತುಗಳಲ್ಲಿ ವಿವರಿಸಿ. ಅನ್ವಯವಾಗಬಹುದಾದ ಕಾಯ್ದೆ ಮತ್ತು ಕಲಂ, ಶಿಕ್ಷೆ ಮತ್ತು ಪ್ರಕರಣ ದಾಖಲಿಸಲು ಬೇಕಾದ ದಾಖಲೆಗಳನ್ನು ನಾವು ತೋರಿಸುತ್ತೇವೆ.",
      placeholder:
        "ಉದಾಹರಣೆ: ರಾತ್ರಿ ಯಾರೋ ನನ್ನ ಅಂಗಡಿಯ ಬೀಗ ಮುರಿದು ಕೌಂಟರ್‌ನಿಂದ ಹಣ ತೆಗೆದುಕೊಂಡು ಹೋದರು.",
      attachPdf: "PDF ಲಗತ್ತಿಸಿ",
      removePdf: "PDF ತೆಗೆದುಹಾಕಿ",
      pdfNotPdf: "ದಯವಿಟ್ಟು PDF ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ.",
      pdfTooLarge: "PDF 10 MB ಅಥವಾ ಅದಕ್ಕಿಂತ ಚಿಕ್ಕದಾಗಿರಬೇಕು.",
      examples: [
        "ಬಸ್ಸಿನಲ್ಲಿ ಯಾರೋ ನನ್ನ ಬ್ಯಾಗ್‌ನಿಂದ ಫೋನ್ ತೆಗೆದುಕೊಂಡರು.",
        "ಒಬ್ಬ ವ್ಯಕ್ತಿ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಹಣ ಪಡೆದರು ಆದರೆ ಸರಕು ಕೊಡಲಿಲ್ಲ.",
        "ನನ್ನ ನೆರೆಯವರು ನನ್ನನ್ನು ಕೊಲ್ಲುವ ಬೆದರಿಕೆಯ ಸಂದೇಶಗಳನ್ನು ಕಳುಹಿಸುತ್ತಿದ್ದಾರೆ.",
      ],
      analyzing: "ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ…",
      submit: "ಅನ್ವಯವಾಗುವ ಕಾನೂನು ಹುಡುಕಿ",
      error: "ಈ ಘಟನೆಯನ್ನು ನಾವು ವಿಶ್ಲೇಷಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      noMatchTitle: "ಹೊಂದಾಣಿಕೆಯಾಗುವ ಅಪರಾಧ ಸಿಕ್ಕಿಲ್ಲ",
      noMatchBody:
        "ಘಟನೆಯನ್ನು ಇನ್ನಷ್ಟು ವಿವರವಾಗಿ ಬರೆಯಿರಿ, ಅಥವಾ ಅಪರಾಧಗಳ ಪಟ್ಟಿಯನ್ನು ನೋಡಿ.",
      resultsTitle: "ಅನ್ವಯವಾಗಬಹುದಾದ ಅಪರಾಧಗಳು",
    },
    library: {
      title: "ಅಪರಾಧಗಳ ಪಟ್ಟಿ",
      intro:
        "ಅಪರಾಧಗಳು, ಅವು ಬರುವ ಕಾಯ್ದೆ ಮತ್ತು ಕಲಂ, ಮತ್ತು ಅವುಗಳ ಶಿಕ್ಷೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ.",
      search: "ಅಪರಾಧ, ಕಾಯ್ದೆ ಅಥವಾ ಕಲಂ ಮೂಲಕ ಹುಡುಕಿ",
      loading: "ಅಪರಾಧಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ…",
      noMatch: (query) => `“${query}” ಗೆ ಹೊಂದುವ ಅಪರಾಧಗಳಿಲ್ಲ.`,
    },
    filing: {
      title: "ಪ್ರಕರಣ ದಾಖಲು ಮಾರ್ಗದರ್ಶಿ",
      intro:
        "ಒಂದು ಅಪರಾಧವನ್ನು ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ಸಾಮಾನ್ಯವಾಗಿ ಬೇಕಾಗುವ ದಾಖಲೆಗಳು ಹಾಗೂ ದಾಖಲಿಸಬೇಕಾದ ಸ್ಥಳವನ್ನು ನೋಡಿ.",
      loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ…",
      noDocuments: "ಈ ಅಪರಾಧಕ್ಕೆ ಇನ್ನೂ ದಾಖಲೆಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡಲಾಗಿಲ್ಲ.",
    },
  },
};

interface OffenceLike {
  id: string;
  title: string;
  summary: string;
  punishment: string;
}

interface I18nValue {
  locale: LocaleCode;
  setLocale: (locale: LocaleCode) => void;
  t: UiStrings;
  localizeOffence: <T extends OffenceLike>(offence: T) => T;
}

const STORAGE_KEY = "crimepulse-locale";

const I18nContext = createContext<I18nValue | null>(null);

function isLocaleCode(value: string | null): value is LocaleCode {
  return LOCALES.some((locale) => locale.code === value);
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<LocaleCode>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLocaleCode(saved)) setLocaleState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: LocaleCode) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    setLocaleState(next);
  }, []);

  const value = useMemo<I18nValue>(
    () => ({
      locale,
      setLocale,
      t: UI[locale],
      localizeOffence: (offence) => {
        if (locale === "en") return offence;
        const text = OFFENCE_TEXT[offence.id]?.[locale];
        return text ? { ...offence, ...text } : offence;
      },
    }),
    [locale, setLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside I18nProvider");
  return value;
}
