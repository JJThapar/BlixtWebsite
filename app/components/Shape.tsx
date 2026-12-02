import type { CSSProperties } from "react";
import type { ShapeKind, Tone } from "../content";

// Decorative shapes drawn from simple math (no external assets).
function polar(r: (a: number) => number, steps = 180, rot = 0): string {
  const pts: string[] = [];
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const rad = r(a) * 50;
    pts.push(`${(50 + rad * Math.cos(a + rot)).toFixed(2)},${(50 + rad * Math.sin(a + rot)).toFixed(2)}`);
  }
  return `M${pts.join("L")}Z`;
}

function star(points: number, inner: number, rot = -Math.PI / 2): string {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const a = (i / (points * 2)) * Math.PI * 2 + rot;
    const rad = (i % 2 === 0 ? 1 : inner) * 50;
    pts.push(`${(50 + rad * Math.cos(a)).toFixed(2)},${(50 + rad * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join("L")}Z`;
}

export const PATHS: Record<ShapeKind | "burst", string> = {
  seal: polar((a) => 0.9 + 0.1 * Math.cos(12 * a)),
  flower: polar((a) => 0.5 + 0.5 * Math.pow(Math.abs(Math.cos(2.5 * a)), 0.7), 240, -Math.PI / 2),
  clover: polar((a) => 0.28 + 0.72 * Math.pow(Math.abs(Math.cos(2 * a)), 0.45), 240, Math.PI / 4),
  star8: star(8, 0.42),
  burst: star(12, 0.7),
};

export const TONES: Record<Tone, string> = {
  lavender: "var(--lavande)",
  orange: "var(--papaye)",
  lime: "var(--citron)",
  green: "var(--vert)",
  salmon: "var(--saumon)",
  teal: "var(--teal)",
};

export function Shape({
  kind,
  tone,
  className = "",
  style,
}: {
  kind: ShapeKind | "burst";
  tone?: Tone;
  className?: string;
  style?: CSSProperties;
}) {
  const sw = kind === "star8" || kind === "burst" ? 6 : 0;
  return (
    <svg
      className={`forme ${className}`}
      viewBox="-4 -4 108 108"
      aria-hidden="true"
      style={{ color: tone ? TONES[tone] : undefined, ...style }}
    >
      <path d={PATHS[kind]} fill="currentColor" stroke="currentColor" strokeWidth={sw} strokeLinejoin="round" />
    </svg>
  );
}

// Orange burst that ends headings
export function Star() {
  return <Shape kind="burst" className="etoile" />;
}

export function Arrow({ dir = "right" }: { dir?: "right" | "left" | "up-right" | "down" }) {
  const rot = { right: 0, left: 180, "up-right": -45, down: 90 }[dir];
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ rotate: `${rot}deg` }}>
      <path d="M2 8h11.5M8.5 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Chevron() {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M3 4.5 6 7.5l3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
