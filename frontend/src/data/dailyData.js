// SAMPLE data: tithi and nakshatra at sunrise, Delhi, copied from published calendars.
// 14-31 Dec 2026: muhuratchoghadiya.com. Jan-Mar 2027: nakshtratak.com.
// Format per day: <paksha S|K><tithi 1-15> <nakshatra>. Do not fill gaps by calculation.
export const dailyByMonth = {
  "2026-12": {
    firstDay: 14,
    days: "S5 Shravana,S6 Dhanishtha,S7 Shatabhisha,S8 Purva Bhadrapada,S9 Uttara Bhadrapada,S10 Revati,S11 Ashwini,S12 Bharani,S13 Krittika,S14 Rohini,K1 Ardra,K2 Punarvasu,K3 Pushya,K4 Ashlesha,K5 Magha,K6 Purva Phalguni,K7 Uttara Phalguni,K8 Hasta",
  },
  "2027-01": {
    firstDay: 1,
    days: "K9 Chitra,K10 Swati,K11 Vishakha,K12 Anuradha,K13 Jyeshtha,K14 Mula,K15 Purva Ashadha,S1 Purva Ashadha,S2 Uttara Ashadha,S3 Shravana,S3 Dhanishtha,S4 Shatabhisha,S5 Purva Bhadrapada,S6 Uttara Bhadrapada,S7 Revati,S8 Ashwini,S9 Bharani,S10 Krittika,S11 Rohini,S13 Mrigashira,S14 Ardra,S15 Punarvasu,K1 Pushya,K2 Magha,K3 Purva Phalguni,K5 Uttara Phalguni,K6 Hasta,K7 Chitra,K8 Swati,K9 Vishakha,K10 Anuradha",
  },
  "2027-02": {
    firstDay: 1,
    days: "K10 Jyeshtha,K11 Jyeshtha,K12 Mula,K13 Purva Ashadha,K14 Uttara Ashadha,K15 Shravana,S1 Dhanishtha,S2 Shatabhisha,S3 Purva Bhadrapada,S4 Uttara Bhadrapada,S5 Revati,S6 Ashwini,S7 Bharani,S8 Krittika,S9 Rohini,S10 Mrigashira,S11 Ardra,S12 Punarvasu,S13 Pushya,S14 Ashlesha,K1 Magha,K2 Purva Phalguni,K3 Uttara Phalguni,K4 Hasta,K5 Chitra,K6 Swati,K7 Vishakha,K8 Anuradha",
  },
  "2027-03": {
    firstDay: 1,
    days: "K9 Jyeshtha,K10 Mula,K11 Purva Ashadha,K11 Uttara Ashadha,K12 Shravana,K13 Dhanishtha,K14 Dhanishtha,K15 Shatabhisha,S1 Purva Bhadrapada,S2 Uttara Bhadrapada,S3 Revati,S4 Ashwini,S5 Bharani,S6 Krittika,S7 Rohini,S8 Mrigashira,S9 Ardra,S11 Pushya,S12 Ashlesha,S13 Magha,S14 Purva Phalguni,S15 Uttara Phalguni,K1 Hasta,K2 Chitra,K3 Swati,K4 Vishakha,K5 Anuradha,K6 Jyeshtha,K7 Mula,K8 Purva Ashadha,K9 Purva Ashadha",
  },
};

// Lunar months by date range [name, last date]. Purnimanta is the usual north Indian system.
export const purnimantaMonths = [["margashirsha", "2026-12-23"], ["pausha", "2027-01-22"], ["magha", "2027-02-20"], ["phalguna", "2027-03-22"], ["chaitra", "2027-03-31"]];
export const amantaMonths = [["margashirsha", "2027-01-07"], ["pausha", "2027-02-06"], ["magha", "2027-03-08"], ["phalguna", "2027-03-31"]];

// Detailed timings (Delhi) are only available for these dates.
export const timingsByDate = {
  "2026-12-14": {
    tithiEnds: { en: "Panchami till 7:15 PM", hi: "पंचमी शाम 7:15 तक" },
    nakshatraEnds: { en: "Shravana till 9:12 AM", hi: "श्रवण सुबह 9:12 तक" },
    yoga: { en: "Vyaghata till 1:04 PM", hi: "व्याघात दोपहर 1:04 तक" },
    karana: { en: "Balava till 7:15 PM", hi: "बालव शाम 7:15 तक" },
    sunrise: "07:05", sunset: "17:26", moonrise: "10:53", moonset: "21:58",
    rahuKaal: "08:23 – 09:40", abhijit: "11:55 – 12:36", brahma: "05:16 – 06:11",
  },
  "2026-12-15": {
    tithiEnds: { en: "Shashthi till 9:19 PM", hi: "षष्ठी रात 9:19 तक" },
    nakshatraEnds: { en: "Dhanishtha till 11:53 AM", hi: "धनिष्ठा सुबह 11:53 तक" },
    yoga: { en: "Harshana till 1:38 PM", hi: "हर्षण दोपहर 1:38 तक" },
    karana: { en: "Kaulava till 8:21 AM", hi: "कौलव सुबह 8:21 तक" },
    sunrise: "07:06", sunset: "17:26", moonrise: "11:23", moonset: "22:53",
    rahuKaal: "14:51 – 16:09", abhijit: "11:55 – 12:37", brahma: "05:17 – 06:11",
  },
};
