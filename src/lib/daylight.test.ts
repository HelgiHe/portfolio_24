import assert from "node:assert/strict";
import { test } from "node:test";
import { PLACES, daysInYear, formatChange, formatDuration, sunTimes, yearOfDayLengths } from "./daylight.ts";

const place = (id: string) => PLACES.find((p) => p.id === id)!;
const utcClock = (d: Date) => d.getUTCHours() * 60 + d.getUTCMinutes();

/** Reference values are published almanac times, so allow a few minutes of tolerance. */
function near(actual: number, expected: number, toleranceMinutes: number, label: string) {
  assert.ok(Math.abs(actual - expected) <= toleranceMinutes, `${label}: expected ~${expected}, got ${actual.toFixed(1)}`);
}

test("Reykjavík winter solstice is about 4 h 8 min, sunrise ~11:22 and sunset ~15:30", () => {
  const t = sunTimes(2026, 12, 21, place("reykjavik"));
  assert.equal(t.kind, "normal");
  if (t.kind !== "normal") return;
  near(t.dayLengthMinutes, 4 * 60 + 8, 4, "day length");
  near(utcClock(t.sunrise), 11 * 60 + 22, 4, "sunrise"); // Iceland is UTC+0 all year
  near(utcClock(t.sunset), 15 * 60 + 30, 4, "sunset");
});

test("Reykjavík summer solstice is about 21 h 9 min", () => {
  const t = sunTimes(2026, 6, 21, place("reykjavik"));
  assert.equal(t.kind, "normal");
  if (t.kind !== "normal") return;
  near(t.dayLengthMinutes, 21 * 60 + 9, 5, "day length");
});

test("London solstices are about 16 h 38 min and 7 h 49 min", () => {
  const summer = sunTimes(2026, 6, 21, place("london"));
  const winter = sunTimes(2026, 12, 21, place("london"));
  near(summer.dayLengthMinutes, 16 * 60 + 38, 4, "summer");
  near(winter.dayLengthMinutes, 7 * 60 + 49, 4, "winter");
});

test("equinox day length is just over 12 hours (refraction adds a few minutes)", () => {
  const t = sunTimes(2026, 3, 20, place("london"));
  near(t.dayLengthMinutes, 12 * 60 + 10, 8, "equinox");
});

test("Tromsø has polar night in December and midnight sun in June", () => {
  assert.deepEqual(sunTimes(2026, 12, 21, place("tromso")), { kind: "polar-night", dayLengthMinutes: 0 });
  assert.deepEqual(sunTimes(2026, 6, 21, place("tromso")), { kind: "polar-day", dayLengthMinutes: 1440 });
});

test("day length never produces NaN anywhere in a year, at any place", () => {
  for (const p of PLACES) {
    for (const minutes of yearOfDayLengths(2026, p)) {
      assert.ok(Number.isFinite(minutes) && minutes >= 0 && minutes <= 1440);
    }
  }
});

test("years have the right number of days", () => {
  assert.equal(daysInYear(2026), 365);
  assert.equal(daysInYear(2028), 366);
  assert.equal(yearOfDayLengths(2028, place("reykjavik")).length, 366);
});

test("formatting", () => {
  assert.equal(formatDuration(248.4), "4 h 08 min");
  assert.equal(formatDuration(1269), "21 h 09 min");
  assert.equal(formatChange(3.2), "+3 min 12 s");
  assert.equal(formatChange(-2.6833), "−2 min 41 s");
});
