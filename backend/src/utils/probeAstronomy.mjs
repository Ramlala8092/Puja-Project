import * as Astronomy from "astronomy-engine";

const date = new Date("2026-03-19T06:00:00Z");
const sun = Astronomy.SunPosition(date);
const moon = Astronomy.EclipticGeoMoon(date);
const observer = new Astronomy.Observer(25.5941, 85.1376, 0);
const rise = Astronomy.SearchRiseSet(Astronomy.Body.Sun, observer, +1, date, 1);

console.log({
  sunLongitude: sun.elon,
  moonLongitude: moon.lon,
  moonLatitude: moon.lat,
  sunrise: rise?.date?.toISOString(),
});
