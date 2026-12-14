/**
 * Bundled location table used by the Panchang and Kundli modules.
 *
 * The Panchang needs a latitude, longitude and IANA timezone. Shipping a
 * curated list keeps the calculation offline and deterministic. Free-form
 * worldwide geocoding would require an external service (Google Geocoding /
 * OpenCage) - see README "Features requiring external API credentials".
 */
export const cities = [
  { id: "varanasi", name: { en: "Varanasi", hi: "वाराणसी" }, state: "Uttar Pradesh", country: "India", lat: 25.3176, lon: 82.9739, tz: "Asia/Kolkata" },
  { id: "patna", name: { en: "Patna", hi: "पटना" }, state: "Bihar", country: "India", lat: 25.5941, lon: 85.1376, tz: "Asia/Kolkata" },
  { id: "new-delhi", name: { en: "New Delhi", hi: "नई दिल्ली" }, state: "Delhi", country: "India", lat: 28.6139, lon: 77.209, tz: "Asia/Kolkata" },
  { id: "mumbai", name: { en: "Mumbai", hi: "मुंबई" }, state: "Maharashtra", country: "India", lat: 19.076, lon: 72.8777, tz: "Asia/Kolkata" },
  { id: "kolkata", name: { en: "Kolkata", hi: "कोलकाता" }, state: "West Bengal", country: "India", lat: 22.5726, lon: 88.3639, tz: "Asia/Kolkata" },
  { id: "chennai", name: { en: "Chennai", hi: "चेन्नई" }, state: "Tamil Nadu", country: "India", lat: 13.0827, lon: 80.2707, tz: "Asia/Kolkata" },
  { id: "bengaluru", name: { en: "Bengaluru", hi: "बेंगलुरु" }, state: "Karnataka", country: "India", lat: 12.9716, lon: 77.5946, tz: "Asia/Kolkata" },
  { id: "hyderabad", name: { en: "Hyderabad", hi: "हैदराबाद" }, state: "Telangana", country: "India", lat: 17.385, lon: 78.4867, tz: "Asia/Kolkata" },
  { id: "ahmedabad", name: { en: "Ahmedabad", hi: "अहमदाबाद" }, state: "Gujarat", country: "India", lat: 23.0225, lon: 72.5714, tz: "Asia/Kolkata" },
  { id: "jaipur", name: { en: "Jaipur", hi: "जयपुर" }, state: "Rajasthan", country: "India", lat: 26.9124, lon: 75.7873, tz: "Asia/Kolkata" },
  { id: "lucknow", name: { en: "Lucknow", hi: "लखनऊ" }, state: "Uttar Pradesh", country: "India", lat: 26.8467, lon: 80.9462, tz: "Asia/Kolkata" },
  { id: "bhopal", name: { en: "Bhopal", hi: "भोपाल" }, state: "Madhya Pradesh", country: "India", lat: 23.2599, lon: 77.4126, tz: "Asia/Kolkata" },
  { id: "ranchi", name: { en: "Ranchi", hi: "रांची" }, state: "Jharkhand", country: "India", lat: 23.3441, lon: 85.3096, tz: "Asia/Kolkata" },
  { id: "guwahati", name: { en: "Guwahati", hi: "गुवाहाटी" }, state: "Assam", country: "India", lat: 26.1445, lon: 91.7362, tz: "Asia/Kolkata" },
  { id: "chandigarh", name: { en: "Chandigarh", hi: "चंडीगढ़" }, state: "Chandigarh", country: "India", lat: 30.7333, lon: 76.7794, tz: "Asia/Kolkata" },
  { id: "pune", name: { en: "Pune", hi: "पुणे" }, state: "Maharashtra", country: "India", lat: 18.5204, lon: 73.8567, tz: "Asia/Kolkata" },
  { id: "surat", name: { en: "Surat", hi: "सूरत" }, state: "Gujarat", country: "India", lat: 21.1702, lon: 72.8311, tz: "Asia/Kolkata" },
  { id: "indore", name: { en: "Indore", hi: "इंदौर" }, state: "Madhya Pradesh", country: "India", lat: 22.7196, lon: 75.8577, tz: "Asia/Kolkata" },
  { id: "kochi", name: { en: "Kochi", hi: "कोच्चि" }, state: "Kerala", country: "India", lat: 9.9312, lon: 76.2673, tz: "Asia/Kolkata" },
  { id: "bhubaneswar", name: { en: "Bhubaneswar", hi: "भुवनेश्वर" }, state: "Odisha", country: "India", lat: 20.2961, lon: 85.8245, tz: "Asia/Kolkata" },
  { id: "dehradun", name: { en: "Dehradun", hi: "देहरादून" }, state: "Uttarakhand", country: "India", lat: 30.3165, lon: 78.0322, tz: "Asia/Kolkata" },
  { id: "srinagar", name: { en: "Srinagar", hi: "श्रीनगर" }, state: "Jammu & Kashmir", country: "India", lat: 34.0837, lon: 74.7973, tz: "Asia/Kolkata" },
  { id: "amritsar", name: { en: "Amritsar", hi: "अमृतसर" }, state: "Punjab", country: "India", lat: 31.634, lon: 74.8723, tz: "Asia/Kolkata" },
  { id: "nagpur", name: { en: "Nagpur", hi: "नागपुर" }, state: "Maharashtra", country: "India", lat: 21.1458, lon: 79.0882, tz: "Asia/Kolkata" },
  { id: "kanpur", name: { en: "Kanpur", hi: "कानपुर" }, state: "Uttar Pradesh", country: "India", lat: 26.4499, lon: 80.3319, tz: "Asia/Kolkata" },
  { id: "prayagraj", name: { en: "Prayagraj", hi: "प्रयागराज" }, state: "Uttar Pradesh", country: "India", lat: 25.4358, lon: 81.8463, tz: "Asia/Kolkata" },
  { id: "ayodhya", name: { en: "Ayodhya", hi: "अयोध्या" }, state: "Uttar Pradesh", country: "India", lat: 26.7922, lon: 82.1998, tz: "Asia/Kolkata" },
  { id: "mathura", name: { en: "Mathura", hi: "मथुरा" }, state: "Uttar Pradesh", country: "India", lat: 27.4924, lon: 77.6737, tz: "Asia/Kolkata" },
  { id: "vrindavan", name: { en: "Vrindavan", hi: "वृंदावन" }, state: "Uttar Pradesh", country: "India", lat: 27.582, lon: 77.7, tz: "Asia/Kolkata" },
  { id: "haridwar", name: { en: "Haridwar", hi: "हरिद्वार" }, state: "Uttarakhand", country: "India", lat: 29.9457, lon: 78.1642, tz: "Asia/Kolkata" },
  { id: "rishikesh", name: { en: "Rishikesh", hi: "ऋषिकेश" }, state: "Uttarakhand", country: "India", lat: 30.0869, lon: 78.2676, tz: "Asia/Kolkata" },
  { id: "ujjain", name: { en: "Ujjain", hi: "उज्जैन" }, state: "Madhya Pradesh", country: "India", lat: 23.1765, lon: 75.7885, tz: "Asia/Kolkata" },
  { id: "puri", name: { en: "Puri", hi: "पुरी" }, state: "Odisha", country: "India", lat: 19.8135, lon: 85.8312, tz: "Asia/Kolkata" },
  { id: "tirupati", name: { en: "Tirupati", hi: "तिरुपति" }, state: "Andhra Pradesh", country: "India", lat: 13.6288, lon: 79.4192, tz: "Asia/Kolkata" },
  { id: "madurai", name: { en: "Madurai", hi: "मदुरै" }, state: "Tamil Nadu", country: "India", lat: 9.9252, lon: 78.1198, tz: "Asia/Kolkata" },
  { id: "kathmandu", name: { en: "Kathmandu", hi: "काठमांडू" }, state: "Bagmati", country: "Nepal", lat: 27.7172, lon: 85.324, tz: "Asia/Kathmandu" },
  { id: "dubai", name: { en: "Dubai", hi: "दुबई" }, state: "Dubai", country: "UAE", lat: 25.2048, lon: 55.2708, tz: "Asia/Dubai" },
  { id: "singapore", name: { en: "Singapore", hi: "सिंगापुर" }, state: "Singapore", country: "Singapore", lat: 1.3521, lon: 103.8198, tz: "Asia/Singapore" },
  { id: "london", name: { en: "London", hi: "लंदन" }, state: "England", country: "United Kingdom", lat: 51.5074, lon: -0.1278, tz: "Europe/London" },
  { id: "new-york", name: { en: "New York", hi: "न्यूयॉर्क" }, state: "New York", country: "USA", lat: 40.7128, lon: -74.006, tz: "America/New_York" },
  { id: "dallas", name: { en: "Dallas", hi: "डलास" }, state: "Texas", country: "USA", lat: 32.7767, lon: -96.797, tz: "America/Chicago" },
  { id: "san-francisco", name: { en: "San Francisco", hi: "सैन फ्रांसिस्को" }, state: "California", country: "USA", lat: 37.7749, lon: -122.4194, tz: "America/Los_Angeles" },
  { id: "toronto", name: { en: "Toronto", hi: "टोरंटो" }, state: "Ontario", country: "Canada", lat: 43.6532, lon: -79.3832, tz: "America/Toronto" },
  { id: "sydney", name: { en: "Sydney", hi: "सिडनी" }, state: "New South Wales", country: "Australia", lat: -33.8688, lon: 151.2093, tz: "Australia/Sydney" },
];

export const DEFAULT_CITY_ID = "varanasi";

export function findCity(idOrName) {
  if (!idOrName) return cities.find((c) => c.id === DEFAULT_CITY_ID);
  const needle = String(idOrName).trim().toLowerCase();
  return (
    cities.find((c) => c.id === needle) ||
    cities.find((c) => c.name.en.toLowerCase() === needle) ||
    cities.find((c) => c.name.en.toLowerCase().startsWith(needle)) ||
    null
  );
}

export function cityLabel(city) {
  return `${city.name.en}, ${city.country}`;
}
