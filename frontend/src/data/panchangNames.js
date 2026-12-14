const pair = (en, hi) => ({ en, hi });

export const tithiNames = [
  ["Pratipada", "प्रतिपदा"], ["Dwitiya", "द्वितीया"], ["Tritiya", "तृतीया"], ["Chaturthi", "चतुर्थी"], ["Panchami", "पंचमी"],
  ["Shashthi", "षष्ठी"], ["Saptami", "सप्तमी"], ["Ashtami", "अष्टमी"], ["Navami", "नवमी"], ["Dashami", "दशमी"],
  ["Ekadashi", "एकादशी"], ["Dwadashi", "द्वादशी"], ["Trayodashi", "त्रयोदशी"], ["Chaturdashi", "चतुर्दशी"], ["Purnima", "पूर्णिमा"],
].map(([en, hi]) => pair(en, hi));

export const amavasyaName = pair("Amavasya", "अमावस्या");

export const pakshaNames = { S: pair("Shukla", "शुक्ल"), K: pair("Krishna", "कृष्ण") };

export const monthNames = {
  margashirsha: pair("Margashirsha", "मार्गशीर्ष"),
  pausha: pair("Pausha", "पौष"),
  magha: pair("Magha", "माघ"),
  phalguna: pair("Phalguna", "फाल्गुन"),
  chaitra: pair("Chaitra", "चैत्र"),
};

export const nakshatraHindi = {
  Ashwini: "अश्विनी", Bharani: "भरणी", Krittika: "कृत्तिका", Rohini: "रोहिणी", Mrigashira: "मृगशिरा",
  Ardra: "आर्द्रा", Punarvasu: "पुनर्वसु", Pushya: "पुष्य", Ashlesha: "आश्लेषा", Magha: "मघा",
  "Purva Phalguni": "पूर्वा फाल्गुनी", "Uttara Phalguni": "उत्तरा फाल्गुनी", Hasta: "हस्त", Chitra: "चित्रा",
  Swati: "स्वाति", Vishakha: "विशाखा", Anuradha: "अनुराधा", Jyeshtha: "ज्येष्ठा", Mula: "मूल",
  "Purva Ashadha": "पूर्वाषाढ़ा", "Uttara Ashadha": "उत्तराषाढ़ा", Shravana: "श्रवण", Dhanishtha: "धनिष्ठा",
  Shatabhisha: "शतभिषा", "Purva Bhadrapada": "पूर्वा भाद्रपद", "Uttara Bhadrapada": "उत्तरा भाद्रपद", Revati: "रेवती",
};
