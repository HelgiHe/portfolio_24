"use client";

import { useEffect, useId, useMemo, useState } from "react";
import {
  PLACES,
  daysInYear,
  formatChange,
  formatDuration,
  formatLocalTime,
  sunTimes,
  yearOfDayLengths,
  type SunTimes,
} from "@/lib/daylight";

type State = { date: string; placeId: string };

const DEFAULT_PLACE = "reykjavik";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const pad = (n: number) => String(n).padStart(2, "0");

function todayString() {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/** Parses "YYYY-MM-DD" strictly; returns null for anything that is not a real calendar date. */
function parseDate(value: string | null) {
  const match = value?.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const check = new Date(Date.UTC(year, month - 1, day));
  if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) return null;
  return { year, month, day };
}

function dayOfYear({ year, month, day }: { year: number; month: number; day: number }) {
  return Math.round((Date.UTC(year, month - 1, day) - Date.UTC(year, 0, 1)) / 86_400_000);
}

function dateFromDayOfYear(year: number, index: number) {
  const d = new Date(Date.UTC(year, 0, 1 + index));
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

function readUrlState(): State {
  const params = new URLSearchParams(window.location.search);
  const place = PLACES.find((p) => p.id === params.get("place"));
  const date = params.get("date");
  return { date: parseDate(date) ? (date as string) : todayString(), placeId: place?.id ?? DEFAULT_PLACE };
}

// Chart geometry (SVG user units; the SVG scales to its container).
const W = 800;
const H = 260;
const PAD = { top: 16, right: 12, bottom: 28, left: 34 };

function Chart({
  lengths,
  index,
  year,
  placeName,
  summary,
}: {
  lengths: number[];
  index: number;
  year: number;
  placeName: string;
  summary: string;
}) {
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const x = (i: number) => PAD.left + (i / (lengths.length - 1)) * innerW;
  const y = (minutes: number) => PAD.top + innerH - (minutes / 1440) * innerH;

  const path = lengths.map((v, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const monthStarts = MONTHS.map((_, m) => dayOfYear({ year, month: m + 1, day: 1 }));

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Day length through ${year} in ${placeName}. ${summary}`}
      className="h-auto w-full"
    >
      {[0, 6, 12, 18, 24].map((hours) => (
        <g key={hours}>
          <line
            x1={PAD.left}
            x2={W - PAD.right}
            y1={y(hours * 60)}
            y2={y(hours * 60)}
            stroke="var(--color-border)"
            strokeWidth="1"
          />
          <text
            x={PAD.left - 8}
            y={y(hours * 60) + 4}
            textAnchor="end"
            className="fill-[var(--color-text-muted)]"
            fontSize="11"
            fontFamily="var(--font-geist-mono), monospace"
          >
            {hours}h
          </text>
        </g>
      ))}

      {monthStarts.map((start, m) => (
        <text
          key={MONTHS[m]}
          x={x(start)}
          y={H - 8}
          className="fill-[var(--color-text-muted)]"
          fontSize="11"
          fontFamily="var(--font-geist-mono), monospace"
        >
          {MONTHS[m]}
        </text>
      ))}

      <path d={path} fill="none" stroke="var(--color-text)" strokeWidth="2" strokeLinejoin="round" />
      <line
        x1={x(index)}
        x2={x(index)}
        y1={PAD.top}
        y2={PAD.top + innerH}
        stroke="var(--color-accent)"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <circle cx={x(index)} cy={y(lengths[index])} r="5" fill="var(--color-accent)" />
    </svg>
  );
}

function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div>
      <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--color-text-muted)]">{label}</dt>
      <dd className="mt-2 text-[clamp(1.9rem,4.4vw,3.6rem)] font-medium leading-none tracking-[-0.05em] tabular-nums text-[var(--color-text)]">
        {value}
      </dd>
      {note ? <dd className="mt-2 text-[13px] text-[var(--color-text-secondary)]">{note}</dd> : null}
    </div>
  );
}

function describe(times: SunTimes, timeZone: string) {
  if (times.kind === "polar-day") return { sunrise: "Never sets", sunset: "Midnight sun" };
  if (times.kind === "polar-night") return { sunrise: "Never rises", sunset: "Polar night" };
  return { sunrise: formatLocalTime(times.sunrise, timeZone), sunset: formatLocalTime(times.sunset, timeZone) };
}

const decisions = [
  {
    title: "No API, no key",
    text: "Sun times are computed in the browser from the NOAA solar equations. There is nothing to rate-limit, proxy or keep alive.",
  },
  {
    title: "Polar edge cases are states, not bugs",
    text: "Where the maths has no sunrise, the result is an explicit midnight-sun or polar-night state instead of NaN or a wrong time.",
  },
  {
    title: "Time zones belong to the platform",
    text: "Instants are calculated in UTC and formatted with Intl, so daylight-saving rules stay out of the code.",
  },
  {
    title: "The URL is the state",
    text: "Place and date live in the query string, so any view can be shared or bookmarked without a backend.",
  },
  {
    title: "The logic is tested on its own",
    text: "The calculation is a plain module with its own tests against published almanac times, checked for every day of the year.",
  },
];

export function Daylight() {
  const [state, setState] = useState<State | null>(null);
  const ids = { place: useId(), date: useId(), slider: useId() };

  useEffect(() => {
    // Read the URL and today's date after mount so the server-rendered HTML never depends on either.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState(readUrlState());
  }, []);

  // Keep the URL in step with the state, but only once the user pauses. Browsers cap history updates
  // (Safari throws a SecurityError after 100 calls in 30 seconds), and dragging the slider fires one per day.
  useEffect(() => {
    if (!state) return;
    const timer = window.setTimeout(() => {
      try {
        const params = new URLSearchParams({ date: state.date, place: state.placeId });
        window.history.replaceState(null, "", `${window.location.pathname}?${params}`);
      } catch {
        // A shareable URL is a nicety; never let it break the tool.
      }
    }, 300);
    return () => window.clearTimeout(timer);
  }, [state]);

  const view = useMemo(() => {
    if (!state) return null;
    const parsed = parseDate(state.date) ?? parseDate(todayString())!;
    const place = PLACES.find((p) => p.id === state.placeId) ?? PLACES[0];
    const today = sunTimes(parsed.year, parsed.month, parsed.day, place);
    const previous = new Date(Date.UTC(parsed.year, parsed.month - 1, parsed.day - 1));
    const yesterday = sunTimes(previous.getUTCFullYear(), previous.getUTCMonth() + 1, previous.getUTCDate(), place);
    return { parsed, place, today, delta: today.dayLengthMinutes - yesterday.dayLengthMinutes };
  }, [state]);

  // The year curve only depends on the year and place, so dragging the slider must not recompute it.
  const year = view?.parsed.year;
  const placeKey = view?.place.id;
  const lengths = useMemo(() => {
    if (year === undefined || placeKey === undefined) return null;
    return yearOfDayLengths(year, PLACES.find((p) => p.id === placeKey) ?? PLACES[0]);
  }, [year, placeKey]);

  if (!state || !view || !lengths) {
    return (
      <div aria-busy="true" className="min-h-[34rem]">
        <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[var(--color-text-muted)]">Loading</p>
      </div>
    );
  }

  const { parsed, place, today, delta } = view;
  const index = dayOfYear(parsed);
  const times = describe(today, place.timeZone);
  const longest = Math.max(...lengths);
  const shortest = Math.min(...lengths);
  const summary = `Shortest day ${formatDuration(shortest)}, longest day ${formatDuration(longest)}. ${state.date}: ${formatDuration(today.dayLengthMinutes)}.`;

  const fieldClass =
    "mt-2 w-full rounded-none border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-3 py-2.5 text-[15px] text-[var(--color-text)] focus-visible:border-accent focus-visible:outline-none";
  const labelClass = "font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--color-text-secondary)]";

  return (
    <div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-4">
          <label htmlFor={ids.place} className={labelClass}>
            Place
          </label>
          <select
            id={ids.place}
            className={fieldClass}
            value={place.id}
            onChange={(e) => setState({ ...state, placeId: e.target.value })}
          >
            {PLACES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <div className="lg:col-span-3">
          <label htmlFor={ids.date} className={labelClass}>
            Date
          </label>
          <input
            id={ids.date}
            type="date"
            className={fieldClass}
            value={state.date}
            min="1900-01-01"
            max="2100-12-31"
            onChange={(e) => {
              if (parseDate(e.target.value)) setState({ ...state, date: e.target.value });
            }}
          />
        </div>
        <div className="sm:col-span-2 lg:col-span-5">
          <label htmlFor={ids.slider} className={labelClass}>
            Day of year <span className="text-[var(--color-text-muted)]">· {index + 1} of {lengths.length}</span>
          </label>
          <input
            id={ids.slider}
            type="range"
            className="mt-4 w-full accent-[var(--color-accent)]"
            min={0}
            max={daysInYear(parsed.year) - 1}
            value={index}
            onChange={(e) => setState({ ...state, date: dateFromDayOfYear(parsed.year, Number(e.target.value)) })}
          />
        </div>
      </div>

      <dl
        aria-live="polite"
        className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-[var(--color-border)] pt-10 lg:grid-cols-4"
      >
        <Stat
          label="Day length"
          value={today.kind === "normal" ? formatDuration(today.dayLengthMinutes) : today.kind === "polar-day" ? "24 h" : "0 h"}
        />
        <Stat label="Sunrise" value={times.sunrise} note={today.kind === "normal" ? `Local time, ${place.name}` : undefined} />
        <Stat label="Sunset" value={times.sunset} note={today.kind === "normal" ? `Local time, ${place.name}` : undefined} />
        <Stat
          label="Versus yesterday"
          value={today.kind === "normal" || Math.abs(delta) > 0 ? formatChange(delta) : "No change"}
          note={delta > 0 ? "Days are getting longer" : delta < 0 ? "Days are getting shorter" : undefined}
        />
      </dl>

      <div className="mt-14 border-t border-[var(--color-border)] pt-8">
        <p className={labelClass}>
          Day length in {parsed.year}, {place.name}
        </p>
        <div className="mt-6">
          <Chart lengths={lengths} index={index} year={parsed.year} placeName={place.name} summary={summary} />
        </div>
      </div>

      <section aria-labelledby="decisions-heading" className="mt-20 border-t border-[var(--color-border)] pt-8">
        <h2 id="decisions-heading" className={labelClass}>
          How it is built
        </h2>
        <ul className="mt-8 grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
          {decisions.map((item) => (
            <li key={item.title}>
              <p className="text-[17px] font-medium tracking-[-0.02em] text-[var(--color-text)]">{item.title}</p>
              <p className="mt-2 max-w-[34rem] text-[15px] leading-[1.6] text-[var(--color-text-secondary)]">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
