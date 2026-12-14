import * as Astronomy from "astronomy-engine";
import * as Astro from "../services/panchang/astro.js";

const date = new Date("2026-03-19T00:33:29.018Z");
const observer = new Astronomy.Observer(25.3176, 82.9739, 0);
const time = Astronomy.MakeTime(date);
const rotation = Astronomy.Rotation_ECT_EQD(time);

function altitudeAt(tropicalLongitude) {
  const sphere = new Astronomy.Spherical(0, tropicalLongitude, 1);
  const vector = Astronomy.VectorFromSphere(sphere, time);
  const equatorial = Astronomy.RotateVector(rotation, vector);
  const { ra, dec } = Astronomy.EquatorFromVector(equatorial);
  return Astronomy.Horizon(time, observer, ra, dec, null).altitude;
}

const sun = Astro.sunLongitude(date);
const asc = Astro.ascendantLongitude(date, 25.3176, 82.9739);

console.log({
  sunTropical: sun.toFixed(3),
  ascTropical: asc.toFixed(3),
  altAtSun: altitudeAt(sun).toFixed(3),
  altAtAsc: altitudeAt(asc).toFixed(3),
  altAtSunPlus1: altitudeAt(sun + 1).toFixed(3),
  altAtSunPlus5: altitudeAt(sun + 5).toFixed(3),
});
