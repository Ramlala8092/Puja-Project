// The only file the UI imports Panchang data from. To use a verified API, write a
// provider with the same shape as samplePanchangProvider and assign it here.
// Keep API keys on the backend, never in this folder.
import { samplePanchangProvider as provider } from "./samplePanchangProvider";

export const panchangInfo = provider.info;
export const getDays = (from, to) => provider.getDays(from, to);
export const getEvents = () => provider.getEvents();
