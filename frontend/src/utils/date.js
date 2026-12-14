// Dates are handled as "YYYY-MM-DD" strings in India time, matching the sample data.
export const todayISO = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

const toUTC = (iso) => new Date(`${iso}T00:00:00Z`);

export const formatDate = (iso, language, options = { day: "numeric", month: "short", year: "numeric" }) =>
  new Intl.DateTimeFormat(language === "hi" ? "hi-IN" : "en-IN", { ...options, timeZone: "UTC" }).format(toUTC(iso));

export const weekday = (iso) => toUTC(iso).getUTCDay();

export const daysBetween = (from, to) => Math.round((toUTC(to) - toUTC(from)) / 86400000);

export const addDays = (iso, count) => {
  const date = toUTC(iso);
  date.setUTCDate(date.getUTCDate() + count);
  return date.toISOString().slice(0, 10);
};

export const addMonths = (month, count) => {
  const [year, number] = month.split("-").map(Number);
  return new Date(Date.UTC(year, number - 1 + count, 1)).toISOString().slice(0, 7);
};

export const monthDays = (month) => {
  const [year, number] = month.split("-").map(Number);
  const count = new Date(Date.UTC(year, number, 0)).getUTCDate();
  return Array.from({ length: count }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`);
};

export const isISODate = (value) =>
  /^\d{4}-\d{2}-\d{2}$/.test(value ?? "") && !Number.isNaN(toUTC(value).getTime()) && addDays(value, 0) === value;
