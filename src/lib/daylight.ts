/**
 * Sunrise / sunset / day length, computed locally with the NOAA solar equations
 * (accurate to about a minute at the latitudes used here). No API, no keys, no network.
 *
 * Everything is calculated as UTC instants. Formatting for a place's time zone is left to
 * `Intl.DateTimeFormat`, which keeps daylight-saving rules out of this file.
 */

export type Place = {
  id: string;
  name: string;
  /** Degrees, north positive. */
  lat: number;
  /** Degrees, east positive. */
  lon: number;
  /** IANA time zone used to display local times. */
  timeZone: string;
};

export const PLACES: readonly Place[] = [
  { id: "reykjavik", name: "Reykjavík", lat: 64.1466, lon: -21.9426, timeZone: "Atlantic/Reykjavik" },
  { id: "akureyri", name: "Akureyri", lat: 65.6835, lon: -18.1262, timeZone: "Atlantic/Reykjavik" },
  { id: "tromso", name: "Tromsø", lat: 69.6492, lon: 18.9553, timeZone: "Europe/Oslo" },
  { id: "london", name: "London", lat: 51.5072, lon: -0.1276, timeZone: "Europe/London" },
] as const;

export type SunTimes =
  /** The sun rises and sets on this day. */
  | { kind: "normal"; sunrise: Date; sunset: Date; dayLengthMinutes: number }
  /** The sun stays above the horizon all day (midnight sun). */
  | { kind: "polar-day"; dayLengthMinutes: 1440 }
  /** The sun stays below the horizon all day (polar night). */
  | { kind: "polar-night"; dayLengthMinutes: 0 };

const rad = (deg: number) => (deg * Math.PI) / 180;
const deg = (radians: number) => (radians * 180) / Math.PI;

/** Zenith for "official" sunrise/sunset: 90° plus refraction and the sun's apparent radius. */
const OFFICIAL_ZENITH = 90.833;

function julianDay(year: number, month: number, day: number): number {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524.5;
}

/** Declination (degrees) and equation of time (minutes) for a Julian century. */
function solarPosition(t: number): { declination: number; equationOfTime: number } {
  const meanLongitude = (280.46646 + t * (36000.76983 + t * 0.0003032)) % 360;
  const meanAnomaly = 357.52911 + t * (35999.05029 - 0.0001537 * t);
  const eccentricity = 0.016708634 - t * (0.000042037 + 0.0000001267 * t);

  const m = rad(meanAnomaly);
  const center =
    Math.sin(m) * (1.914602 - t * (0.004817 + 0.000014 * t)) +
    Math.sin(2 * m) * (0.019993 - 0.000101 * t) +
    Math.sin(3 * m) * 0.000289;

  const trueLongitude = meanLongitude + center;
  const omega = 125.04 - 1934.136 * t;
  const apparentLongitude = trueLongitude - 0.00569 - 0.00478 * Math.sin(rad(omega));

  const meanObliquity =
    23 + (26 + (21.448 - t * (46.815 + t * (0.00059 - t * 0.001813))) / 60) / 60;
  const obliquity = meanObliquity + 0.00256 * Math.cos(rad(omega));

  const declination = deg(Math.asin(Math.sin(rad(obliquity)) * Math.sin(rad(apparentLongitude))));

  const y = Math.tan(rad(obliquity) / 2) ** 2;
  const l0 = rad(meanLongitude);
  const equationOfTime =
    4 *
    deg(
      y * Math.sin(2 * l0) -
        2 * eccentricity * Math.sin(m) +
        4 * eccentricity * y * Math.sin(m) * Math.cos(2 * l0) -
        0.5 * y * y * Math.sin(4 * l0) -
        1.25 * eccentricity * eccentricity * Math.sin(2 * m),
    );

  return { declination, equationOfTime };
}

/** Sun times for a calendar date (year, 1-12 month, day) at a place. */
export function sunTimes(year: number, month: number, day: number, place: Pick<Place, "lat" | "lon">): SunTimes {
  // Evaluate the sun's position at noon UTC of the day.
  const t = (julianDay(year, month, day) + 0.5 - 2451545) / 36525;
  const { declination, equationOfTime } = solarPosition(t);

  const lat = rad(place.lat);
  const decl = rad(declination);
  const cosHourAngle =
    Math.cos(rad(OFFICIAL_ZENITH)) / (Math.cos(lat) * Math.cos(decl)) - Math.tan(lat) * Math.tan(decl);

  // Outside [-1, 1] the sun never crosses the horizon: say so instead of returning NaN.
  if (cosHourAngle > 1) return { kind: "polar-night", dayLengthMinutes: 0 };
  if (cosHourAngle < -1) return { kind: "polar-day", dayLengthMinutes: 1440 };

  const hourAngleDegrees = deg(Math.acos(cosHourAngle));
  const solarNoonMinutes = 720 - 4 * place.lon - equationOfTime; // minutes after 00:00 UTC
  const midnightUtc = Date.UTC(year, month - 1, day);

  return {
    kind: "normal",
    sunrise: new Date(midnightUtc + (solarNoonMinutes - 4 * hourAngleDegrees) * 60_000),
    sunset: new Date(midnightUtc + (solarNoonMinutes + 4 * hourAngleDegrees) * 60_000),
    dayLengthMinutes: 8 * hourAngleDegrees,
  };
}

/** Day length in minutes for every day of a year (index 0 = 1 January). */
export function yearOfDayLengths(year: number, place: Pick<Place, "lat" | "lon">): number[] {
  const days = daysInYear(year);
  return Array.from({ length: days }, (_, i) => {
    const date = new Date(Date.UTC(year, 0, 1 + i));
    return sunTimes(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate(), place).dayLengthMinutes;
  });
}

export function daysInYear(year: number): number {
  return (Date.UTC(year + 1, 0, 1) - Date.UTC(year, 0, 1)) / 86_400_000;
}

export function formatDuration(minutes: number): string {
  const total = Math.round(minutes);
  return `${Math.floor(total / 60)} h ${String(total % 60).padStart(2, "0")} min`;
}

/** "+3 min 12 s" / "−2 min 41 s": change in day length, shown to the second. */
export function formatChange(deltaMinutes: number): string {
  const sign = deltaMinutes < 0 ? "−" : "+";
  const totalSeconds = Math.round(Math.abs(deltaMinutes) * 60);
  return `${sign}${Math.floor(totalSeconds / 60)} min ${String(totalSeconds % 60).padStart(2, "0")} s`;
}

export function formatLocalTime(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone }).format(date);
}
