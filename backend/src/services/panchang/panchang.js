import {
  addDays,
  addMinutes,
  displayTime,
  formatDuration,
  minutesBetween,
  timeKeyInTz,
  weekdayIndex,
} from "../../utils/time.js";
import {
  CHOGHADIYA_DAY,
  CHOGHADIYA_NAMES,
  CHOGHADIYA_NIGHT,
  EKADASHI_NAMES,
  GULIKA_SEGMENT,
  LUNAR_MONTHS,
  RAHU_SEGMENT,
  RITUS,
  WEEKDAYS,
  WEEKDAY_PUJA,
  YAMAGANDA_SEGMENT,
} from "../../utils/constants.js";
import { festivalRules, vratRules } from "../calendar/festivalRules.js";
import * as Astro from "./astro.js";

/**
 * Panchang service.
 *
 * Every value returned here is derived from services/panchang/astro.js, which
 * computes real ephemeris positions. Nothing is randomised or hard-coded.
 */

const ALL_RULES = [...festivalRules, ...vratRules];

function timeInfo(date, tz) {
  if (!date) return null;
  return {
    iso: date.toISOString(),
    display: displayTime(date, tz),
    key: timeKeyInTz(date, tz),
  };
}

function rangeInfo(start, end, tz) {
  if (!start || !end) return null;
  return {
    start: timeInfo(start, tz),
    end: timeInfo(end, tz),
    durationMinutes: minutesBetween(start, end),
    duration: formatDuration(minutesBetween(start, end)),
  };
}

/** Split a span into `total` equal parts and return the 1-based `index` part. */
function nthSegment(start, end, index, total) {
  if (!start || !end) return null;
  const span = end.getTime() - start.getTime();
  const part = span / total;
  const segStart = new Date(start.getTime() + part * (index - 1));
  const segEnd = new Date(start.getTime() + part * index);
  return { start: segStart, end: segEnd };
}

function choghadiyaList(names, start, end, tz) {
  if (!start || !end) return [];
  const span = end.getTime() - start.getTime();
  const part = span / names.length;
  return names.map((name, index) => {
    const meta = CHOGHADIYA_NAMES[name];
    const segStart = new Date(start.getTime() + part * index);
    const segEnd = new Date(start.getTime() + part * (index + 1));
    return {
      name: { en: meta.en, hi: meta.hi },
      nature: meta.nature,
      start: timeInfo(segStart, tz),
      end: timeInfo(segEnd, tz),
    };
  });
}

/**
 * State of the five angas at one instant.
 * `light` skips nakshatra/yoga/karana, and `skipMonth` reuses the sunrise
 * month - both keep month/year calendar generation fast.
 */
function stateAt(moment, { light = false, skipMonth = false } = {}) {
  if (!moment) return null;

  const tithi = Astro.tithiInfo(moment);
  const month = skipMonth ? null : Astro.lunarMonthInfo(moment);

  if (light) return { tithi, month };

  return {
    tithi,
    month,
    nakshatra: Astro.nakshatraInfo(moment),
    yoga: Astro.yogaInfo(moment),
    karana: Astro.karanaInfo(moment),
  };
}

function purnimantaMonth(month, tithi) {
  if (!month) return null;
  // Purnimanta months name the Krishna paksha after the *next* month.
  const index =
    tithi.paksha === "krishna" ? (month.index + 1) % 12 : month.index;
  return { index, name: LUNAR_MONTHS[index] };
}

function solarIngressForDay(sunrise, nextSunrise) {
  if (!sunrise || !nextSunrise) return null;
  return Astro.solarIngress(sunrise, nextSunrise);
}

function buildObservances({ states, weekday, solar, fixedDate }) {
  const found = [];

  for (const rule of ALL_RULES) {
    if (rule.fixed) {
      if (
        fixedDate.month === rule.fixed.month &&
        fixedDate.day === rule.fixed.day
      ) {
        found.push(rule);
      }
      continue;
    }

    if (rule.solarSign !== undefined) {
      if (solar && solar.toSign === rule.solarSign) found.push(rule);
      continue;
    }

    const state = states[rule.window || "sunrise"];
    if (!state || !state.tithi || !state.month) continue;
    if (state.tithi.number !== rule.tithi) continue;
    if (rule.paksha !== "both" && rule.paksha !== state.tithi.paksha) continue;
    if (rule.month !== undefined && state.month.index !== rule.month) continue;
    found.push(rule);
  }

  return found
    .map((rule) => {
      const state = rule.window ? states[rule.window] : states.sunrise;
      let name = rule.name;
      if (rule.slug === "ekadashi" && state?.month) {
        const named = EKADASHI_NAMES[state.month.index]?.[state.tithi.paksha];
        if (named) {
          // Adhika (intercalary) months repeat the Ekadashi of that month.
          name = state.month.isAdhika
            ? {
                en: `Adhika ${named.en}`,
                hi: `अधिक ${named.hi}`,
              }
            : named;
        }
      }

      return {
        slug: rule.slug,
        name,
        type: rule.type,
        emoji: rule.emoji || null,
        description: rule.description || null,
        regions: rule.regions || null,
        observance: rule.window || (rule.solarSign !== undefined ? "solar" : "sunrise"),
        tithi: state?.tithi
          ? {
              number: state.tithi.number,
              paksha: state.tithi.paksha,
              name: state.tithi.name,
            }
          : null,
      };
    })
    .sort((a, b) => (a.type === b.type ? 0 : a.type === "festival" ? -1 : 1));
}

/**
 * Full panchang for one date + location.
 *
 * @param {string} dateKey YYYY-MM-DD in the location's timezone
 * @param {object} location { id, name, state, country, lat, lon, tz }
 * @param {object} options { summary: boolean } - summary skips lagna, choghadiya
 *   and end-times to keep month/year calendar requests fast.
 */
function computePanchang(dateKey, location, options = {}) {
  const { summary = false } = options;
  const tz = location.tz;

  const sun = Astro.sunTimes(location, dateKey);

  if (!sun.sunrise || !sun.sunset) {
    return {
      date: dateKey,
      location: {
        id: location.id,
        name: location.name,
        state: location.state,
        country: location.country,
        lat: location.lat,
        lon: location.lon,
        tz,
      },
      error:
        "Sunrise/sunset do not occur at this location on this date (polar day/night).",
    };
  }

  const sunriseTithi = Astro.tithiInfo(sun.sunrise);

  // Moonrise is only needed for moonrise-based observances (Sankashti /
  // Karva Chauth) or for the full panchang response. Skipping it keeps
  // month/year calendar generation fast.
  const needsMoonrise =
    !summary ||
    (sunriseTithi.paksha === "krishna" &&
      sunriseTithi.number >= 3 &&
      sunriseTithi.number <= 4);
  const moon = needsMoonrise
    ? Astro.moonTimes(location, dateKey)
    : { moonrise: null, moonset: null };

  const dayLength = minutesBetween(sun.sunrise, sun.sunset);
  const nextSunrise = sun.nextSunrise || addMinutes(sun.sunrise, 24 * 60);
  const nightLength = minutesBetween(sun.sunset, nextSunrise);

  const moments = {
    sunrise: sun.sunrise,
    midday: addMinutes(sun.sunrise, dayLength / 2),
    aparahna: addMinutes(sun.sunset, -144), // last 3 muhurtas before sunset
    pradosh: addMinutes(sun.sunset, 24),
    nishita: addMinutes(sun.sunset, nightLength / 2),
    moonrise: moon.moonrise || addMinutes(sun.sunset, nightLength / 2),
  };

  // The lunar month can only change around the new moon, i.e. on Amavasya or on
  // the Shukla Pratipada that follows it. Only then may a cached month hint be
  // reused.
  const monthMayChange =
    (sunriseTithi.paksha === "krishna" && sunriseTithi.number === 15) ||
    (sunriseTithi.paksha === "shukla" && sunriseTithi.number === 1);

  const states = {
    sunrise: {
      tithi: sunriseTithi,
      month:
        (!monthMayChange && options.monthHint) ||
        Astro.lunarMonthInfo(sun.sunrise),
      nakshatra: Astro.nakshatraInfo(sun.sunrise),
      yoga: Astro.yogaInfo(sun.sunrise),
      karana: Astro.karanaInfo(sun.sunrise),
    },
  };

  const sunriseMonth = states.sunrise.month;

  for (const [key, moment] of Object.entries(moments)) {
    if (key === "sunrise") continue;
    states[key] = stateAt(moment, {
      light: true,
      skipMonth: !monthMayChange && Boolean(sunriseMonth),
    });
    if (!monthMayChange && sunriseMonth) states[key].month = sunriseMonth;
  }



  const weekday = weekdayIndex(dateKey, tz);
  const solar = solarIngressForDay(sun.sunrise, nextSunrise);
  const [year, monthNumber, dayNumber] = dateKey.split("-").map(Number);

  const sunriseState = states.sunrise;
  const samvat = Astro.vikramSamvat(
    sun.sunrise,
    sunriseState.month,
    sunriseState.tithi,
  );

  const rahu = nthSegment(
    sun.sunrise,
    sun.sunset,
    RAHU_SEGMENT[weekday],
    8,
  );
  const yamaganda = nthSegment(
    sun.sunrise,
    sun.sunset,
    YAMAGANDA_SEGMENT[weekday],
    8,
  );
  const gulika = nthSegment(sun.sunrise, sun.sunset, GULIKA_SEGMENT[weekday], 8);

  const abhijit = {
    start: addMinutes(sun.sunrise, (dayLength / 15) * 7),
    end: addMinutes(sun.sunrise, (dayLength / 15) * 8),
  };
  const brahma = {
    start: addMinutes(sun.sunrise, -96),
    end: addMinutes(sun.sunrise, -48),
  };

  const observances = buildObservances({
    states,
    weekday,
    solar,
    fixedDate: { month: monthNumber, day: dayNumber },
  });

  const payload = {
    date: dateKey,
    location: {
      id: location.id,
      name: location.name,
      state: location.state,
      country: location.country,
      lat: location.lat,
      lon: location.lon,
      tz,
    },
    weekday: {
      index: weekday,
      name: WEEKDAYS[weekday],
    },
    hinduDate: {
      tithi: sunriseState.tithi.name,
      paksha: sunriseState.tithi.pakshaName,
      month: {
        amanta: sunriseState.month?.name || null,
        purnimanta: purnimantaMonth(
          sunriseState.month,
          sunriseState.tithi,
        )?.name,
        isAdhika: Boolean(sunriseState.month?.isAdhika),
      },
      ritu: RITUS[sunriseState.month?.rituIndex ?? 0],
      samvat: {
        vikram: samvat,
        label: { en: `Vikram Samvat ${samvat}`, hi: `विक्रम संवत ${samvat}` },
      },
    },
    tithi: {
      ...sunriseState.tithi,
      endsAt: summary ? null : timeInfo(Astro.tithiEnd(sun.sunrise), tz),
    },
    nakshatra: {
      ...sunriseState.nakshatra,
      endsAt: summary ? null : timeInfo(Astro.nakshatraEnd(sun.sunrise), tz),
    },
    yoga: {
      ...sunriseState.yoga,
      endsAt: summary ? null : timeInfo(Astro.yogaEnd(sun.sunrise), tz),
    },
    karana: {
      ...sunriseState.karana,
      endsAt: summary ? null : timeInfo(Astro.karanaEnd(sun.sunrise), tz),
    },
    sun: {
      sunrise: timeInfo(sun.sunrise, tz),
      sunset: timeInfo(sun.sunset, tz),
      nextSunrise: timeInfo(nextSunrise, tz),
      dayLengthMinutes: dayLength,
      dayLength: formatDuration(dayLength),
    },
    moon: {
      moonrise: timeInfo(moon.moonrise, tz),
      moonset: timeInfo(moon.moonset, tz),
    },
    muhurat: {
      rahuKaal: rahu
        ? { ...rangeInfo(rahu.start, rahu.end, tz), type: "inauspicious" }
        : null,
      yamaganda: yamaganda
        ? { ...rangeInfo(yamaganda.start, yamaganda.end, tz), type: "inauspicious" }
        : null,
      gulikaKaal: gulika
        ? { ...rangeInfo(gulika.start, gulika.end, tz), type: "inauspicious" }
        : null,
      abhijitMuhurat: {
        ...rangeInfo(abhijit.start, abhijit.end, tz),
        type: "auspicious",
      },
      brahmaMuhurat: {
        ...rangeInfo(brahma.start, brahma.end, tz),
        type: "auspicious",
      },
    },
    choghadiya: summary
      ? null
      : {
          day: choghadiyaList(
            CHOGHADIYA_DAY[weekday],
            sun.sunrise,
            sun.sunset,
            tz,
          ),
          night: choghadiyaList(
            CHOGHADIYA_NIGHT[weekday],
            sun.sunset,
            nextSunrise,
            tz,
          ),
        },
    lagna: null,
    observances,
    festivals: observances.filter((item) => item.type === "festival"),
    vrat: observances.filter((item) => item.type === "vrat"),
    weekdayPuja: {
      ...WEEKDAY_PUJA[weekday],
      isVrat: false,
    },
    solarIngress: solar
      ? {
          fromSign: solar.fromSign,
          toSign: solar.toSign,
          at: timeInfo(solar.at, tz),
        }
      : null,
    engine: {
      source: "astronomy-engine (VSOP87/ELP-2000)",
      ayanamsa: {
        system: "Lahiri / Chitrapaksha",
        value: Number(Astro.lahiriAyanamsa(sun.sunrise).toFixed(4)),
      },
      convention:
        "Tithi and nakshatra are reported at local sunrise; festival rules are evaluated at their traditional observance window (sunrise, midday, pradosh, nishita or moonrise).",
      computedAt: new Date().toISOString(),
    },
  };

  if (!summary) {
    const lagnaAtSunrise = Astro.ascendant(sun.sunrise, location.lat, location.lon);
    const lagnaEnds = Astro.nextLagnaChange(
      sun.sunrise,
      location.lat,
      location.lon,
    );
    payload.lagna = {
      atSunrise: {
        rashi: lagnaAtSunrise.rashi.name,
        index: lagnaAtSunrise.rashi.index,
        degreeInSign: lagnaAtSunrise.rashi.degreeInSign,
      },
      shubhLagna: {
        rashi: lagnaAtSunrise.rashi.name,
        index: lagnaAtSunrise.rashi.index,
        start: timeInfo(sun.sunrise, tz),
        end: lagnaEnds ? timeInfo(lagnaEnds, tz) : null,
        note: {
          en: "The rising sign (lagna) at sunrise. Lagna suitability depends on the activity, so a family pandit may choose a different window.",
          hi: "सूर्योदय के समय उदीयमान लग्न। किसी कार्य के लिए शुभ लग्न कार्य के अनुसार तय होता है, इसलिए पारिवारिक पंडित भिन्न समय चुन सकते हैं।",
        },
      },
      nextChangeAt: lagnaEnds ? timeInfo(lagnaEnds, tz) : null,
    };
  }

  // Internal, non-enumerable: lets month grids reuse the lunar month instead of
  // searching for the previous new moon on every single day.
  Object.defineProperty(payload, "_sunriseMonth", {
    value: sunriseMonth,
    enumerable: false,
  });

  return payload;
}

function applyObservances(payload, observances) {
  payload.observances = observances;
  payload.festivals = observances.filter((item) => item.type === "festival");
  payload.vrat = observances.filter((item) => item.type === "vrat");
}

/**
 * Removes the second sunrise of a tithi from the observance list.
 *
 * A tithi lasts ~24h, so it can be present at two consecutive sunrises. Hindu
 * practice observes the vrat/festival on the first of those days, which is what
 * this de-duplication implements.
 */
function dedupeAgainst(previous, current) {
  const previousSlugs = new Set(previous.map((item) => item.slug));
  return current.filter((item) => !previousSlugs.has(item.slug));
}

/**
 * Panchang for one date + location, with the observance de-duplication applied.
 * Set `options.skipDedupe` when the caller already handles it (month grids).
 */
export function getPanchang(dateKey, location, options = {}) {
  const payload = computePanchang(dateKey, location, options);
  if (options.skipDedupe || payload.error) return payload;

  const previousDay = computePanchang(addDays(dateKey, -1), location, {
    summary: true,
    skipDedupe: true,
  });

  if (!previousDay.error) {
    applyObservances(
      payload,
      dedupeAgainst(previousDay.observances, payload.observances),
    );
  }

  return payload;
}

/** Compact panchang for every day of a month (calendar grid). */
export function getMonthPanchang(monthKey, location) {
  const [year, month] = monthKey.split("-").map(Number);
  const totalDays = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const days = [];
  let previous = null;
  let monthHint = null;

  for (let day = 1; day <= totalDays; day += 1) {
    const dateKey = `${monthKey}-${String(day).padStart(2, "0")}`;
    const payload = computePanchang(dateKey, location, {
      summary: true,
      skipDedupe: true,
      monthHint,
    });

    if (!payload.error && previous) {
      applyObservances(
        payload,
        dedupeAgainst(previous.observances, payload.observances),
      );
    }

    if (!payload.error) {
      previous = payload;
      monthHint = payload._sunriseMonth || monthHint;
    }
    days.push(payload);
  }

  return days;
}

/** Panchang for a range of dates, used by the dashboard week strip. */
export function getRangePanchang(startKey, days, location) {
  const out = [];
  let previous = null;
  let monthHint = null;

  for (let i = 0; i < days; i += 1) {
    const payload = computePanchang(addDays(startKey, i), location, {
      summary: true,
      skipDedupe: true,
      monthHint,
    });

    if (!payload.error && previous) {
      applyObservances(
        payload,
        dedupeAgainst(previous.observances, payload.observances),
      );
    }

    if (!payload.error) {
      previous = payload;
      monthHint = payload._sunriseMonth || monthHint;
    }
    out.push(payload);
  }

  return out;
}


export { stateAt };
