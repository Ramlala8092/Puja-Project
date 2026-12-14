import { Festival } from "../../models/Festival.js";

/**
 * Merges admin-managed festival content (names, descriptions, active flag)
 * over the calculated observances. Dates always come from the calculation.
 */
export async function loadFestivalContent() {
  const docs = await Festival.find().lean();
  return new Map(docs.map((doc) => [doc.slug, doc]));
}

export function applyFestivalContent(observances, contentMap) {
  if (!contentMap) return observances;

  return observances
    .filter((item) => contentMap.get(item.slug)?.isActive !== false)
    .map((item) => {
      const doc = contentMap.get(item.slug);
      if (!doc) return item;
      return {
        ...item,
        name: doc.name?.en ? doc.name : item.name,
        description: doc.description?.en ? doc.description : item.description,
        emoji: doc.emoji || item.emoji,
        regions: doc.regions?.length ? doc.regions : item.regions,
        isFeatured: Boolean(doc.isFeatured),
      };
    });
}

export function collectFromDays(days, contentMap) {
  const out = [];
  for (const day of days) {
    if (day.error) continue;
    const merged = applyFestivalContent(day.observances, contentMap);
    for (const item of merged) {
      out.push({ ...item, date: day.date, weekday: day.weekday });
    }
  }
  return out;
}
