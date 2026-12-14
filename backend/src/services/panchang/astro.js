import * as Astronomy from "astronomy-engine";
import {
  KARANA_NAMES,
  LUNAR_MONTHS,
  NAKSHATRAS,
  PAKSHA,
  PURNIMA,
  AMAVASYA,
  RASHIS,
  TITHI_NAMES,
  YOGAS,
} from "../../utils/constants.js";
import { startOfDayUtc } from "../../utils/time.js";

/**
 * Astronomical core of the Panchang engine.
 *
 * Everything here is computed from real ephemerides - there is no random or
 * hard-coded tithi/muhurat data anywhere in this file:
 *
 *  - Sun and Moon longitudes: `astronomy-engine` (VSOP87 / ELP-2000 based).
 *  - Sidereal (nirayana) conversion: Lahiri / Chitrapaksha ayanamsa using the
 *    polynomial published in the Indian Astronomical Ephemeris
 *    (22.460148 + 1.396042*T + 0.000308*T^2 degrees, T = Julian centuries
 *    since 1900.0).
 *  - Sunrise/sunset/moonrise/moonset: `SearchRiseSet` for the observer's
 *    latitude/longitude (includes refraction and the body's apparent radius).
 *  - Ascendant (Lagna): closed-form solution of the ecliptic/horizon
 *    intersection, verified against a numeric altitude solve.
 *
 * References: Jean Meeus, "Astronomical Algorithms" (2nd ed.), chapters 12,
 * 13, 22 and 25; Indian Astronomical Ephemeris (ayanamsa polynomial).
 */

export const norm360 = (value) => ((value % 360) + 360) % 360;
export const toRad = (deg) => (deg * Math.PI) / 180;
export const toDeg = (rad) => (rad * 180) / Math.PI;

const MS_PER_DAY = 86400000;

/** Julian centuries since J2000.0 for an instant (TT). */
function julianCenturies(date) {
  const time = Astronomy.MakeTime(date);
  return time.tt / 36525;
}

/**
 * Lahiri (Chitrapaksha) ayanamsa in degrees.
 * Uses the IAE polynomial in Julian centuries since 1900.0.
 */
export function lahiriAyanamsa(date) {
  const time = Astronomy.MakeTime(date);
  const julianDay = 2451545.0 + time.tt;
  const T = (julianDay - 2415020.5) / 36525;
  return 22.460148 + 1.396042 * T + 0.000308 * T * T;
}

/** Mean obliquity of the ecliptic (Meeus 22.2), degrees. */
function meanObliquity(date) {
  const T = julianCenturies(date);
  const seconds = 21.448 - 46.815 * T - 0.00059 * T * T + 0.001813 * T * T * T;
  return 23 + 26 / 60 + seconds / 3600;
}

/** Apparent geocentric tropical longitude of the Sun, degrees. */
export function sunLongitude(date) {
  return norm360(Astronomy.SunPosition(date).elon);
}

/** Apparent geocentric tropical longitude of the Moon, degrees. */
export function moonLongitude(date) {
  return norm360(Astronomy.EclipticGeoMoon(date).lon);
}

export function siderealSunLongitude(date) {
  return norm360(sunLongitude(date) - lahiriAyanamsa(date));
}

export function siderealMoonLongitude(date) {
  return norm360(moonLongitude(date) - lahiriAyanamsa(date));
}

/** Moon - Sun elongation, 0 = new moon, 180 = full moon. */
export function moonSunElongation(date) {
  return norm360(moonLongitude(date) - sunLongitude(date));
}

/** Yoga angle = sidereal Sun + sidereal Moon. */
export function yogaAngle(date) {
  return norm360(siderealSunLongitude(date) + siderealMoonLongitude(date));
}

export function tithiInfo(date) {
  const elongation = moonSunElongation(date);
  const index = Math.floor(elongation / 12) % 30;
  const paksha = index < 15 ? "shukla" : "krishna";
  const number = (index % 15) + 1;

  let name;
  if (number === 15) {
    name = paksha === "shukla" ? PURNIMA : AMAVASYA;
  } else {
    name = TITHI_NAMES[number - 1];
  }

  return {
    index,
    number,
    paksha,
    pakshaName: PAKSHA[paksha],
    name,
    elongation,
    percentComplete: Number(((elongation % 12) / 12 * 100).toFixed(1)),
  };
}

export function nakshatraInfo(date) {
  const longitude = siderealMoonLongitude(date);
  const span = 360 / 27;
  const index = Math.floor(longitude / span) % 27;
  const pada = Math.floor((longitude % span) / (span / 4)) + 1;
  return {
    index,
    number: index + 1,
    pada,
    name: NAKSHATRAS[index],
    longitude: Number(longitude.toFixed(4)),
  };
}

export function yogaInfo(date) {
  const angle = yogaAngle(date);
  const index = Math.floor(angle / (360 / 27)) % 27;
  return { index, number: index + 1, name: YOGAS[index], angle };
}

/**
 * Karana = half of a tithi.
 * 60 karanas per lunar month: 1 fixed + 7 repeating x8 + 3 fixed.
 */
export function karanaInfo(date) {
  const elongation = moonSunElongation(date);
  const slot = Math.floor(elongation / 6) % 60;

  let nameIndex;
  if (slot === 0) nameIndex = 10; // Kimstughna
  else if (slot >= 57) nameIndex = 7 + (slot - 57); // Shakuni, Chatushpada, Naga
  else nameIndex = (slot - 1) % 7; // Bava .. Vishti

  return {
    slot,
    number: slot + 1,
    name: KARANA_NAMES[nameIndex],
    elongation,
  };
}

/** Sidereal rashi (sign) of a longitude, 0 = Mesh. */
export function rashiFromLongitude(longitude) {
  const index = Math.floor(norm360(longitude) / 30) % 12;
  return {
    index,
    name: RASHIS[index],
    degreeInSign: Number((norm360(longitude) % 30).toFixed(2)),
  };
}

/* -------------------------------------------------------------------------- */
/* Time solving                                                               */
/* -------------------------------------------------------------------------- */

/**
 * Finds the instant at which a monotonically increasing angular quantity
 * (moon-sun elongation, moon longitude, yoga angle ...) has advanced by
 * `delta` degrees from its value at `startDate`.
 */
function solveAdvance(startDate, delta, ratePerDay, valueAt) {
  const startValue = valueAt(startDate);
  const estimate =
    startDate.getTime() + (delta / ratePerDay) * MS_PER_DAY;

  let lo = startDate.getTime();
  let hi = estimate + 6 * 3600 * 1000;

  const advance = (time) => norm360(valueAt(new Date(time)) - startValue);

  let guard = 0;
  while (advance(hi) < delta && guard < 40) {
    hi += 6 * 3600 * 1000;
    guard += 1;
  }

  for (let i = 0; i < 36; i += 1) {
    const mid = (lo + hi) / 2;
    if (advance(mid) < delta) lo = mid;
    else hi = mid;
  }

  return new Date((lo + hi) / 2);
}

/** End instant of the tithi that is running at `date`. */
export function tithiEnd(date) {
  const elongation = moonSunElongation(date);
  const index = Math.floor(elongation / 12) % 30;
  const target = ((index + 1) * 12) % 360;
  const delta = norm360(target - elongation);
  return solveAdvance(date, delta, 12.190749, moonSunElongation);
}

export function nakshatraEnd(date) {
  const longitude = siderealMoonLongitude(date);
  const span = 360 / 27;
  const index = Math.floor(longitude / span) % 27;
  const target = ((index + 1) * span) % 360;
  const delta = norm360(target - longitude);
  return solveAdvance(date, delta, 13.176396, siderealMoonLongitude);
}

export function yogaEnd(date) {
  const angle = yogaAngle(date);
  const span = 360 / 27;
  const index = Math.floor(angle / span) % 27;
  const target = ((index + 1) * span) % 360;
  const delta = norm360(target - angle);
  return solveAdvance(date, delta, 14.162, yogaAngle);
}

export function karanaEnd(date) {
  const elongation = moonSunElongation(date);
  const slot = Math.floor(elongation / 6) % 60;
  const target = ((slot + 1) * 6) % 360;
  const delta = norm360(target - elongation);
  return solveAdvance(date, delta, 12.190749, moonSunElongation);
}

/** Instant of the most recent new moon at or before `date`. */
export function previousNewMoon(date) {
  const searchStart = new Date(date.getTime() - 33 * MS_PER_DAY);
  let found = Astronomy.SearchMoonPhase(0, searchStart, 34);
  let last = null;
  let guard = 0;

  while (found && found.date.getTime() <= date.getTime() && guard < 4) {
    last = found.date;
    found = Astronomy.SearchMoonPhase(
      0,
      new Date(found.date.getTime() + 2 * 3600 * 1000),
      34,
    );
    guard += 1;
  }

  return last;
}

/** Instant of the next full moon after `date`. */
export function nextFullMoon(date) {
  const found = Astronomy.SearchMoonPhase(180, date, 32);
  return found ? found.date : null;
}

/* -------------------------------------------------------------------------- */
/* Rise / set                                                                 */
/* -------------------------------------------------------------------------- */

export function makeObserver(lat, lon, elevation = 0) {
  return new Astronomy.Observer(lat, lon, elevation);
}

/**
 * Sunrise, sunset and the following sunrise for the local date.
 * Returns `null` fields near the poles where the event does not occur.
 */
export function sunTimes({ lat, lon, tz }, dateKey) {
  const observer = makeObserver(lat, lon);
  const midnight = startOfDayUtc(dateKey, tz);

  const sunrise = Astronomy.SearchRiseSet(
    Astronomy.Body.Sun,
    observer,
    +1,
    midnight,
    1.2,
  );
  const sunset = Astronomy.SearchRiseSet(
    Astronomy.Body.Sun,
    observer,
    -1,
    sunrise ? sunrise.date : midnight,
    1.2,
  );
  const nextSunrise = Astronomy.SearchRiseSet(
    Astronomy.Body.Sun,
    observer,
    +1,
    sunset ? sunset.date : midnight,
    1.2,
  );

  return {
    sunrise: sunrise ? sunrise.date : null,
    sunset: sunset ? sunset.date : null,
    nextSunrise: nextSunrise ? nextSunrise.date : null,
  };
}

export function moonTimes({ lat, lon, tz }, dateKey) {
  const observer = makeObserver(lat, lon);
  const midnight = startOfDayUtc(dateKey, tz);

  const moonrise = Astronomy.SearchRiseSet(
    Astronomy.Body.Moon,
    observer,
    +1,
    midnight,
    1.2,
  );
  const moonset = Astronomy.SearchRiseSet(
    Astronomy.Body.Moon,
    observer,
    -1,
    midnight,
    1.2,
  );

  return {
    moonrise: moonrise ? moonrise.date : null,
    moonset: moonset ? moonset.date : null,
  };
}

/* -------------------------------------------------------------------------- */
/* Ascendant (Lagna)                                                          */
/* -------------------------------------------------------------------------- */

/**
 * Tropical ascendant longitude from the classical closed form:
 *
 *   tan(Asc) = cos(RAMC) / -(sin(RAMC)cos(e) + tan(phi)sin(e))
 *
 * The quadrant is fixed by atan2 and the result is normalised to [0, 360).
 */
export function ascendantLongitude(date, lat, lon) {
  const gast = Astronomy.SiderealTime(date); // hours
  const ramc = norm360((gast + lon / 15) * 15);
  const eps = toRad(meanObliquity(date));
  const phi = toRad(lat);

  const y = Math.cos(toRad(ramc));
  const x = -(
    Math.sin(toRad(ramc)) * Math.cos(eps) +
    Math.tan(phi) * Math.sin(eps)
  );

  let longitude = norm360(toDeg(Math.atan2(y, x)));

  // At extreme latitudes the closed form can flip to the descendant branch.
  // Verify against the numeric horizon solve only there (rare, cheap).
  if (Math.abs(lat) > 60) {
    const numeric = ascendantNumeric(date, lat, lon);
    if (numeric !== null) {
      const diff = Math.abs(norm360(longitude - numeric + 180) - 180);
      if (diff > 90) longitude = norm360(longitude + 180);
    }
  }

  return longitude;
}

/** Numeric ascendant: scans the ecliptic for the point on the eastern horizon. */
export function ascendantNumeric(date, lat, lon) {
  const observer = makeObserver(lat, lon);
  const time = Astronomy.MakeTime(date);
  const rotation = Astronomy.Rotation_ECT_EQD(time);

  const altitudeAt = (tropicalLongitude) => {
    const sphere = new Astronomy.Spherical(0, tropicalLongitude, 1);
    const vector = Astronomy.VectorFromSphere(sphere, time);
    const equatorial = Astronomy.RotateVector(rotation, vector);
    const { ra, dec } = Astronomy.EquatorFromVector(equatorial);
    // No refraction: the ascendant is the *true* ecliptic/horizon intersection.
    return Astronomy.Horizon(time, observer, ra, dec, null).altitude;
  };

  let previous = null;
  for (let degree = 0; degree <= 360; degree += 15) {
    const altitude = altitudeAt(degree % 360);
    if (previous && previous.altitude > 0 && altitude <= 0) {
      let lo = previous.degree;
      let hi = degree;
      for (let i = 0; i < 26; i += 1) {
        const mid = (lo + hi) / 2;
        if (altitudeAt(mid) > 0) lo = mid;
        else hi = mid;
      }
      return norm360((lo + hi) / 2);
    }
    previous = { degree, altitude };
  }

  return null;
}

export function ascendant(date, lat, lon) {
  const tropical = ascendantLongitude(date, lat, lon);
  const sidereal = norm360(tropical - lahiriAyanamsa(date));
  const rashi = rashiFromLongitude(sidereal);
  return {
    longitude: Number(sidereal.toFixed(4)),
    rashi,
  };
}

/** Next time the rising sign changes after `date` (searched in 4 min steps). */
export function nextLagnaChange(date, lat, lon, maxHours = 6) {
  const start = ascendant(date, lat, lon);
  const stepMs = 4 * 60 * 1000;
  const limit = date.getTime() + maxHours * 3600 * 1000;

  let previous = date.getTime();
  let cursor = previous + stepMs;

  while (cursor <= limit) {
    const probe = ascendant(new Date(cursor), lat, lon);
    if (probe.rashi.index !== start.rashi.index) {
      let lo = previous;
      let hi = cursor;
      for (let i = 0; i < 18; i += 1) {
        const mid = (lo + hi) / 2;
        const midRashi = ascendant(new Date(mid), lat, lon).rashi.index;
        if (midRashi === start.rashi.index) lo = mid;
        else hi = mid;
      }
      return new Date(hi);
    }
    previous = cursor;
    cursor += stepMs;
  }

  return null;
}

/* -------------------------------------------------------------------------- */
/* Lunar month / samvat                                                       */
/* -------------------------------------------------------------------------- */

/**
 * Amanta lunar month.
 *
 * The month begins at the new moon and is named after the solar sign the Sun
 * occupies at that new moon: Sun in Meena -> Chaitra, Mesha -> Vaishakha, ...
 */
export function lunarMonthInfo(date) {
  const newMoon = previousNewMoon(date);
  if (!newMoon) return null;

  const sunSign = Math.floor(siderealSunLongitude(newMoon) / 30) % 12;
  const monthIndex = (sunSign + 1) % 12;

  const earlierNewMoon = previousNewMoon(new Date(newMoon.getTime() - 5 * MS_PER_DAY));
  const earlierSunSign = earlierNewMoon
    ? Math.floor(siderealSunLongitude(earlierNewMoon) / 30) % 12
    : null;

  // Two consecutive new moons in the same solar sign -> Adhika (extra) month.
  const isAdhika = earlierSunSign !== null && earlierSunSign === sunSign;

  const rituIndex = Math.floor(monthIndex / 2) % 6;

  return {
    index: monthIndex,
    number: monthIndex + 1,
    name: LUNAR_MONTHS[monthIndex],
    isAdhika,
    startsAt: newMoon,
    sunSignIndex: sunSign,
    rituIndex,
  };
}

/**
 * Vikram Samvat year. The year rolls over at Chaitra Shukla Pratipada.
 */
export function vikramSamvat(date, lunarMonth, tithi) {
  const gregorianYear = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const isBeforeNewYear =
    month < 3 ||
    (month === 3 &&
      lunarMonth &&
      lunarMonth.index === 0 &&
      tithi.paksha === "krishna");
  return gregorianYear + (isBeforeNewYear ? 56 : 57);
}

/** Detects a sankranti (solar ingress) between sunrise and the next sunrise. */
export function solarIngress(fromDate, toDate) {
  const from = Math.floor(siderealSunLongitude(fromDate) / 30) % 12;
  const to = Math.floor(siderealSunLongitude(toDate) / 30) % 12;
  if (from === to) return null;

  let lo = fromDate.getTime();
  let hi = toDate.getTime();
  for (let i = 0; i < 30; i += 1) {
    const mid = (lo + hi) / 2;
    if (Math.floor(siderealSunLongitude(new Date(mid)) / 30) % 12 === from) {
      lo = mid;
    } else {
      hi = mid;
    }
  }

  return { fromSign: from, toSign: to, at: new Date(hi) };
}
