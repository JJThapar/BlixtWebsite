"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { brand } from "../content";

/** Text wordmark standing in for a logo. Replace with an <img> of your logo. */
export function Logo({ text = brand.wordmark, badge, className = "" }: { text?: string; badge?: string; className?: string }) {
  return (
    <span className={`logo ${className}`} aria-label={brand.name}>
      <span className="logo__t">{text}</span>
      <span className="logo__dot" />
      {badge ? <span className="logo__badge">{badge}</span> : null}
    </span>
  );
}

/**
 * Image slot. Shows the image if `src` is set, otherwise a clearly-marked
 * placeholder block of the same size and shape.
 */
export function Media({
  src,
  label = "Image",
  className = "",
  style,
  tone = "dark",
  children,
}: {
  src?: string;
  label?: string;
  className?: string;
  style?: CSSProperties;
  tone?: "dark" | "light" | "teal" | "orange" | "lavender" | "lime";
  children?: ReactNode;
}) {
  return (
    <span className={`media media--${tone} ${className}`} style={style}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" loading="lazy" />
      ) : (
        <span className="media__ph" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="3" y="4" width="18" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.3" />
            <circle cx="9" cy="10" r="1.8" stroke="currentColor" strokeWidth="1.3" />
            <path d="m4 18 5-5 3.5 3.5L15 14l5 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
          </svg>
          <span>{label}</span>
        </span>
      )}
      {children}
    </span>
  );
}

/** Live local time (HH:MM) for an IANA time zone. */
export function useClock(tz: string) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);
  if (!now) return { time: "--:--", open: false };
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: tz,
    hour: "2-digit",
    minute: "2-digit",
    weekday: "short",
    hour12: false,
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const h = Number(get("hour"));
  const day = get("weekday");
  const open = !["Sat", "Sun"].includes(day) && h >= 9 && h < 18;
  return { time: `${get("hour")}:${get("minute")}`, open };
}

export function Time({ tz, className = "" }: { tz: string; className?: string }) {
  const { time } = useClock(tz);
  return <span className={className}>{time}</span>;
}
