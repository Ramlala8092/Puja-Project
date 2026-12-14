/** Date, time and label helpers shared by the frontend views. */

export function todayKey(timeZone) {
  if (!timeZone) {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
      now.getDate(),
    ).padStart(2, "0")}`;
  }

  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function addDays(dateKey, days) {
  const [year, month, day] = dateKey.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + days));
  return date.toISOString().slice(0, 10);
}

export function addMonths(monthKey, months) {
  const [year, month] = monthKey.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1 + months, 1));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
}

export function monthOf(dateKey) {
  return (dateKey || todayKey()).slice(0, 7);
}

export function monthBounds(monthKey) {
  const [year, month] = monthKey.split("-").map(Number);
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return {
    first: `${monthKey}-01`,
    last: `${monthKey}-${String(lastDay).padStart(2, "0")}`,
    days: lastDay,
    year,
    month,
  };
}

/** Parses YYYY-MM-DD as a *local* date (avoids the UTC off-by-one). */
export function parseDateKey(dateKey) {
  if (!dateKey) return null;
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function formatDate(dateKey, language = "en", options = {}) {
  const date = dateKey instanceof Date ? dateKey : parseDateKey(dateKey);
  if (!date || Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(language === "hi" ? "hi-IN" : "en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    ...options,
  }).format(date);
}

export function formatShortDate(dateKey, language = "en") {
  const date = parseDateKey(dateKey);
  if (!date || Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(language === "hi" ? "hi-IN" : "en-IN", {
    day: "numeric",
    month: "short",
  }).format(date);
}

export function formatMonth(monthKey, language = "en") {
  const [year, month] = monthKey.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, 1));
  return new Intl.DateTimeFormat(language === "hi" ? "hi-IN" : "en-IN", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function formatWeekday(dateKey, language = "en", style = "long") {
  const date = parseDateKey(dateKey);
  if (!date) return "";
  return new Intl.DateTimeFormat(language === "hi" ? "hi-IN" : "en-IN", {
    weekday: style,
  }).format(date);
}

/** Formats an API time object ({ iso, display, key }) in the requested locale. */
export function formatApiTime(time, language = "en") {
  if (!time) return "—";
  if (!time.iso) return time.display || "—";
  const date = new Date(time.iso);
  if (Number.isNaN(date.getTime())) return time.display || "—";
  return new Intl.DateTimeFormat(language === "hi" ? "hi-IN" : "en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: time.tz || undefined,
  }).format(date);
}

export function timeRange(range, language = "en") {
  if (!range?.start || !range?.end) return "—";
  return `${formatApiTime(range.start, language)} – ${formatApiTime(range.end, language)}`;
}

export function initials(name = "") {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("") || "🙏"
  );
}

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function relativeDayLabel(dateKey, language = "en", today = todayKey()) {
  if (dateKey === today) return language === "hi" ? "आज" : "Today";
  if (dateKey === addDays(today, 1)) return language === "hi" ? "कल" : "Tomorrow";
  if (dateKey === addDays(today, -1)) return language === "hi" ? "कल" : "Yesterday";
  return null;
}

export function daysBetween(fromKey, toKey) {
  const from = parseDateKey(fromKey);
  const to = parseDateKey(toKey);
  if (!from || !to) return 0;
  return Math.round((to - from) / 86400000);
}
