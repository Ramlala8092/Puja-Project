/**
 * Traditional Hindu calendar vocabulary (English + Hindi).
 *
 * These are names, not calculations: every date/time that uses them is derived
 * from the astronomical engine in services/panchang.
 */

export const TITHI_NAMES = [
  { en: "Pratipada", hi: "प्रतिपदा" },
  { en: "Dwitiya", hi: "द्वितीया" },
  { en: "Tritiya", hi: "तृतीया" },
  { en: "Chaturthi", hi: "चतुर्थी" },
  { en: "Panchami", hi: "पंचमी" },
  { en: "Shashthi", hi: "षष्ठी" },
  { en: "Saptami", hi: "सप्तमी" },
  { en: "Ashtami", hi: "अष्टमी" },
  { en: "Navami", hi: "नवमी" },
  { en: "Dashami", hi: "दशमी" },
  { en: "Ekadashi", hi: "एकादशी" },
  { en: "Dwadashi", hi: "द्वादशी" },
  { en: "Trayodashi", hi: "त्रयोदशी" },
  { en: "Chaturdashi", hi: "चतुर्दशी" },
];

export const PURNIMA = { en: "Purnima", hi: "पूर्णिमा" };
export const AMAVASYA = { en: "Amavasya", hi: "अमावस्या" };

export const PAKSHA = {
  shukla: { en: "Shukla Paksha", hi: "शुक्ल पक्ष" },
  krishna: { en: "Krishna Paksha", hi: "कृष्ण पक्ष" },
};

export const NAKSHATRAS = [
  { en: "Ashwini", hi: "अश्विनी" },
  { en: "Bharani", hi: "भरणी" },
  { en: "Krittika", hi: "कृत्तिका" },
  { en: "Rohini", hi: "रोहिणी" },
  { en: "Mrigashira", hi: "मृगशिरा" },
  { en: "Ardra", hi: "आर्द्रा" },
  { en: "Punarvasu", hi: "पुनर्वसु" },
  { en: "Pushya", hi: "पुष्य" },
  { en: "Ashlesha", hi: "आश्लेषा" },
  { en: "Magha", hi: "मघा" },
  { en: "Purva Phalguni", hi: "पूर्व फाल्गुनी" },
  { en: "Uttara Phalguni", hi: "उत्तर फाल्गुनी" },
  { en: "Hasta", hi: "हस्त" },
  { en: "Chitra", hi: "चित्रा" },
  { en: "Swati", hi: "स्वाति" },
  { en: "Vishakha", hi: "विशाखा" },
  { en: "Anuradha", hi: "अनुराधा" },
  { en: "Jyeshtha", hi: "ज्येष्ठा" },
  { en: "Mula", hi: "मूल" },
  { en: "Purva Ashadha", hi: "पूर्वाषाढ़ा" },
  { en: "Uttara Ashadha", hi: "उत्तराषाढ़ा" },
  { en: "Shravana", hi: "श्रवण" },
  { en: "Dhanishta", hi: "धनिष्ठा" },
  { en: "Shatabhisha", hi: "शतभिषा" },
  { en: "Purva Bhadrapada", hi: "पूर्व भाद्रपद" },
  { en: "Uttara Bhadrapada", hi: "उत्तर भाद्रपद" },
  { en: "Revati", hi: "रेवती" },
];

export const YOGAS = [
  { en: "Vishkambha", hi: "विष्कंभ" },
  { en: "Priti", hi: "प्रीति" },
  { en: "Ayushman", hi: "आयुष्मान" },
  { en: "Saubhagya", hi: "सौभाग्य" },
  { en: "Shobhana", hi: "शोभन" },
  { en: "Atiganda", hi: "अतिगंड" },
  { en: "Sukarma", hi: "सुकर्मा" },
  { en: "Dhriti", hi: "धृति" },
  { en: "Shula", hi: "शूल" },
  { en: "Ganda", hi: "गंड" },
  { en: "Vriddhi", hi: "वृद्धि" },
  { en: "Dhruva", hi: "ध्रुव" },
  { en: "Vyaghata", hi: "व्याघात" },
  { en: "Harshana", hi: "हर्षण" },
  { en: "Vajra", hi: "वज्र" },
  { en: "Siddhi", hi: "सिद्धि" },
  { en: "Vyatipata", hi: "व्यतीपात" },
  { en: "Variyana", hi: "वरीयान" },
  { en: "Parigha", hi: "परिघ" },
  { en: "Shiva", hi: "शिव" },
  { en: "Siddha", hi: "सिद्ध" },
  { en: "Sadhya", hi: "साध्य" },
  { en: "Shubha", hi: "शुभ" },
  { en: "Shukla", hi: "शुक्ल" },
  { en: "Brahma", hi: "ब्रह्म" },
  { en: "Indra", hi: "इंद्र" },
  { en: "Vaidhriti", hi: "वैधृति" },
];

export const KARANA_NAMES = [
  { en: "Bava", hi: "बव" },
  { en: "Balava", hi: "बालव" },
  { en: "Kaulava", hi: "कौलव" },
  { en: "Taitila", hi: "तैतिल" },
  { en: "Gara", hi: "गर" },
  { en: "Vanija", hi: "वणिज" },
  { en: "Vishti", hi: "विष्टि" },
  { en: "Shakuni", hi: "शकुनि" },
  { en: "Chatushpada", hi: "चतुष्पद" },
  { en: "Naga", hi: "नाग" },
  { en: "Kimstughna", hi: "किंस्तुघ्न" },
];

export const WEEKDAYS = [
  { en: "Sunday", hi: "रविवार", short: { en: "Sun", hi: "रवि" } },
  { en: "Monday", hi: "सोमवार", short: { en: "Mon", hi: "सोम" } },
  { en: "Tuesday", hi: "मंगलवार", short: { en: "Tue", hi: "मंगल" } },
  { en: "Wednesday", hi: "बुधवार", short: { en: "Wed", hi: "बुध" } },
  { en: "Thursday", hi: "गुरुवार", short: { en: "Thu", hi: "गुरु" } },
  { en: "Friday", hi: "शुक्रवार", short: { en: "Fri", hi: "शुक्र" } },
  { en: "Saturday", hi: "शनिवार", short: { en: "Sat", hi: "शनि" } },
];

/**
 * Recommended weekday worship. These are customary weekly observances, not
 * compulsory fasts - the dashboard labels them as "recommended".
 */
export const WEEKDAY_PUJA = {
  0: {
    deity: { en: "Surya Dev", hi: "सूर्य देव" },
    puja: { en: "Surya Puja", hi: "सूर्य पूजा" },
    slug: "surya-puja",
    note: {
      en: "Sunday is traditionally dedicated to Surya Dev. Offer water (Arghya) at sunrise.",
      hi: "रविवार सूर्य देव को समर्पित माना जाता है। सूर्योदय पर जल अर्घ्य अर्पित करें।",
    },
    emoji: "☀️",
  },
  1: {
    deity: { en: "Lord Shiva", hi: "भगवान शिव" },
    puja: { en: "Shiv Puja", hi: "शिव पूजा" },
    slug: "shiv-puja",
    note: {
      en: "Monday is dedicated to Lord Shiva. Offer water and bilva leaves to the Shivling.",
      hi: "सोमवार भगवान शिव को समर्पित है। शिवलिंग पर जल और बेलपत्र अर्पित करें।",
    },
    emoji: "🔱",
  },
  2: {
    deity: { en: "Lord Hanuman", hi: "हनुमान जी" },
    puja: { en: "Hanuman Puja", hi: "हनुमान पूजा" },
    slug: "hanuman-puja",
    note: {
      en: "Tuesday is devoted to Lord Hanuman. Recite the Hanuman Chalisa with devotion.",
      hi: "मंगलवार हनुमान जी को समर्पित है। श्रद्धापूर्वक हनुमान चालीसा का पाठ करें।",
    },
    emoji: "🚩",
  },
  3: {
    deity: { en: "Lord Ganesha", hi: "भगवान गणेश" },
    puja: { en: "Ganesh Puja", hi: "गणेश पूजा" },
    slug: "ganesh-puja",
    note: {
      en: "Wednesday is dedicated to Lord Ganesha. Offer durva grass and modak.",
      hi: "बुधवार भगवान गणेश को समर्पित है। दूर्वा और मोदक अर्पित करें।",
    },
    emoji: "🐘",
  },
  4: {
    deity: { en: "Vishnu / Brihaspati", hi: "विष्णु / बृहस्पति" },
    puja: { en: "Vishnu Puja", hi: "विष्णु पूजा" },
    slug: "satyanarayan-puja",
    note: {
      en: "Thursday is associated with Lord Vishnu and Brihaspati. Offer yellow flowers and chana dal.",
      hi: "गुरुवार भगवान विष्णु और बृहस्पति से जुड़ा है। पीले फूल और चने की दाल अर्पित करें।",
    },
    emoji: "🪷",
  },
  5: {
    deity: { en: "Lakshmi / Santoshi Mata", hi: "लक्ष्मी / संतोषी माता" },
    puja: { en: "Lakshmi Puja", hi: "लक्ष्मी पूजा" },
    slug: "lakshmi-puja",
    note: {
      en: "Friday is dedicated to Goddess Lakshmi and Santoshi Mata. Light a diya in the evening.",
      hi: "शुक्रवार मां लक्ष्मी और संतोषी माता को समर्पित है। संध्या में दीपक जलाएं।",
    },
    emoji: "🪔",
  },
  6: {
    deity: { en: "Shani Dev / Hanuman", hi: "शनि देव / हनुमान" },
    puja: { en: "Shani Puja", hi: "शनि पूजा" },
    slug: "hanuman-puja",
    note: {
      en: "Saturday is associated with Shani Dev and Hanuman. Offer sesame oil and black sesame.",
      hi: "शनिवार शनि देव और हनुमान जी से जुड़ा है। तिल तेल और काले तिल अर्पित करें।",
    },
    emoji: "🪐",
  },
};

export const LUNAR_MONTHS = [
  { en: "Chaitra", hi: "चैत्र" },
  { en: "Vaishakha", hi: "वैशाख" },
  { en: "Jyeshtha", hi: "ज्येष्ठ" },
  { en: "Ashadha", hi: "आषाढ़" },
  { en: "Shravana", hi: "श्रावण" },
  { en: "Bhadrapada", hi: "भाद्रपद" },
  { en: "Ashwin", hi: "आश्विन" },
  { en: "Kartika", hi: "कार्तिक" },
  { en: "Margashirsha", hi: "मार्गशीर्ष" },
  { en: "Pausha", hi: "पौष" },
  { en: "Magha", hi: "माघ" },
  { en: "Phalguna", hi: "फाल्गुन" },
];

export const RITUS = [
  { en: "Vasant", hi: "वसंत" },
  { en: "Grishma", hi: "ग्रीष्म" },
  { en: "Varsha", hi: "वर्षा" },
  { en: "Sharad", hi: "शरद" },
  { en: "Hemant", hi: "हेमंत" },
  { en: "Shishir", hi: "शिशिर" },
];

/** 0-based zodiac sign names, used for Rashi and Lagna. */
export const RASHIS = [
  { en: "Mesh", hi: "मेष", western: "Aries", symbol: "♈" },
  { en: "Vrishabh", hi: "वृषभ", western: "Taurus", symbol: "♉" },
  { en: "Mithun", hi: "मिथुन", western: "Gemini", symbol: "♊" },
  { en: "Kark", hi: "कर्क", western: "Cancer", symbol: "♋" },
  { en: "Singh", hi: "सिंह", western: "Leo", symbol: "♌" },
  { en: "Kanya", hi: "कन्या", western: "Virgo", symbol: "♍" },
  { en: "Tula", hi: "तुला", western: "Libra", symbol: "♎" },
  { en: "Vrishchik", hi: "वृश्चिक", western: "Scorpio", symbol: "♏" },
  { en: "Dhanu", hi: "धनु", western: "Sagittarius", symbol: "♐" },
  { en: "Makar", hi: "मकर", western: "Capricorn", symbol: "♑" },
  { en: "Kumbh", hi: "कुंभ", western: "Aquarius", symbol: "♒" },
  { en: "Meen", hi: "मीन", western: "Pisces", symbol: "♓" },
];

/**
 * Ekadashi names by Amanta lunar month (index 0 = Chaitra).
 * Order follows the classical list: Kamada/Papmochani, Mohini/Varuthini, ...
 */
export const EKADASHI_NAMES = [
  { shukla: { en: "Kamada Ekadashi", hi: "कामदा एकादशी" }, krishna: { en: "Papmochani Ekadashi", hi: "पापमोचनी एकादशी" } },
  { shukla: { en: "Mohini Ekadashi", hi: "मोहिनी एकादशी" }, krishna: { en: "Varuthini Ekadashi", hi: "वरूथिनी एकादशी" } },
  { shukla: { en: "Nirjala Ekadashi", hi: "निर्जला एकादशी" }, krishna: { en: "Apara Ekadashi", hi: "अपरा एकादशी" } },
  { shukla: { en: "Devshayani Ekadashi", hi: "देवशयनी एकादशी" }, krishna: { en: "Yogini Ekadashi", hi: "योगिनी एकादशी" } },
  { shukla: { en: "Shravana Putrada Ekadashi", hi: "श्रावण पुत्रदा एकादशी" }, krishna: { en: "Kamika Ekadashi", hi: "कामिका एकादशी" } },
  { shukla: { en: "Parivartini Ekadashi", hi: "परिवर्तिनी एकादशी" }, krishna: { en: "Aja Ekadashi", hi: "अजा एकादशी" } },
  { shukla: { en: "Papankusha Ekadashi", hi: "पापांकुशा एकादशी" }, krishna: { en: "Indira Ekadashi", hi: "इंदिरा एकादशी" } },
  { shukla: { en: "Devutthana Ekadashi", hi: "देवउठनी एकादशी" }, krishna: { en: "Rama Ekadashi", hi: "रमा एकादशी" } },
  { shukla: { en: "Mokshada Ekadashi", hi: "मोक्षदा एकादशी" }, krishna: { en: "Utpanna Ekadashi", hi: "उत्पन्ना एकादशी" } },
  { shukla: { en: "Putrada Ekadashi", hi: "पुत्रदा एकादशी" }, krishna: { en: "Saphala Ekadashi", hi: "सफला एकादशी" } },
  { shukla: { en: "Jaya Ekadashi", hi: "जया एकादशी" }, krishna: { en: "Shattila Ekadashi", hi: "षटतिला एकादशी" } },
  { shukla: { en: "Amalaki Ekadashi", hi: "आमलकी एकादशी" }, krishna: { en: "Vijaya Ekadashi", hi: "विजया एकादशी" } },
];

export const CHOGHADIYA_NAMES = {
  Udveg: { en: "Udveg", hi: "उद्वेग", nature: "inauspicious" },
  Char: { en: "Char", hi: "चर", nature: "good" },
  Labh: { en: "Labh", hi: "लाभ", nature: "good" },
  Amrit: { en: "Amrit", hi: "अमृत", nature: "best" },
  Kaal: { en: "Kaal", hi: "काल", nature: "inauspicious" },
  Shubh: { en: "Shubh", hi: "शुभ", nature: "good" },
  Rog: { en: "Rog", hi: "रोग", nature: "inauspicious" },
};

/** Day Choghadiya order, starting at sunrise, indexed by weekday (0 = Sunday). */
export const CHOGHADIYA_DAY = {
  0: ["Udveg", "Char", "Labh", "Amrit", "Kaal", "Shubh", "Rog", "Udveg"],
  1: ["Amrit", "Kaal", "Shubh", "Rog", "Udveg", "Char", "Labh", "Amrit"],
  2: ["Rog", "Udveg", "Char", "Labh", "Amrit", "Kaal", "Shubh", "Rog"],
  3: ["Labh", "Amrit", "Kaal", "Shubh", "Rog", "Udveg", "Char", "Labh"],
  4: ["Shubh", "Rog", "Udveg", "Char", "Labh", "Amrit", "Kaal", "Shubh"],
  5: ["Char", "Labh", "Amrit", "Kaal", "Shubh", "Rog", "Udveg", "Char"],
  6: ["Kaal", "Shubh", "Rog", "Udveg", "Char", "Labh", "Amrit", "Kaal"],
};

/** Night Choghadiya order, starting at sunset, indexed by weekday. */
export const CHOGHADIYA_NIGHT = {
  0: ["Shubh", "Amrit", "Char", "Rog", "Kaal", "Labh", "Udveg", "Shubh"],
  1: ["Char", "Rog", "Kaal", "Labh", "Udveg", "Shubh", "Amrit", "Char"],
  2: ["Kaal", "Labh", "Udveg", "Shubh", "Amrit", "Char", "Rog", "Kaal"],
  3: ["Udveg", "Shubh", "Amrit", "Char", "Rog", "Kaal", "Labh", "Udveg"],
  4: ["Amrit", "Char", "Rog", "Kaal", "Labh", "Udveg", "Shubh", "Amrit"],
  5: ["Rog", "Kaal", "Labh", "Udveg", "Shubh", "Amrit", "Char", "Rog"],
  6: ["Labh", "Udveg", "Shubh", "Amrit", "Char", "Rog", "Kaal", "Labh"],
};

/** Eighth-part daytime segment used for Rahu Kaal / Yamaganda / Gulika. */
export const RAHU_SEGMENT = [8, 2, 7, 5, 6, 4, 3];
export const YAMAGANDA_SEGMENT = [5, 4, 3, 2, 1, 7, 6];
export const GULIKA_SEGMENT = [7, 6, 5, 4, 3, 2, 1];
