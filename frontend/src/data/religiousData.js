// Static SAMPLE snapshot for New Delhi (IST), copied from published Panchangs.
// It is not a live calculation. Replace with the Panchang API in a later phase.
// Sources: satvikly.com (Ekadashi), freepanchang.org (festivals), panchangbodh.com
// (Pradosh), sanatanbodh.in (Sankashti). Regional observance can differ by a day.

export const location = { en: "New Delhi", hi: "नई दिल्ली" };
export const coverage = { from: "2026-12-14", to: "2027-03-31" };

const event = (date, type, en, hi) => ({ date, type, name: { en, hi } });

export const events = [
  event("2026-12-14", "festival", "Vivah Panchami", "विवाह पंचमी"),
  event("2026-12-15", "festival", "Champa Shashthi", "चम्पा षष्ठी"),
  event("2026-12-16", "festival", "Dhanu Sankranti", "धनु संक्रांति"),
  event("2026-12-20", "ekadashi", "Mokshada Ekadashi", "मोक्षदा एकादशी"),
  event("2026-12-20", "festival", "Gita Jayanti", "गीता जयंती"),
  event("2026-12-23", "purnima", "Margashirsha Purnima", "मार्गशीर्ष पूर्णिमा"),
  event("2026-12-23", "festival", "Dattatreya Jayanti", "दत्तात्रेय जयंती"),
  event("2027-01-03", "ekadashi", "Saphala Ekadashi", "सफला एकादशी"),
  event("2027-01-07", "amavasya", "Pausha Amavasya", "पौष अमावस्या"),
  event("2027-01-14", "festival", "Lohri", "लोहड़ी"),
  event("2027-01-15", "festival", "Makar Sankranti", "मकर संक्रांति"),
  event("2027-01-18", "ekadashi", "Pausha Putrada Ekadashi (some observe 19 Jan)", "पौष पुत्रदा एकादशी (कुछ लोग 19 जनवरी को मानते हैं)"),
  event("2027-01-22", "purnima", "Pausha Purnima", "पौष पूर्णिमा"),
  event("2027-02-02", "ekadashi", "Shattila Ekadashi", "षटतिला एकादशी"),
  event("2027-02-06", "amavasya", "Mauni Amavasya", "मौनी अमावस्या"),
  event("2027-02-11", "festival", "Vasant Panchami", "वसंत पंचमी"),
  event("2027-02-17", "ekadashi", "Jaya Ekadashi", "जया एकादशी"),
  event("2027-02-20", "purnima", "Magha Purnima", "माघ पूर्णिमा"),
  event("2027-03-04", "ekadashi", "Vijaya Ekadashi", "विजया एकादशी"),
  event("2027-03-06", "festival", "Maha Shivratri", "महा शिवरात्रि"),
  event("2027-03-08", "amavasya", "Phalguna Amavasya", "फाल्गुन अमावस्या"),
  event("2027-03-18", "ekadashi", "Amalaki Ekadashi", "आमलकी एकादशी"),
  event("2027-03-21", "festival", "Holika Dahan", "होलिका दहन"),
  event("2027-03-22", "purnima", "Phalguna Purnima", "फाल्गुन पूर्णिमा"),
  event("2027-03-22", "festival", "Holi", "होली"),
  event("2026-12-21", "pradosh", "Som Pradosh Vrat", "सोम प्रदोष व्रत"),
  event("2026-12-26", "sankashti", "Akhuratha Sankashti Chaturthi", "अखुरथ संकष्टी चतुर्थी"),
  event("2027-01-05", "pradosh", "Bhaum Pradosh Vrat", "भौम प्रदोष व्रत"),
  event("2027-01-20", "pradosh", "Budh Pradosh Vrat", "बुध प्रदोष व्रत"),
  event("2027-01-25", "sankashti", "Sakat Chauth", "सकट चौथ"),
  event("2027-02-03", "pradosh", "Budh Pradosh Vrat", "बुध प्रदोष व्रत"),
  event("2027-02-18", "pradosh", "Guru Pradosh Vrat", "गुरु प्रदोष व्रत"),
  event("2027-02-24", "sankashti", "Dwijapriya Sankashti Chaturthi", "द्विजप्रिय संकष्टी चतुर्थी"),
  event("2027-03-05", "pradosh", "Shukra Pradosh Vrat", "शुक्र प्रदोष व्रत"),
  event("2027-03-20", "pradosh", "Shani Pradosh Vrat", "शनि प्रदोष व्रत"),
  event("2027-03-25", "sankashti", "Bhalachandra Sankashti Chaturthi", "भालचन्द्र संकष्टी चतुर्थी"),
].sort((a, b) => a.date.localeCompare(b.date));

// Indexed by Date#getDay(): 0 = Sunday. Traditional associations, not mandatory vrats.
export const weekdayPujas = [
  { deity: { en: "Surya Dev", hi: "सूर्य देव" }, pujaId: null },
  { deity: { en: "Lord Shiva", hi: "भगवान शिव" }, pujaId: "maha-shivratri" },
  { deity: { en: "Hanuman Ji", hi: "हनुमान जी" }, pujaId: "hanuman-puja" },
  { deity: { en: "Lord Ganesha", hi: "श्री गणेश" }, pujaId: "ganesh-chaturthi" },
  { deity: { en: "Lord Vishnu", hi: "भगवान विष्णु" }, pujaId: "satyanarayan-vrat" },
  { deity: { en: "Goddess Lakshmi", hi: "माँ लक्ष्मी" }, pujaId: "lakshmi-puja" },
  { deity: { en: "Shani Dev and Hanuman Ji", hi: "शनि देव और हनुमान जी" }, pujaId: "hanuman-puja" },
];
