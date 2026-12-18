"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";
type Source = "server" | "system";

const UK_TIME_ZONE = "Europe/London";
const RESYNC_MS = 5 * 60 * 1000;

// Asks the time server for its clock and works out how far the computer's
// clock is from it, allowing for the time the request took.
async function fetchServerOffset(): Promise<number> {
  const sent = Date.now();
  const res = await fetch("/api/time", { cache: "no-store" });
  if (!res.ok) throw new Error(`Time server returned ${res.status}`);
  const { now } = (await res.json()) as { now: number };
  const received = Date.now();
  return now - (sent + received) / 2;
}

export default function Clock() {
  const [tick, setTick] = useState<number | null>(null);
  const [offset, setOffset] = useState<number | null>(null);
  const [syncFailed, setSyncFailed] = useState(false);
  const [source, setSource] = useState<Source>("server");
  const [hour12, setHour12] = useState(false);
  const [showSeconds, setShowSeconds] = useState(true);
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    setTick(Date.now());
    const id = setInterval(() => setTick(Date.now()), 250);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const sync = () =>
      fetchServerOffset()
        .then((o) => {
          if (cancelled) return;
          setOffset(o);
          setSyncFailed(false);
        })
        .catch(() => {
          if (!cancelled) setSyncFailed(true);
        });
    sync();
    const id = setInterval(sync, RESYNC_MS);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  const usingServer = source === "server";
  // Until the server has answered, UK time is shown from the computer's clock.
  const now =
    tick === null ? null : new Date(tick + (usingServer ? offset ?? 0 : 0));
  const timeZone = usingServer ? UK_TIME_ZONE : undefined;

  const time = now?.toLocaleTimeString("en-GB", {
    timeZone,
    hour: hour12 ? "numeric" : "2-digit",
    minute: "2-digit",
    second: showSeconds ? "2-digit" : undefined,
    hour12,
  });

  const date = now?.toLocaleDateString("en-GB", {
    timeZone,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  let label = "System time";
  if (usingServer) {
    if (syncFailed) label = "UK time · time server unavailable, using system clock";
    else if (offset === null) label = "UK time · syncing…";
    else label = "UK time";
  }

  return (
    <main className={`clock ${theme}`}>
      <div className="controls">
        <button onClick={() => setSource((s) => (s === "server" ? "system" : "server"))}>
          {usingServer ? "System time" : "UK time"}
        </button>
        <button onClick={() => setHour12((v) => !v)}>
          {hour12 ? "24-hour" : "12-hour"}
        </button>
        <button onClick={() => setShowSeconds((v) => !v)}>
          {showSeconds ? "Hide seconds" : "Show seconds"}
        </button>
        <button onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}>
          {theme === "dark" ? "Light mode" : "Dark mode"}
        </button>
      </div>

      <p className="label">{tick === null ? "\u00a0" : label}</p>
      <time className="time">{time ?? "\u00a0"}</time>
      <p className="date">{date ?? "\u00a0"}</p>
    </main>
  );
}
