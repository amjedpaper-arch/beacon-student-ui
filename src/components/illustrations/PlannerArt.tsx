import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Planner illustration: a clean weekly calendar view with time blocks,
 * showing the planner/schedule concept. Rendered as inline SVG using
 * design tokens so it adapts to the theme.
 */
export function PlannerIllustration({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `${uid}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;
  const stop = (offset: number, token: string, opacity = 1) => (
    <stop offset={offset} style={{ stopColor: `var(--${token})`, stopOpacity: opacity }} />
  );
  const fill = (token: string) => ({ fill: `var(--${token})` });

  return (
    <svg viewBox="0 0 400 320" role="presentation" aria-hidden="true" focusable="false" className={cn("block", className)}>
      <defs>
        <linearGradient id={id("card-bg")} x1="0" y1="0" x2="0" y2="1">
          {stop(0, "illus-metal-light")}
          {stop(1, "illus-metal")}
        </linearGradient>
        <linearGradient id={id("primary-block")} x1="0" y1="0" x2="0" y2="1">
          {stop(0, "primary")}
          {stop(1, "primary", 0.7)}
        </linearGradient>
        <linearGradient id={id("blue-block")} x1="0" y1="0" x2="0" y2="1">
          {stop(0, "tone-blue")}
          {stop(1, "tone-blue", 0.7)}
        </linearGradient>
        <linearGradient id={id("green-block")} x1="0" y1="0" x2="0" y2="1">
          {stop(0, "tone-green")}
          {stop(1, "tone-green", 0.7)}
        </linearGradient>
        <linearGradient id={id("amber-block")} x1="0" y1="0" x2="0" y2="1">
          {stop(0, "tone-amber")}
          {stop(1, "tone-amber", 0.7)}
        </linearGradient>
        <linearGradient id={id("violet-block")} x1="0" y1="0" x2="0" y2="1">
          {stop(0, "tone-violet")}
          {stop(1, "tone-violet", 0.7)}
        </linearGradient>
        <radialGradient id={id("glow")} cx="0.5" cy="0" r="0.6">
          {stop(0, "primary", 0.15)}
          {stop(1, "primary", 0)}
        </radialGradient>
      </defs>

      {/* Subtle glow background */}
      <rect x="0" y="0" width="400" height="320" fill={url("glow")} />

      {/* Calendar grid background */}
      <g stroke="var(--border)" strokeWidth="1.5" opacity="0.4">
        {/* Vertical day lines */}
        {[60, 108, 156, 204, 252, 298, 346].map((x) => (
          <line key={x} x1={x} y1="48" x2={x} y2="280" />
        ))}
        {/* Horizontal time lines */}
        {[88, 128, 168, 208, 248].map((y) => (
          <line key={y} x1="12" y1={y} x2="388" y2={y} />
        ))}
      </g>

      {/* Day headers */}
      <g fontFamily="var(--font-sans)" fontSize="10" fontWeight="600" fill="var(--muted-foreground)">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <text key={`${d}-${i}`} x={60 + i * 48} y="36" textAnchor="middle">{d}</text>
        ))}
      </g>

      {/* Today indicator - highlight column */}
      <rect x="204" y="48" width="48" height="232" fill="var(--primary-soft)" opacity="0.5" rx="4" />

      {/* Time blocks - study sessions */}
      <g>
        {/* Monday - 2 blocks */}
        <rect x="112" y="96" width="40" height="64" rx="6" fill={url("primary-block")} opacity="0.9" />
        <rect x="112" y="176" width="40" height="48" rx="6" fill={url("blue-block")} opacity="0.85" />

        {/* Tuesday - 1 block */}
        <rect x="160" y="136" width="40" height="80" rx="6" fill={url("green-block")} opacity="0.85" />

        {/* Wednesday - 2 blocks */}
        <rect x="208" y="80" width="40" height="56" rx="6" fill={url("amber-block")} opacity="0.85" />
        <rect x="208" y="200" width="40" height="64" rx="6" fill={url("violet-block")} opacity="0.85" />

        {/* Thursday - 1 block */}
        <rect x="256" y="160" width="40" height="72" rx="6" fill={url("primary-block")} opacity="0.9" />

        {/* Friday - 1 block */}
        <rect x="304" y="104" width="40" height="88" rx="6" fill={url("blue-block")} opacity="0.85" />
      </g>

      {/* Subtle check marks on some blocks */}
      <g stroke="var(--primary-foreground)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.7">
        <path d="M124 130 L134 140 L150 116" />
        <path d="M218 236 L228 246 L244 220" />
      </g>

      {/* Decorative elements - pencil/icon on side */}
      <g transform="translate(360, 60)">
        <rect x="0" y="0" width="24" height="24" rx="6" fill="var(--primary-soft)" />
        <path d="M6 18 L12 12 L18 18" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="12" cy="12" r="2" fill="var(--primary)" />
      </g>
    </svg>
  );
}

/** Soft wave background for planner hero - matches the TasksHeroWaves style but with planner-appropriate colors */
export function PlannerHeroWaves({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true" focusable="false" className={cn("block", className)}>
      <path
        d="M560 200 C760 200 830 36 1010 36 C1150 36 1190 112 1310 102 C1385 96 1420 64 1440 54 L1440 200 Z"
        style={{ fill: "var(--hero-wave-back)" }}
      />
      <path
        d="M360 200 C600 200 700 72 860 82 C1000 92 1040 162 1200 152 C1320 144 1400 122 1440 112 L1440 200 Z"
        style={{ fill: "var(--hero-wave-front)" }}
      />
    </svg>
  );
}