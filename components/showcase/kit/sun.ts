// Sunset for a place and a day, in minutes after midnight, from NOAA's solar equations.
export function sunset(d: Date, latDeg: number, lon: number, utcOffset: number) {
  const lat = (latDeg * Math.PI) / 180;
  const n = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 0)) / 864e5);
  const g = ((2 * Math.PI) / 365) * (n - 1);
  const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const ha = Math.acos(Math.cos((90.833 * Math.PI) / 180) / (Math.cos(lat) * Math.cos(decl)) - Math.tan(lat) * Math.tan(decl));
  return Math.round(720 - 4 * (lon - (ha * 180) / Math.PI) - eq + utcOffset * 60);
}
export const hhmm = (m: number) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(Math.round(m) % 60).padStart(2, "0")}`;

const rad = Math.PI / 180;
export const dayOfYear = (d: Date) => Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 0)) / 864e5);
/** Where the sun is: altitude above the horizon and azimuth clockwise from north, in degrees. `n` is the day of the year. */
export function sunAt(n: number, min: number, lat: number, lon: number, utcOffset: number) {
  const g = ((2 * Math.PI) / 365) * (n - 1 + (min / 60 - 12) / 24);
  const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const dec = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const h = ((min + eq + 4 * lon - 60 * utcOffset) / 4 - 180) * rad;
  const p = lat * rad;
  const alt = Math.asin(Math.sin(p) * Math.sin(dec) + Math.cos(p) * Math.cos(dec) * Math.cos(h));
  const az = Math.atan2(-Math.sin(h) * Math.cos(dec), Math.cos(p) * Math.sin(dec) - Math.sin(p) * Math.cos(dec) * Math.cos(h));
  return { alt: alt / rad, az: (az / rad + 360) % 360 };
}
/** Sunrise and sunset in minutes after midnight, with the sun's edge on a horizon `dip` degrees below level. */
export function sunDay(n: number, lat: number, lon: number, utcOffset: number, dip = 0) {
  let up = 0, down = 0, was = false;
  for (let m = 0; m < 1440; m++) {
    const on = sunAt(n, m, lat, lon, utcOffset).alt > -0.833 - dip;
    if (on && !was) up = m;
    if (!on && was) down = m;
    was = on;
  }
  return { up, down };
}
