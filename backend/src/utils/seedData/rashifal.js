/**
 * Rashifal seed content.
 *
 * This is ILLUSTRATIVE cultural content for a devotional app, written for the
 * demo. It is not a scientific prediction and the API always returns the
 * `disclaimer` field so the UI can label it honestly.
 */
const r = (overall, career, health, finance, love) => ({
  overall,
  career,
  health,
  finance,
  love,
});

const en = (daily, weekly, monthly) => ({ daily, weekly, monthly });
const hi = (daily, weekly, monthly) => ({ daily, weekly, monthly });

export const rashifalSeed = [
  {
    sign: "mesh",
    order: 1,
    name: { en: "Mesh", hi: "मेष" },
    western: "Aries",
    symbol: "♈",
    element: { en: "Fire", hi: "अग्नि" },
    luckyNumber: 9,
    luckyColor: { en: "Red", hi: "लाल" },
    periods: {
      en: en(
        r("A day to begin something you have postponed. Keep the first step small.", "A pending decision at work can be taken with confidence today.", "Energy is high; avoid skipping meals.", "A small expense is likely; plan it instead of avoiding it.", "A frank conversation clears a misunderstanding."),
        r("Steady progress is favoured this week; finish what you start.", "Teamwork brings better results than working alone.", "Sleep on time to keep your energy steady.", "Avoid impulse purchases mid-week.", "Make time for a family meal."),
        r("This month rewards patience and follow-through.", "A new responsibility may come your way; accept it thoughtfully.", "Include daily walking in your routine.", "Track small savings carefully.", "Old differences can be resolved with kindness."),
      ),
      hi: hi(
        r("आज टाला हुआ कार्य शुरू करने का अच्छा दिन है। पहला कदम छोटा रखें।", "कार्यक्षेत्र में लंबित निर्णय आत्मविश्वास से लिया जा सकता है।", "ऊर्जा अधिक है; भोजन न छोड़ें।", "छोटा खर्च संभव है; उसे टालें नहीं, योजना बनाएं।", "स्पष्ट बातचीत से गलतफहमी दूर होगी।"),
        r("इस सप्ताह धीमी लेकिन स्थिर प्रगति शुभ है; काम पूरा करें।", "अकेले काम करने से अधिक टीम के साथ सफलता मिलेगी।", "ऊर्जा बनाए रखने के लिए समय पर सोएं।", "सप्ताह के मध्य में बिना सोचे खरीदारी से बचें।", "परिवार के साथ भोजन का समय निकालें।"),
        r("यह माह धैर्य और कार्य पूर्ण करने का फल देगा।", "नई जिम्मेदारी मिल सकती है; सोच-समझकर स्वीकार करें।", "दैनिक सैर को दिनचर्या में शामिल करें।", "छोटी बचत का हिसाब रखें।", "पुराने मतभेद दया और समझ से दूर होंगे।"),
      ),
    },
  },
  {
    sign: "vrishabh",
    order: 2,
    name: { en: "Vrishabh", hi: "वृषभ" },
    western: "Taurus",
    symbol: "♉",
    element: { en: "Earth", hi: "पृथ्वी" },
    luckyNumber: 6,
    luckyColor: { en: "White", hi: "सफेद" },
    periods: {
      en: en(
        r("A calm day for routine work. Consistency matters more than speed.", "Complete documentation and pending paperwork today.", "A slow morning walk will help your digestion.", "Money matters stay stable; avoid lending for now.", "A quiet evening with family restores harmony."),
        r("Your patience is tested but rewarded by the weekend.", "A senior colleague may offer useful guidance.", "Reduce screen time before sleeping.", "A planned purchase can wait a few days.", "Listen more than you speak in a family matter."),
        r("The month favours building rather than changing.", "Steady effort will be noticed by the right people.", "Pay attention to your daily routine and rest.", "Review subscriptions and small recurring costs.", "Small gestures strengthen your closest relationship."),
      ),
      hi: hi(
        r("नियमित कार्यों के लिए शांत दिन है। गति से अधिक निरंतरता महत्वपूर्ण है।", "आज दस्तावेज और लंबित कागजी कार्य पूरे करें।", "सुबह की धीमी सैर पाचन के लिए लाभदायक है।", "आर्थिक स्थिति स्थिर है; अभी उधार देने से बचें।", "परिवार के साथ शांत संध्या सामंजस्य बढ़ाएगी।"),
        r("इस सप्ताह धैर्य की परीक्षा होगी, पर सप्ताहांत तक लाभ मिलेगा।", "वरिष्ठ सहयोगी से उपयोगी मार्गदर्शन मिल सकता है।", "सोने से पहले स्क्रीन का समय कम करें।", "योजनाबद्ध खरीदारी कुछ दिन टाल सकते हैं।", "पारिवारिक बात में बोलने से अधिक सुनें।"),
        r("यह माह बदलाव से अधिक निर्माण का है।", "स्थिर प्रयास सही लोगों का ध्यान खींचेगा।", "दिनचर्या और विश्राम पर ध्यान दें।", "सदस्यता और छोटे मासिक खर्चों की समीक्षा करें।", "छोटे प्रयास निकट संबंधों को मजबूत करेंगे।"),
      ),
    },
  },
  {
    sign: "mithun",
    order: 3,
    name: { en: "Mithun", hi: "मिथुन" },
    western: "Gemini",
    symbol: "♊",
    element: { en: "Air", hi: "वायु" },
    luckyNumber: 5,
    luckyColor: { en: "Green", hi: "हरा" },
    periods: {
      en: en(
        r("Good day for learning and conversation. Write down what you want to finish.", "A message or call may bring new work.", "Fresh air and a short break will clear your head.", "A small payment may come in unexpectedly.", "An honest apology repairs a small hurt."),
        r("Many tasks at once; choose the two that matter most.", "Networking brings a helpful introduction.", "Avoid skipping breakfast on busy mornings.", "Keep receipts organised this week.", "Plan a light outing together."),
        r("The month rewards clear communication and finishing tasks.", "A skill you learn now will be useful later.", "Balance busy days with proper rest.", "Set a simple budget and follow it.", "A meaningful conversation deepens trust."),
      ),
      hi: hi(
        r("सीखने और बातचीत के लिए अच्छा दिन है। जो पूरा करना है उसे लिख लें।", "किसी संदेश या कॉल से नया काम मिल सकता है।", "खुली हवा और छोटा विराम मन को साफ करेगा।", "अचानक छोटा भुगतान मिल सकता है।", "ईमानदार क्षमा छोटी नाराजगी दूर करेगी।"),
        r("एक साथ कई काम होंगे; दो सबसे महत्वपूर्ण चुनें।", "संपर्क से उपयोगी परिचय मिलेगा।", "व्यस्त सुबह नाश्ता न छोड़ें।", "इस सप्ताह रसीदें व्यवस्थित रखें।", "साथ में हल्की सैर की योजना बनाएं।"),
        r("यह माह स्पष्ट संवाद और कार्य पूर्ण करने का फल देगा।", "अभी सीखा कौशल आगे काम आएगा।", "व्यस्त दिनों में उचित विश्राम रखें।", "सरल बजट बनाकर उसका पालन करें।", "सार्थक बातचीत विश्वास बढ़ाएगी।"),
      ),
    },
  },
  {
    sign: "kark",
    order: 4,
    name: { en: "Kark", hi: "कर्क" },
    western: "Cancer",
    symbol: "♋",
    element: { en: "Water", hi: "जल" },
    luckyNumber: 2,
    luckyColor: { en: "Silver", hi: "चांदी जैसा सफेद" },
    periods: {
      en: en(
        r("A home-focused day. Small acts of care bring the most peace.", "Work from a familiar routine and avoid overcommitting.", "Warm water and an early dinner suit you today.", "A household expense is due; check it once.", "A family member may need your patient listening."),
        r("Emotional balance returns after mid-week.", "Complete pending work before starting new tasks.", "Gentle stretching will help your back.", "Set aside a little for a family need.", "A heartfelt note or call will mean a lot."),
        r("This month favours home, family and quiet growth.", "Consistency at work will be noticed.", "Protect your sleep and meal times.", "Avoid unplanned large purchases.", "Old bonds deepen with small consistent gestures."),
      ),
      hi: hi(
        r("आज घर और परिवार पर ध्यान दें। छोटे स्नेहपूर्ण कार्य सबसे अधिक शांति देंगे।", "परिचित दिनचर्या से काम करें और अधिक जिम्मेदारी न लें।", "आज गर्म पानी और समय पर हल्का रात्रि भोजन लाभदायक है।", "घर का कोई खर्च देय है; एक बार जांच लें।", "परिवार के किसी सदस्य को आपकी धैर्यपूर्ण सुनने की आवश्यकता हो सकती है।"),
        r("सप्ताह के मध्य के बाद भावनात्मक संतुलन लौटेगा।", "नया काम शुरू करने से पहले लंबित कार्य पूरा करें।", "हल्का व्यायाम कमर के लिए लाभदायक होगा।", "परिवार की आवश्यकता के लिए थोड़ा धन बचाएं।", "दिल से लिखा संदेश या कॉल बहुत मायने रखेगा।"),
        r("यह माह घर, परिवार और शांत विकास का है।", "कार्य में निरंतरता पर ध्यान दिया जाएगा।", "नींद और भोजन का समय सुरक्षित रखें।", "बिना योजना बड़ी खरीदारी से बचें।", "छोटे निरंतर प्रयास पुराने संबंध गहरे करेंगे।"),
      ),
    },
  },
  {
    sign: "singh",
    order: 5,
    name: { en: "Singh", hi: "सिंह" },
    western: "Leo",
    symbol: "♌",
    element: { en: "Fire", hi: "अग्नि" },
    luckyNumber: 1,
    luckyColor: { en: "Golden", hi: "सुनहरा" },
    periods: {
      en: en(
        r("Confidence is high; use it to encourage others rather than to win.", "A leadership task suits you today.", "Keep hydrated and avoid too much heat.", "A generous gesture is good, but keep it within budget.", "Someone appreciates your warmth today."),
        r("Recognition is likely if you share credit generously.", "A presentation or meeting goes well.", "Pace yourself through busy afternoons.", "Review your monthly spending once.", "Make room for your partner's opinion."),
        r("The month favours visibility and responsibility.", "A long-term goal can be planned now.", "Rest is as important as effort.", "Save a part of any extra income.", "Warmth and humility strengthen relationships."),
      ),
      hi: hi(
        r("आत्मविश्वास ऊंचा है; इसे जिताने के बजाय दूसरों को प्रोत्साहित करने में लगाएं।", "आज नेतृत्व का कार्य आपको शोभा देगा।", "जल अधिक पिएं और गर्मी से बचें।", "उदारता अच्छी है, पर बजट में रहें।", "आज कोई आपकी गर्मजोशी की सराहना करेगा।"),
        r("श्रेय उदारता से बांटेंगे तो पहचान मिलेगी।", "प्रस्तुति या बैठक अच्छी रहेगी।", "व्यस्त दोपहर में अपनी गति संभालें।", "मासिक खर्च की एक बार समीक्षा करें।", "साथी की राय को स्थान दें।"),
        r("यह माह पहचान और जिम्मेदारी का है।", "दीर्घकालिक लक्ष्य अब तय किया जा सकता है।", "विश्राम भी उतना ही आवश्यक है जितना परिश्रम।", "अतिरिक्त आय का कुछ भाग बचाएं।", "गर्मजोशी और विनम्रता संबंध मजबूत करेंगी।"),
      ),
    },
  },
  {
    sign: "kanya",
    order: 6,
    name: { en: "Kanya", hi: "कन्या" },
    western: "Virgo",
    symbol: "♍",
    element: { en: "Earth", hi: "पृथ्वी" },
    luckyNumber: 5,
    luckyColor: { en: "Light green", hi: "हल्का हरा" },
    periods: {
      en: en(
        r("Details matter today; a careful check prevents a bigger problem.", "Organise your tasks before starting.", "A simple, light meal will suit you.", "Review a bill before paying it.", "Small help to a family member will be remembered."),
        r("A week for sorting, planning and cleaning up loose ends.", "Your accuracy will be appreciated.", "Take short breaks between tasks.", "A small saving habit starts now.", "Express appreciation instead of correcting."),
        r("The month favours health, routine and useful service.", "Focused work brings steady progress.", "Pay attention to digestion and rest.", "Keep records of income and spending.", "Patience with a loved one brings peace."),
      ),
      hi: hi(
        r("आज विवरण महत्वपूर्ण हैं; सावधान जांच बड़ी समस्या टाल देगी।", "काम शुरू करने से पहले व्यवस्थित कर लें।", "आज सरल और हल्का भोजन अनुकूल रहेगा।", "बिल भरने से पहले एक बार जांचें।", "परिवार के किसी सदस्य की छोटी सहायता याद रखी जाएगी।"),
        r("यह सप्ताह व्यवस्थित करने, योजना बनाने और अधूरे काम पूरे करने का है।", "आपकी सूक्ष्मता की सराहना होगी।", "काम के बीच छोटे विराम लें।", "छोटी बचत की आदत अब शुरू करें।", "सुधारने के बजाय सराहना व्यक्त करें।"),
        r("यह माह स्वास्थ्य, दिनचर्या और सेवा के लिए अनुकूल है।", "एकाग्र कार्य से स्थिर प्रगति होगी।", "पाचन और विश्राम पर ध्यान दें।", "आय और व्यय का लेखा रखें।", "प्रियजन के प्रति धैर्य शांति देगा।"),
      ),
    },
  },
  {
    sign: "tula",
    order: 7,
    name: { en: "Tula", hi: "तुला" },
    western: "Libra",
    symbol: "♎",
    element: { en: "Air", hi: "वायु" },
    luckyNumber: 6,
    luckyColor: { en: "Pastel blue", hi: "हल्का नीला" },
    periods: {
      en: en(
        r("Balance is the theme. Say yes only to what you can truly do.", "A fair decision at work will be respected.", "A balanced meal and a walk keep you fresh.", "Avoid splitting expenses carelessly.", "A calm discussion resolves a family matter."),
        r("Harmony returns after a small adjustment.", "A partnership task moves forward.", "Keep your posture in mind while working.", "A pending payment should be settled.", "Choose listening over proving a point."),
        r("The month favours fairness, art and partnership.", "A collaborative project brings credit.", "Balance work with genuine rest.", "Plan rather than react to expenses.", "Mutual respect grows through small choices."),
      ),
      hi: hi(
        r("आज संतुलन मुख्य विषय है। केवल उतना ही हां कहें जितना कर सकें।", "कार्यक्षेत्र में निष्पक्ष निर्णय का सम्मान होगा।", "संतुलित भोजन और सैर आपको तरोताजा रखेंगे।", "खर्चों में लापरवाही से बंटवारा न करें।", "शांत चर्चा पारिवारिक बात सुलझा देगी।"),
        r("छोटे समायोजन के बाद सामंजस्य लौटेगा।", "साझेदारी का काम आगे बढ़ेगा।", "काम करते समय बैठक पर ध्यान दें।", "लंबित भुगतान पूरा करें।", "बात साबित करने के बजाय सुनना चुनें।"),
        r("यह माह निष्पक्षता, कला और साझेदारी के लिए अनुकूल है।", "सामूहिक कार्य से प्रतिष्ठा बढ़ेगी।", "काम के साथ सच्चा विश्राम भी रखें।", "खर्चों पर प्रतिक्रिया नहीं, योजना बनाएं।", "छोटे निर्णयों से आपसी सम्मान बढ़ेगा।"),
      ),
    },
  },
  {
    sign: "vrishchik",
    order: 8,
    name: { en: "Vrishchik", hi: "वृश्चिक" },
    western: "Scorpio",
    symbol: "♏",
    element: { en: "Water", hi: "जल" },
    luckyNumber: 8,
    luckyColor: { en: "Maroon", hi: "मैरून" },
    periods: {
      en: en(
        r("Deep focus is available; use it on one task rather than many.", "Research or problem-solving work goes well.", "Release tension with a few minutes of silence.", "Avoid emotional spending today.", "Trust grows when you share honestly."),
        r("A hidden detail comes to light; respond calmly.", "Persistence brings a breakthrough.", "Keep your water intake up.", "A financial review reveals a small saving.", "Give a loved one space and reassurance."),
        r("The month favours transformation and honest work.", "A difficult task can be completed now.", "Protect your energy from stress.", "Clear one old debt or obligation.", "Depth of feeling is a strength when expressed gently."),
      ),
      hi: hi(
        r("आज गहरा एकाग्रता उपलब्ध है; उसे एक कार्य पर लगाएं।", "शोध या समस्या समाधान का कार्य अच्छा रहेगा।", "कुछ मिनट के मौन से तनाव कम करें।", "आज भावनाओं में बहकर खर्च न करें।", "ईमानदारी से बात करने पर विश्वास बढ़ेगा।"),
        r("कोई छिपी बात सामने आएगी; शांति से उत्तर दें।", "निरंतरता से सफलता मिलेगी।", "जल का सेवन बढ़ाएं।", "आर्थिक समीक्षा से छोटी बचत दिखेगी।", "प्रियजन को थोड़ा स्थान और आश्वासन दें।"),
        r("यह माह रूपांतरण और ईमानदार कार्य का है।", "कठिन कार्य अब पूरा हो सकता है।", "तनाव से अपनी ऊर्जा बचाएं।", "पुराना एक ऋण या दायित्व पूरा करें।", "भावनाओं की गहराई कोमलता से व्यक्त करने में शक्ति है।"),
      ),
    },
  },
  {
    sign: "dhanu",
    order: 9,
    name: { en: "Dhanu", hi: "धनु" },
    western: "Sagittarius",
    symbol: "♐",
    element: { en: "Fire", hi: "अग्नि" },
    luckyNumber: 3,
    luckyColor: { en: "Yellow", hi: "पीला" },
    periods: {
      en: en(
        r("Optimism is your strength today; keep plans practical.", "A learning opportunity or journey is discussed.", "Stretch your legs and breathe deeply during breaks.", "A travel or education expense may come up.", "Shared laughter brings you closer."),
        r("A week for exploring options before committing.", "Ask questions before agreeing to a deadline.", "Keep meals regular while travelling.", "Plan for a future expense now.", "A shared plan makes your partner happy."),
        r("The month favours study, travel and honest effort.", "A new subject or skill attracts you.", "Stay active but avoid overexertion.", "Save for something you truly want.", "Respect differences and keep the bond warm."),
      ),
      hi: hi(
        r("आज आशावाद आपकी शक्ति है; योजनाएं व्यावहारिक रखें।", "सीखने का अवसर या यात्रा की चर्चा हो सकती है।", "विराम में पैर स्ट्रेच करें और गहरी श्वास लें।", "यात्रा या शिक्षा का खर्च आ सकता है।", "साझा हंसी आपको करीब लाएगी।"),
        r("प्रतिबद्ध होने से पहले विकल्प जांचने का सप्ताह है।", "समय सीमा स्वीकारने से पहले प्रश्न पूछें।", "यात्रा में भोजन नियमित रखें।", "भविष्य के खर्च की अभी योजना बनाएं।", "साझा योजना साथी को प्रसन्न करेगी।"),
        r("यह माह अध्ययन, यात्रा और ईमानदार प्रयास के लिए अनुकूल है।", "नया विषय या कौशल आकर्षित करेगा।", "सक्रिय रहें पर अधिक श्रम न करें।", "जो सच में चाहते हैं उसके लिए बचत करें।", "मतभेदों का सम्मान करें और संबंध गर्म रखें।"),
      ),
    },
  },
  {
    sign: "makar",
    order: 10,
    name: { en: "Makar", hi: "मकर" },
    western: "Capricorn",
    symbol: "♑",
    element: { en: "Earth", hi: "पृथ्वी" },
    luckyNumber: 8,
    luckyColor: { en: "Dark blue", hi: "गहरा नीला" },
    periods: {
      en: en(
        r("Discipline brings results today. One steady hour beats a rushed day.", "Long-term work moves forward quietly.", "Take a proper lunch break.", "A sensible financial decision pays off later.", "Show care through actions, not only words."),
        r("A week of steady progress and quiet recognition.", "A responsibility is completed well.", "Rest your eyes and shoulders daily.", "Avoid unnecessary borrowing.", "A small promise kept strengthens trust."),
        r("The month rewards structure and patience.", "Career planning now will help later.", "Build a simple, repeatable health routine.", "Review long-term savings.", "Consistency is your love language this month."),
      ),
      hi: hi(
        r("आज अनुशासन फल देगा। एक स्थिर घंटा जल्दबाजी भरे दिन से बेहतर है।", "दीर्घकालिक कार्य चुपचाप आगे बढ़ेगा।", "दोपहर का भोजन पूरा समय लेकर करें।", "समझदारी भरा आर्थिक निर्णय आगे लाभ देगा।", "केवल शब्दों से नहीं, कर्म से स्नेह दिखाएं।"),
        r("यह सप्ताह स्थिर प्रगति और शांत पहचान का है।", "एक जिम्मेदारी अच्छी तरह पूरी होगी।", "प्रतिदिन आंखों और कंधों को विश्राम दें।", "अनावश्यक उधार से बचें।", "छोटा वचन निभाना विश्वास बढ़ाएगा।"),
        r("यह माह व्यवस्था और धैर्य का फल देगा।", "करियर की योजना अभी बनाना आगे लाभ देगा।", "सरल और नियमित स्वास्थ्य दिनचर्या बनाएं।", "दीर्घकालिक बचत की समीक्षा करें।", "इस माह निरंतरता ही आपका स्नेह है।"),
      ),
    },
  },
  {
    sign: "kumbh",
    order: 11,
    name: { en: "Kumbh", hi: "कुंभ" },
    western: "Aquarius",
    symbol: "♒",
    element: { en: "Air", hi: "वायु" },
    luckyNumber: 4,
    luckyColor: { en: "Turquoise", hi: "फिरोजी" },
    periods: {
      en: en(
        r("New ideas flow today; note them before they slip away.", "A group or community task benefits from your input.", "Move around every hour if you sit long.", "A shared expense needs a clear record.", "Give your close ones your full attention."),
        r("A week of useful connections and fresh thinking.", "An unconventional solution works well.", "Keep your sleep schedule steady.", "Plan a small group contribution.", "Be present rather than distracted."),
        r("The month favours community, ideas and steady effort.", "A helpful contact opens a door.", "Balance mental work with movement.", "Track shared money carefully.", "Friendship deepens through reliability."),
      ),
      hi: hi(
        r("आज नए विचार आएंगे; खोने से पहले लिख लें।", "समूह या समुदाय के कार्य में आपका योगदान लाभ देगा।", "लंबे समय बैठें तो हर घंटे टहलें।", "साझा खर्च का स्पष्ट लेखा रखें।", "अपनों को पूरा ध्यान दें।"),
        r("यह सप्ताह उपयोगी संपर्क और नई सोच का है।", "अलग तरीका काम करेगा।", "सोने का समय स्थिर रखें।", "समूह में छोटे योगदान की योजना बनाएं।", "ध्यान बंटा न रखें, उपस्थित रहें।"),
        r("यह माह समुदाय, विचार और स्थिर प्रयास के लिए अनुकूल है।", "सहायक संपर्क नया अवसर खोलेगा।", "मानसिक कार्य के साथ गति भी रखें।", "साझा धन का ध्यान से हिसाब रखें।", "विश्वसनीयता से मित्रता गहरी होगी।"),
      ),
    },
  },
  {
    sign: "meen",
    order: 12,
    name: { en: "Meen", hi: "मीन" },
    western: "Pisces",
    symbol: "♓",
    element: { en: "Water", hi: "जल" },
    luckyNumber: 7,
    luckyColor: { en: "Sea green", hi: "समुद्री हरा" },
    periods: {
      en: en(
        r("A gentle day for prayer, music and quiet work.", "Intuition helps you understand a situation.", "Rest if you feel drained; do not push too hard.", "Avoid lending money on impulse.", "Kindness in small things is your strength today."),
        r("A week for reflection and creative work.", "A supportive person appears when needed.", "Keep your feet warm and rest well.", "A small donation is meaningful if planned.", "Express your feelings gently and clearly."),
        r("The month favours devotion, imagination and rest.", "A creative effort brings quiet satisfaction.", "Protect your sleep and hydration.", "Simplify your financial commitments.", "Compassion and boundaries can coexist."),
      ),
      hi: hi(
        r("प्रार्थना, संगीत और शांत कार्य के लिए सौम्य दिन है।", "सहज ज्ञान स्थिति समझने में सहायक होगा।", "थकान लगे तो विश्राम करें; अधिक न करें।", "भावुक होकर उधार देने से बचें।", "छोटी बातों में दया आज आपकी शक्ति है।"),
        r("यह सप्ताह चिंतन और रचनात्मक कार्य का है।", "आवश्यकता पर सहायक व्यक्ति मिलेगा।", "पैर गर्म रखें और अच्छा विश्राम करें।", "योजना के साथ छोटा दान सार्थक है।", "भावनाएं कोमलता और स्पष्टता से व्यक्त करें।"),
        r("यह माह भक्ति, कल्पना और विश्राम के लिए अनुकूल है।", "रचनात्मक प्रयास शांत संतोष देगा।", "नींद और जल का ध्यान रखें।", "आर्थिक प्रतिबद्धताएं सरल करें।", "करुणा और सीमाएं साथ रह सकती हैं।"),
      ),
    },
  },
];
