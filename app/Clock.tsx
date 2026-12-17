"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

export default function Clock() {
  const [now, setNow] = useState<Date | null>(null);
  const [hour12, setHour12] = useState(false);
  const [showSeconds, setShowSeconds] = useState(true);
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const time = now?.toLocaleTimeString(undefined, {
    hour: hour12 ? "numeric" : "2-digit",
    minute: "2-digit",
    second: showSeconds ? "2-digit" : undefined,
    hour12,
  });

  const date = now?.toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <main className={`clock ${theme}`}>
      <div className="controls">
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

      <time className="time" suppressHydrationWarning>
        {time ?? "\u00a0"}
      </time>
      <p className="date">{date ?? "\u00a0"}</p>
    </main>
  );
}
