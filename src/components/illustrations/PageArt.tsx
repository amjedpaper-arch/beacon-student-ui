import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Page-specific hero illustrations for the student pages that previously used the
 * generic PageHero. Each illustration is an inline SVG painted with the Beacon
 * design tokens (--primary, --tone-*, --border, --muted-foreground, etc.) so it
 * adapts to the theme and stays crisp at any size.
 *
 * Every illustration shares the same viewBox (400x320) and visual weight as the
 * PlannerArt / TasksLaptopArt artwork so the heroes feel like one system.
 */

type ArtProps = { className?: string | undefined };

function useArt() {
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `${uid}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;
  const stop = (offset: number, token: string, opacity = 1) => (
    <stop offset={offset} style={{ stopColor: `var(--${token})`, stopOpacity: opacity }} />
  );
  const fill = (token: string) => ({ fill: `var(--${token})` });
  return { id, url, stop, fill };
}

function ArtFrame({ id, url, stop, children }: { id: (n: string) => string; url: (n: string) => string; stop: (o: number, t: string, op?: number) => React.ReactNode; children: React.ReactNode }) {
  return (
    <>
      <defs>
        <linearGradient id={id("card")} x1="0" y1="0" x2="0" y2="1">
          {stop(0, "illus-metal-light")}
          {stop(1, "illus-metal")}
        </linearGradient>
        <linearGradient id={id("primary")} x1="0" y1="0" x2="0" y2="1">
          {stop(0, "primary")}
          {stop(1, "primary", 0.7)}
        </linearGradient>
        <linearGradient id={id("violet")} x1="0" y1="0" x2="0" y2="1">
          {stop(0, "tone-violet")}
          {stop(1, "tone-violet", 0.7)}
        </linearGradient>
        <linearGradient id={id("blue")} x1="0" y1="0" x2="0" y2="1">
          {stop(0, "tone-blue")}
          {stop(1, "tone-blue", 0.7)}
        </linearGradient>
        <linearGradient id={id("green")} x1="0" y1="0" x2="0" y2="1">
          {stop(0, "tone-green")}
          {stop(1, "tone-green", 0.7)}
        </linearGradient>
        <linearGradient id={id("amber")} x1="0" y1="0" x2="0" y2="1">
          {stop(0, "tone-amber")}
          {stop(1, "tone-amber", 0.7)}
        </linearGradient>
        <linearGradient id={id("pink")} x1="0" y1="0" x2="0" y2="1">
          {stop(0, "tone-pink")}
          {stop(1, "tone-pink", 0.7)}
        </linearGradient>
        <radialGradient id={id("glow")} cx="0.5" cy="0" r="0.6">
          {stop(0, "primary", 0.14)}
          {stop(1, "primary", 0)}
        </radialGradient>
        <radialGradient id={id("shadow")} cx="0.5" cy="0.5" r="0.5">
          {stop(0, "illus-shadow", 0.26)}
          {stop(1, "illus-shadow", 0)}
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="400" height="320" fill={url("glow")} />
      {children}
      <ellipse cx="200" cy="300" rx="150" ry="14" fill={url("shadow")} />
    </>
  );
}

function Svg({ className, children }: { className?: string | undefined; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 400 320" role="presentation" aria-hidden="true" focusable="false" className={cn("block", className)}>
      {children}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Skills — a rising skill tree / growth bars with a target marker     */
/* ------------------------------------------------------------------ */
export function SkillsArt({ className }: ArtProps) {
  const a = useArt();
  const bars = [
    { x: 96, h: 70, tone: "blue" },
    { x: 148, h: 120, tone: "green" },
    { x: 200, h: 170, tone: "primary" },
    { x: 252, h: 110, tone: "amber" },
    { x: 304, h: 60, tone: "violet" },
  ];
  return (
    <Svg className={className}>
      <ArtFrame {...a}>
        {/* baseline */}
        <line x1="70" y1="250" x2="330" y2="250" stroke="var(--border)" strokeWidth="2" />
        {/* target dashed line */}
        <line x1="70" y1="80" x2="330" y2="80" stroke="var(--primary)" strokeWidth="2" strokeDasharray="6 6" opacity="0.5" />
        {bars.map((b) => (
          <g key={b.x}>
            <rect x={b.x} y={250 - b.h} width="40" height={b.h} rx="8" fill={a.url(b.tone)} opacity="0.9" />
            <rect x={b.x} y={250 - b.h} width="40" height="8" rx="4" fill="var(--primary-foreground)" opacity="0.25" />
          </g>
        ))}
        {/* up arrow */}
        <path d="M150 150 L200 100 L250 150" stroke="var(--primary)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.85" />
        <circle cx="200" cy="100" r="7" fill="var(--primary)" />
      </ArtFrame>
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Career — a stepped ladder / path with a flag at the top            */
/* ------------------------------------------------------------------ */
export function CareerArt({ className }: ArtProps) {
  const a = useArt();
  return (
    <Svg className={className}>
      <ArtFrame {...a}>
        {/* ascending steps */}
        <rect x="80" y="210" width="70" height="40" rx="8" fill={a.url("blue")} opacity="0.85" />
        <rect x="150" y="170" width="70" height="80" rx="8" fill={a.url("green")} opacity="0.85" />
        <rect x="220" y="130" width="70" height="120" rx="8" fill={a.url("amber")} opacity="0.85" />
        <rect x="290" y="90" width="50" height="160" rx="8" fill={a.url("primary")} opacity="0.9" />
        {/* flag pole + flag */}
        <line x1="315" y1="90" x2="315" y2="40" stroke="var(--primary)" strokeWidth="4" strokeLinecap="round" />
        <path d="M315 42 L352 52 L315 64 Z" fill="var(--tone-pink)" />
        {/* dotted route */}
        <path d="M100 200 C150 200 150 160 185 160 S250 120 255 120 S300 80 315 80" stroke="var(--primary)" strokeWidth="3" strokeDasharray="5 6" fill="none" opacity="0.55" />
      </ArtFrame>
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Profile — an avatar / ID card with fields                          */
/* ------------------------------------------------------------------ */
export function ProfileArt({ className }: ArtProps) {
  const a = useArt();
  return (
    <Svg className={className}>
      <ArtFrame {...a}>
        {/* card */}
        <rect x="84" y="70" width="232" height="180" rx="20" fill={a.url("card")} />
        <rect x="84" y="70" width="232" height="180" rx="20" fill="none" stroke="var(--border)" strokeWidth="2" />
        {/* avatar circle */}
        <circle cx="150" cy="140" r="34" fill={a.url("primary")} />
        <circle cx="150" cy="130" r="12" fill="var(--primary-foreground)" opacity="0.9" />
        <path d="M126 162 C126 146 174 146 174 162 Z" fill="var(--primary-foreground)" opacity="0.9" />
        {/* text lines */}
        <rect x="200" y="112" width="92" height="12" rx="6" fill="var(--primary)" opacity="0.85" />
        <rect x="200" y="134" width="70" height="10" rx="5" fill="var(--muted-foreground)" opacity="0.5" />
        <rect x="200" y="154" width="84" height="10" rx="5" fill="var(--muted-foreground)" opacity="0.35" />
        {/* bottom chips */}
        <rect x="104" y="200" width="60" height="22" rx="11" fill="var(--tone-blue)" opacity="0.85" />
        <rect x="172" y="200" width="60" height="22" rx="11" fill="var(--tone-green)" opacity="0.85" />
        <rect x="240" y="200" width="60" height="22" rx="11" fill="var(--tone-amber)" opacity="0.85" />
      </ArtFrame>
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Recommendations — sparkles / discovery burst                       */
/* ------------------------------------------------------------------ */
export function RecommendationsArt({ className }: ArtProps) {
  const a = useArt();
  const sparks = [
    { x: 130, y: 110, s: 1 },
    { x: 250, y: 90, s: 0.8 },
    { x: 290, y: 170, s: 1.1 },
    { x: 110, y: 200, s: 0.7 },
    { x: 200, y: 150, s: 1.3 },
  ];
  return (
    <Svg className={className}>
      <ArtFrame {...a}>
        {/* central orb */}
        <circle cx="200" cy="160" r="52" fill={a.url("primary")} opacity="0.9" />
        <circle cx="200" cy="160" r="52" fill="none" stroke="var(--primary-foreground)" strokeWidth="3" opacity="0.35" />
        <path d="M200 128 L210 150 L232 160 L210 170 L200 192 L190 170 L168 160 L190 150 Z" fill="var(--primary-foreground)" opacity="0.9" />
        {sparks.map((sp, i) => (
          <g key={i} transform={`translate(${sp.x} ${sp.y}) scale(${sp.s})`}>
            <path d="M0 -14 L3 -3 L14 0 L3 3 L0 14 L-3 3 L-14 0 L-3 -3 Z" fill={i % 2 === 0 ? "var(--tone-amber)" : "var(--tone-pink)"} opacity="0.9" />
          </g>
        ))}
      </ArtFrame>
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Resources — a library shelf with books + a play circle            */
/* ------------------------------------------------------------------ */
export function ResourcesArt({ className }: ArtProps) {
  const a = useArt();
  const books = [
    { x: 96, w: 26, h: 110, tone: "primary" },
    { x: 126, w: 22, h: 130, tone: "blue" },
    { x: 152, w: 28, h: 96, tone: "green" },
    { x: 184, w: 20, h: 140, tone: "amber" },
    { x: 208, w: 26, h: 118, tone: "violet" },
    { x: 238, w: 24, h: 104, tone: "pink" },
  ];
  return (
    <Svg className={className}>
      <ArtFrame {...a}>
        {/* shelf */}
        <rect x="80" y="238" width="240" height="14" rx="7" fill={a.url("card")} />
        <rect x="80" y="238" width="240" height="14" rx="7" fill="none" stroke="var(--border)" strokeWidth="2" />
        {books.map((b) => (
          <g key={b.x}>
            <rect x={b.x} y={238 - b.h} width={b.w} height={b.h} rx="5" fill={a.url(b.tone)} opacity="0.9" />
            <rect x={b.x + 4} y={238 - b.h + 10} width={b.w - 8} height="6" rx="3" fill="var(--primary-foreground)" opacity="0.35" />
          </g>
        ))}
        {/* play circle */}
        <circle cx="300" cy="120" r="30" fill={a.url("primary")} />
        <path d="M292 108 L312 120 L292 132 Z" fill="var(--primary-foreground)" />
      </ArtFrame>
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Achievements — a trophy with a star burst                          */
/* ------------------------------------------------------------------ */
export function AchievementsArt({ className }: ArtProps) {
  const a = useArt();
  return (
    <Svg className={className}>
      <ArtFrame {...a}>
        {/* trophy cup */}
        <path d="M150 90 L250 90 L238 170 C238 196 162 196 162 170 Z" fill={a.url("amber")} />
        <rect x="150" y="84" width="100" height="14" rx="7" fill="var(--tone-amber)" />
        {/* handles */}
        <path d="M150 100 C120 100 120 140 150 140" stroke="var(--tone-amber)" strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d="M250 100 C280 100 280 140 250 140" stroke="var(--tone-amber)" strokeWidth="8" fill="none" strokeLinecap="round" />
        {/* stem + base */}
        <rect x="192" y="188" width="16" height="30" fill="var(--tone-amber)" opacity="0.9" />
        <rect x="162" y="214" width="76" height="16" rx="8" fill={a.url("amber")} />
        {/* star on cup */}
        <path d="M200 108 L207 124 L224 126 L211 138 L215 155 L200 146 L185 155 L189 138 L176 126 L193 124 Z" fill="var(--primary-foreground)" opacity="0.9" />
        {/* sparkles */}
        <path d="M120 90 L123 99 L132 102 L123 105 L120 114 L117 105 L108 102 L117 99 Z" fill="var(--tone-pink)" />
        <path d="M290 70 L293 79 L302 82 L293 85 L290 94 L287 85 L278 82 L287 79 Z" fill="var(--tone-violet)" />
      </ArtFrame>
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Support — a life buoy / helping hands                              */
/* ------------------------------------------------------------------ */
export function SupportArt({ className }: ArtProps) {
  const a = useArt();
  return (
    <Svg className={className}>
      <ArtFrame {...a}>
        {/* life ring */}
        <circle cx="200" cy="160" r="70" fill={a.url("primary")} opacity="0.9" />
        <circle cx="200" cy="160" r="40" fill="var(--background)" />
        <circle cx="200" cy="160" r="70" fill="none" stroke="var(--primary-foreground)" strokeWidth="4" opacity="0.3" />
        {/* ring segments */}
        {[0, 90, 180, 270].map((deg) => (
          <rect key={deg} x="192" y="86" width="16" height="30" rx="6" fill="var(--tone-amber)" transform={`rotate(${deg} 200 160)`} opacity="0.95" />
        ))}
        {/* center heart */}
        <path d="M200 176 C186 162 176 154 176 144 C176 134 190 132 200 144 C210 132 224 134 224 144 C224 154 214 162 200 176 Z" fill="var(--tone-pink)" />
      </ArtFrame>
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Wellbeing — a heart with a gentle pulse line                       */
/* ------------------------------------------------------------------ */
export function WellbeingArt({ className }: ArtProps) {
  const a = useArt();
  return (
    <Svg className={className}>
      <ArtFrame {...a}>
        {/* heart */}
        <path d="M200 220 C140 170 110 130 110 100 C110 70 150 62 200 104 C250 62 290 70 290 100 C290 130 260 170 200 220 Z" fill={a.url("pink")} />
        {/* pulse line */}
        <path d="M120 150 L160 150 L175 120 L195 180 L212 140 L228 150 L280 150" stroke="var(--primary-foreground)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.9" />
        {/* leaves / calm accents */}
        <path d="M96 220 C110 200 130 200 140 214" stroke="var(--tone-green)" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.8" />
        <path d="M304 220 C290 200 270 200 260 214" stroke="var(--tone-green)" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.8" />
      </ArtFrame>
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Wellbeing Assistant — a friendly chat bot with a message bubble    */
/* ------------------------------------------------------------------ */
export function AssistantArt({ className }: ArtProps) {
  const a = useArt();
  return (
    <Svg className={className}>
      <ArtFrame {...a}>
        {/* bot head */}
        <rect x="130" y="96" width="140" height="116" rx="28" fill={a.url("card")} />
        <rect x="130" y="96" width="140" height="116" rx="28" fill="none" stroke="var(--border)" strokeWidth="2" />
        {/* antenna */}
        <line x1="200" y1="96" x2="200" y2="76" stroke="var(--primary)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="200" cy="72" r="7" fill="var(--tone-pink)" />
        {/* eyes */}
        <circle cx="172" cy="150" r="10" fill="var(--primary)" />
        <circle cx="228" cy="150" r="10" fill="var(--primary)" />
        {/* smile */}
        <path d="M176 176 Q200 196 224 176" stroke="var(--primary)" strokeWidth="5" strokeLinecap="round" fill="none" />
        {/* chat bubble */}
        <path d="M250 60 L330 60 A14 14 0 0 1 344 74 L344 104 A14 14 0 0 1 330 118 L286 118 L268 134 L272 118 L250 118 A14 14 0 0 1 236 104 L236 74 A14 14 0 0 1 250 60 Z" fill={a.url("primary")} />
        <circle cx="272" cy="89" r="5" fill="var(--primary-foreground)" />
        <circle cx="290" cy="89" r="5" fill="var(--primary-foreground)" />
        <circle cx="308" cy="89" r="5" fill="var(--primary-foreground)" />
      </ArtFrame>
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Onboarding — a rocket launching with a dotted trail               */
/* ------------------------------------------------------------------ */
export function OnboardingArt({ className }: ArtProps) {
  const a = useArt();
  return (
    <Svg className={className}>
      <ArtFrame {...a}>
        {/* dotted launch trail */}
        <path d="M120 250 C160 230 150 190 190 180" stroke="var(--primary)" strokeWidth="3" strokeDasharray="4 8" fill="none" opacity="0.5" />
        {/* rocket body */}
        <g transform="rotate(45 210 150)">
          <rect x="186" y="96" width="48" height="96" rx="24" fill={a.url("card")} />
          <rect x="186" y="96" width="48" height="96" rx="24" fill="none" stroke="var(--border)" strokeWidth="2" />
          <circle cx="210" cy="128" r="12" fill={a.url("primary")} />
          {/* fins */}
          <path d="M186 168 L166 196 L186 188 Z" fill="var(--tone-pink)" />
          <path d="M234 168 L254 196 L234 188 Z" fill="var(--tone-pink)" />
          {/* flame */}
          <path d="M198 192 L210 224 L222 192 Z" fill={a.url("amber")} />
        </g>
        {/* stars */}
        <path d="M110 90 L113 99 L122 102 L113 105 L110 114 L107 105 L98 102 L107 99 Z" fill="var(--tone-amber)" />
        <path d="M300 200 L303 209 L312 212 L303 215 L300 224 L297 215 L288 212 L297 209 Z" fill="var(--tone-violet)" />
      </ArtFrame>
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Course Detail — an open book / course module with a check         */
/* ------------------------------------------------------------------ */
export function CourseArt({ className }: ArtProps) {
  const a = useArt();
  return (
    <Svg className={className}>
      <ArtFrame {...a}>
        {/* open book */}
        <path d="M90 110 C130 96 170 100 200 116 C230 100 270 96 310 110 L310 230 C270 216 230 220 200 236 C170 220 130 216 90 230 Z" fill={a.url("card")} />
        <path d="M90 110 C130 96 170 100 200 116 C230 100 270 96 310 110 L310 230 C270 216 230 220 200 236 C170 220 130 216 90 230 Z" fill="none" stroke="var(--border)" strokeWidth="2" />
        <line x1="200" y1="116" x2="200" y2="236" stroke="var(--border)" strokeWidth="2" />
        {/* text lines left */}
        <rect x="112" y="140" width="64" height="8" rx="4" fill="var(--muted-foreground)" opacity="0.4" />
        <rect x="112" y="158" width="64" height="8" rx="4" fill="var(--muted-foreground)" opacity="0.3" />
        <rect x="112" y="176" width="48" height="8" rx="4" fill="var(--muted-foreground)" opacity="0.3" />
        {/* text lines right */}
        <rect x="224" y="140" width="64" height="8" rx="4" fill="var(--muted-foreground)" opacity="0.4" />
        <rect x="224" y="158" width="64" height="8" rx="4" fill="var(--muted-foreground)" opacity="0.3" />
        {/* check badge */}
        <circle cx="286" cy="206" r="26" fill={a.url("green")} />
        <path d="M274 206 L283 215 L300 196" stroke="var(--primary-foreground)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </ArtFrame>
    </Svg>
  );
}

/** Soft wave background shared by every page hero (identical to TasksHeroWaves). */
export function PageHeroWaves({ className }: ArtProps) {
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