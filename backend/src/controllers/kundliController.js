import * as Astronomy from "astronomy-engine";
import { Kundli } from "../models/Kundli.js";
import { findCity } from "../utils/cities.js";
import { isValidDateKey, isValidTime, zonedToUtc } from "../utils/time.js";
import { ApiError, asyncHandler, sendSuccess } from "../utils/apiError.js";
import * as Astro from "../services/panchang/astro.js";
import { RASHIS } from "../utils/constants.js";

const GRAHAS = [
  { key: "sun", name: { en: "Sun (Surya)", hi: "सूर्य" }, body: Astronomy.Body.Sun },
  { key: "moon", name: { en: "Moon (Chandra)", hi: "चंद्र" }, body: Astronomy.Body.Moon },
  { key: "mars", name: { en: "Mars (Mangal)", hi: "मंगल" }, body: Astronomy.Body.Mars },
  { key: "mercury", name: { en: "Mercury (Budh)", hi: "बुध" }, body: Astronomy.Body.Mercury },
  { key: "jupiter", name: { en: "Jupiter (Guru)", hi: "गुरु" }, body: Astronomy.Body.Jupiter },
  { key: "venus", name: { en: "Venus (Shukra)", hi: "शुक्र" }, body: Astronomy.Body.Venus },
  { key: "saturn", name: { en: "Saturn (Shani)", hi: "शनि" }, body: Astronomy.Body.Saturn },
];

function tropicalLongitude(body, date) {
  const time = Astronomy.MakeTime(date);
  if (body === Astronomy.Body.Sun) return Astro.sunLongitude(date);
  if (body === Astronomy.Body.Moon) return Astro.moonLongitude(date);
  const vector = Astronomy.GeoVector(body, time, true);
  return Astro.norm360(Astronomy.Ecliptic(vector).elon);
}

/** Mean lunar node (Rahu), Meeus chapter 47. */
function meanNodeLongitude(date) {
  const time = Astronomy.MakeTime(date);
  const T = time.tt / 36525;
  return Astro.norm360(
    125.0445479 -
      1934.1362891 * T +
      0.0020754 * T * T +
      (T * T * T) / 467441 -
      (T * T * T * T) / 60616000,
  );
}

function resolveBirthPlace(body) {
  if (body.cityId) {
    const city = findCity(body.cityId);
    if (!city) throw ApiError.badRequest(`Unknown city "${body.cityId}"`);
    return {
      place: `${city.name.en}, ${city.country}`,
      latitude: city.lat,
      longitude: city.lon,
      timezone: city.tz,
    };
  }

  const { place, latitude, longitude, timezone } = body;
  if (!place || typeof place !== "string") {
    throw ApiError.badRequest("Birth place is required");
  }
  if (typeof latitude !== "number" || typeof longitude !== "number") {
    throw ApiError.badRequest(
      "latitude and longitude are required when a known city is not used",
    );
  }
  if (!timezone) throw ApiError.badRequest("timezone is required (IANA name)");

  return { place, latitude, longitude, timezone };
}

/** POST /api/kundli/generate */
export const generateKundli = asyncHandler(async (req, res) => {
  const { name, date, time } = req.body;

  if (!isValidDateKey(date)) throw ApiError.badRequest("date must be YYYY-MM-DD");
  if (!isValidTime(time)) throw ApiError.badRequest("time must be HH:MM (24h)");

  const place = resolveBirthPlace(req.body);
  const [year, month, day] = date.split("-").map(Number);
  const [hour, minute] = time.split(":").map(Number);

  const birthInstant = zonedToUtc(
    { year, month, day, hour, minute },
    place.timezone,
  );

  const sunTimes = Astro.sunTimes(
    { lat: place.latitude, lon: place.longitude, tz: place.timezone },
    date,
  );

  const lagna = Astro.ascendant(birthInstant, place.latitude, place.longitude);
  const moonLongitude = Astro.siderealMoonLongitude(birthInstant);
  const sunLongitude = Astro.siderealSunLongitude(birthInstant);
  const moonRashi = Astro.rashiFromLongitude(moonLongitude);
  const nakshatra = Astro.nakshatraInfo(birthInstant);
  const ayanamsa = Astro.lahiriAyanamsa(birthInstant);

  const planets = GRAHAS.map((graha) => {
    const longitude = Astro.norm360(
      tropicalLongitude(graha.body, birthInstant) - ayanamsa,
    );
    const before = Astro.norm360(
      tropicalLongitude(graha.body, new Date(birthInstant.getTime() - 86400000)) -
        ayanamsa,
    );
    const after = Astro.norm360(
      tropicalLongitude(graha.body, new Date(birthInstant.getTime() + 86400000)) -
        ayanamsa,
    );

    const rashi = Astro.rashiFromLongitude(longitude);
    return {
      key: graha.key,
      name: graha.name,
      longitude: Number(longitude.toFixed(4)),
      rashi: rashi.name,
      degreeInSign: rashi.degreeInSign,
      // Retrograde when the sidereal longitude decreases over the day.
      retrograde: Astro.norm360(after - before) > 180,
    };
  });

  const rahuLongitude = Astro.norm360(meanNodeLongitude(birthInstant) - ayanamsa);
  const rahuRashi = Astro.rashiFromLongitude(rahuLongitude);
  const ketuLongitude = Astro.norm360(rahuLongitude + 180);
  const ketuRashi = Astro.rashiFromLongitude(ketuLongitude);

  planets.push(
    {
      key: "rahu",
      name: { en: "Rahu (mean node)", hi: "राहु (मध्यम नोड)" },
      longitude: Number(rahuLongitude.toFixed(4)),
      rashi: rahuRashi.name,
      degreeInSign: rahuRashi.degreeInSign,
      retrograde: true,
    },
    {
      key: "ketu",
      name: { en: "Ketu", hi: "केतु" },
      longitude: Number(ketuLongitude.toFixed(4)),
      rashi: ketuRashi.name,
      degreeInSign: ketuRashi.degreeInSign,
      retrograde: true,
    },
  );

  // Whole-sign houses from the ascendant (a standard, clearly labelled
  // approximation). Degree-based bhava charts need an external service.
  const houses = Array.from({ length: 12 }, (_, index) => ({
    number: index + 1,
    rashi: RASHIS[(lagna.rashi.index + index) % 12],
  }));

  const result = {
    lagna: {
      index: lagna.rashi.index,
      name: lagna.rashi.name,
      degreeInSign: lagna.rashi.degreeInSign,
    },
    rashi: { index: moonRashi.index, name: moonRashi.name },
    nakshatra: {
      index: nakshatra.index,
      name: nakshatra.name,
      pada: nakshatra.pada,
    },
    moonLongitude: Number(moonLongitude.toFixed(4)),
    sunLongitude: Number(sunLongitude.toFixed(4)),
    sunrise: sunTimes.sunrise || undefined,
    sunset: sunTimes.sunset || undefined,
    planets,
    houses,
  };

  const record = await Kundli.create({
    user: req.user?._id,
    birthDetails: {
      name: name || "",
      date,
      time,
      place: place.place,
      latitude: place.latitude,
      longitude: place.longitude,
      timezone: place.timezone,
    },
    result,
    engine: {
      source: "astronomy-engine (VSOP87/ELP-2000) + Lahiri ayanamsa",
      ayanamsa: "Lahiri / Chitrapaksha",
      computedAt: new Date(),
    },
    requiresExternalService: true,
    externalNotes: {
      en: "Lagna, Rashi, Nakshatra and planetary longitudes are computed astronomically. Marriage matching (guna milan), Vimshottari dasha, divisional charts (navamsa) and degree-based bhava charts require a dedicated astrology service.",
      hi: "लग्न, राशि, नक्षत्र और ग्रहों की देशांतर गणना खगोलीय रूप से की गई है। कुंडली मिलान (गुण मिलान), विंशोत्तरी दशा, नवांश और भाव चक्र के लिए किसी विशेष ज्योतिष सेवा की आवश्यकता होती है।",
    },
  });

  if (req.user) {
    req.user.recordActivity("kundli", `Generated kundli for ${name || place.place}`);
    await req.user.save();
  }

  return sendSuccess(res, record, undefined, 201);
});

/** GET /api/kundli - saved kundlis for the signed-in user. */
export const listKundli = asyncHandler(async (req, res) => {
  if (!req.user) throw ApiError.unauthorized();
  const items = await Kundli.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .limit(20)
    .lean();
  return sendSuccess(res, items);
});
