/**
 * Timezone aware date helpers.
 *
 * Panchang values must be tied to the *local* sunrise of the selected place,
 * so every date conversion in this backend goes through these helpers instead
 * of using the server's own timezone.
 */

const DATE_KEY_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isValidDateKey(value) {
  if (typeof value !== "string" || !DATE_KEY_RE.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const probe = new Date(Date.UTC(y, m - 1, d));
  return (
    probe.getUTCFullYear() === y &&
    probe.getUTCMonth() === m - 1 &&
    probe.getUTCDate() === d
  );
}

export function isValidTime(value) {
  return typeof value === "string" && /^([01]\d|2[0-3]):([0-5]\d)$/.test(value);
}

/** Offset (ms) of `timeZone` at the given instant. */
export function getTimeZoneOffsetMs(date, timeZone) {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const parts = {};
  for (const { type, value } of dtf.formatToParts(date)) parts[type] = value;

  const asUTC = Date.UTC(
    Number(parts.year),
    Number(parts.month) - 1,
    Number(parts.day),
    Number(parts.hour) % 24,
    Number(parts.minute),
    Number(parts.second),
  );

  return asUTC - Math.floor(date.getTime() / 1000) * 1000;
}

/** Convert a wall-clock date/time in `timeZone` into a UTC `Date`. */
export function zonedToUtc(
  { year, month, day, hour = 0, minute = 0 },
  timeZone,
) {
  const naive = Date.UTC(year, month - 1, day, hour, minute, 0);
  let offset = getTimeZoneOffsetMs(new Date(naive), timeZone);
  let utc = naive - offset;

  // Re-check once so DST boundaries resolve to the offset actually in force.
  const refined = getTimeZoneOffsetMs(new Date(utc), timeZone);
  if (refined !== offset) {
    offset = refined;
    utc = naive - offset;
  }

  return new Date(utc);
}

/** Local midnight that starts `dateKey` (YYYY-MM-DD) in `timeZone`. */
export function startOfDayUtc(dateKey, timeZone) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return zonedToUtc({ year, month, day, hour: 0, minute: 0 }, timeZone);
}

/** Local noon of `dateKey` - a safe anchor for whole-day calculations. */
export function localNoonUtc(dateKey, timeZone) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return zonedToUtc({ year, month, day, hour: 12, minute: 0 }, timeZone);
}

/** YYYY-MM-DD of an instant, as seen in `timeZone`. */
export function dateKeyInTz(date, timeZone) {
  const dtf = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return dtf.format(date);
}

export function todayKey(timeZone = "Asia/Kolkata") {
  return dateKeyInTz(new Date(), timeZone);
}

/** Add (or subtract) whole days from a YYYY-MM-DD key. */
export function addDays(dateKey, days) {
  const [y, m, d] = dateKey.split("-").map(Number);
  const probe = new Date(Date.UTC(y, m - 1, d + days));
  return probe.toISOString().slice(0, 10);
}

export function addMonths(dateKey, months) {
  const [y, m, d] = dateKey.split("-").map(Number);
  const probe = new Date(Date.UTC(y, m - 1 + months, d));
  return probe.toISOString().slice(0, 10);
}

export function daysBetween(fromKey, toKey) {
  const a = Date.parse(`${fromKey}T00:00:00Z`);
  const b = Date.parse(`${toKey}T00:00:00Z`);
  return Math.round((b - a) / 86400000);
}

/** 0 = Sunday ... 6 = Saturday, evaluated in the place's timezone. */
export function weekdayIndex(dateKey, timeZone) {
  const noon = localNoonUtc(dateKey, timeZone);
  const name = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
  }).format(noon);
  const map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return map[name] ?? 0;
}

/** "HH:MM" 24h clock string of an instant in `timeZone`. */
export function timeKeyInTz(date, timeZone) {
  if (!date) return null;
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

/** "hh:mm AM/PM" string of an instant in `timeZone`. */
export function displayTime(date, timeZone) {
  if (!date) return null;
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

export function minutesBetween(start, end) {
  return Math.max(0, Math.round((end.getTime() - start.getTime()) / 60000));
}

export function addMinutes(date, minutes) {
  return new Date(date.getTime() + minutes * 60000);
}

export function formatDuration(minutes) {
  const total = Math.max(0, Math.round(minutes));
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

/** Inclusive list of YYYY-MM-DD keys between two dates. */
export function eachDay(startKey, endKey) {
  const days = [];
  let cursor = startKey;
  let guard = 0;
  while (cursor <= endKey && guard < 400) {
    days.push(cursor);
    cursor = addDays(cursor, 1);
    guard += 1;
  }
  return days;
}

export function monthKeyOf(dateKey) {
  return dateKey.slice(0, 7);
}

export function isValidMonthKey(value) {
  return typeof value === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(value);
}

export function monthBounds(monthKey) {
  const [year, month] = monthKey.split("-").map(Number);
  const first = `${monthKey}-01`;
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const last = `${monthKey}-${String(lastDay).padStart(2, "0")}`;
  return { first, last, days: lastDay, year, month };
}
