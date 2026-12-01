import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Inline vector version of the reference "books, laptop with checklist and plant" artwork.
 * Rendered as SVG so it paints with the page (no image download) and stays crisp at any size.
 * Colors come from the --illus-* tokens in styles.css.
 */
export function TasksLaptopArt({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `${uid}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;
  const stop = (offset: number, token: string, opacity = 1) => (
    <stop offset={offset} style={{ stopColor: `var(--${token})`, stopOpacity: opacity }} />
  );
  const fill = (token: string) => ({ fill: `var(--${token})` });

  const books = [
    { x: 462, y: 228, w: 294, h: 72 },
    { x: 498, y: 176, w: 246, h: 56 },
  ];
  const rows = [70, 118, 166];
  const leaves = [
    { bx: 1236, by: 150, a: -14, l: 92, w: 25 },
    { bx: 1238, by: 170, a: -62, l: 70, w: 21 },
    { bx: 1276, by: 166, a: 70, l: 74, w: 20 },
    { bx: 1266, by: 148, a: 36, l: 82, w: 23 },
    { bx: 1254, by: 142, a: 8, l: 54, w: 15 },
  ];

  return (
    <svg viewBox="448 20 914 318" role="presentation" aria-hidden="true" focusable="false" className={cn("block", className)}>
      <defs>
        <linearGradient id={id("book")} x1="0" y1="0" x2="0" y2="1">
          {stop(0, "illus-book")}
          {stop(1, "illus-book-dark")}
        </linearGradient>
        <linearGradient id={id("spine")} x1="0" y1="0" x2="1" y2="0">
          {stop(0, "illus-book-dark", 0)}
          {stop(0.55, "illus-metal-light", 0.28)}
          {stop(1, "illus-book-dark", 0.4)}
        </linearGradient>
        <linearGradient id={id("pages")} x1="0" y1="0" x2="0" y2="1">
          {stop(0, "illus-page")}
          {stop(1, "illus-page-shade")}
        </linearGradient>
        <linearGradient id={id("rim")} x1="0" y1="0" x2="1" y2="1">
          {stop(0, "illus-rim")}
          {stop(1, "illus-rim-dark")}
        </linearGradient>
        <linearGradient id={id("screen")} x1="0" y1="0" x2="0.6" y2="1">
          {stop(0, "illus-screen")}
          {stop(1, "illus-screen-deep")}
        </linearGradient>
        <linearGradient id={id("deck")} x1="0" y1="0" x2="0" y2="1">
          {stop(0, "illus-metal-light")}
          {stop(1, "illus-metal")}
        </linearGradient>
        <linearGradient id={id("edge")} x1="0" y1="0" x2="1" y2="0">
          {stop(0, "illus-metal")}
          {stop(1, "illus-metal-dark")}
        </linearGradient>
        <linearGradient id={id("pot")} x1="0" y1="0" x2="1" y2="0">
          {stop(0, "illus-pot-mid")}
          {stop(0.3, "illus-pot")}
          {stop(0.62, "illus-pot-mid")}
          {stop(1, "illus-pot-shade")}
        </linearGradient>
        <linearGradient id={id("leaf")} x1="0" y1="0" x2="1" y2="0">
          {stop(0, "illus-leaf")}
          {stop(0.5, "illus-leaf")}
          {stop(0.5, "illus-leaf-dark")}
          {stop(1, "illus-leaf-dark")}
        </linearGradient>
        <radialGradient id={id("shadow")} cx="0.5" cy="0.5" r="0.5">
          {stop(0, "illus-shadow", 0.32)}
          {stop(1, "illus-shadow", 0)}
        </radialGradient>
      </defs>

      {/* Ground shadows */}
      <ellipse cx="900" cy="318" rx="470" ry="22" fill={url("shadow")} />
      <ellipse cx="1252" cy="305" rx="70" ry="9" fill={url("shadow")} />

      {/* Books: pages face the viewer on the left, rounded spine on the right */}
      {books.map(({ x, y, w, h }) => (
        <g key={y}>
          <rect x={x} y={y} width={w} height={h} rx="10" fill={url("book")} />
          <rect x={x + w - 46} y={y + 2} width="40" height={h - 4} rx="12" fill={url("spine")} />
          <rect x={x + 5} y={y + 7} width={w - 52} height={h - 14} rx="4" fill={url("pages")} />
          {[0.45, 0.62, 0.79].map((k) => (
            <path
              key={k}
              d={`M${x + 8} ${y + h * k} H${x + w - 50}`}
              style={{ stroke: "var(--illus-page-shade)", strokeWidth: 1 }}
              opacity="0.7"
            />
          ))}
          <rect x={x + 4} y={y + 2} width={w - 60} height="3" rx="1.5" style={fill("illus-metal-light")} opacity="0.35" />
        </g>
      ))}

      {/* Laptop deck */}
      <path d="M668 292 L1070 314 L1120 280 L1120 288 L1070 324 L668 300 Z" fill={url("edge")} />
      <path d="M770 268 L1120 280 L1070 314 L668 292 Z" fill={url("deck")} />
      <path d="M790 272 L1094 282 L1074 296 L766 285 Z" style={fill("illus-key")} />
      <path d="M792 274 L1090 284" style={{ stroke: "var(--illus-screen)", strokeWidth: 1.5 }} opacity="0.7" />
      <path d="M846 293 L966 299 L952 309 L830 302 Z" style={fill("illus-metal-dark")} opacity="0.28" />
      <rect x="1084" y="300" width="9" height="3" rx="1.5" transform="rotate(-34 1088 301)" style={fill("illus-key")} opacity="0.6" />
      <rect x="1096" y="292" width="9" height="3" rx="1.5" transform="rotate(-34 1100 293)" style={fill("illus-key")} opacity="0.6" />

      {/* Laptop screen, drawn flat then skewed into perspective */}
      <g transform="matrix(1 0.0072 -0.158 1 826 30)">
        <rect x="0" y="0" width="332" height="240" rx="16" fill={url("rim")} />
        <rect x="4" y="4" width="324" height="232" rx="13" style={fill("illus-bezel")} />
        <rect x="14" y="16" width="304" height="206" rx="5" fill={url("screen")} />
        <path d="M14 16 H196 L92 222 H14 Z" style={fill("illus-metal-light")} opacity="0.06" />
        <circle cx="166" cy="10" r="2.2" style={fill("illus-rim")} opacity="0.7" />
        <rect x="30" y="32" width="44" height="5" rx="2.5" style={fill("illus-line")} opacity="0.55" />
        <rect x="270" y="32" width="30" height="4" rx="2" style={fill("illus-line")} opacity="0.35" />
        {rows.map((y) => (
          <g key={y}>
            <path
              d={`M38 ${y + 8} L50 ${y + 20} L72 ${y - 6}`}
              fill="none"
              style={{ stroke: "var(--illus-check)", strokeWidth: 8, strokeLinecap: "round", strokeLinejoin: "round" }}
            />
            <rect x="92" y={y - 3} width="172" height="8" rx="4" style={fill("illus-line")} />
            <rect x="92" y={y + 13} width="92" height="8" rx="4" style={fill("illus-line")} opacity="0.8" />
          </g>
        ))}
      </g>

      {/* Plant */}
      {leaves.map(({ bx, by, a, l, w }) => (
        <g key={`${bx}-${by}`}>
          <path d={`M1252 204 Q${(1252 + bx) / 2} ${by + 30} ${bx} ${by}`} fill="none" style={{ stroke: "var(--illus-stem)", strokeWidth: 3.5, strokeLinecap: "round" }} />
          <g transform={`translate(${bx} ${by}) rotate(${a})`}>
            <path
              d={`M0 0 C${w} ${-l * 0.22} ${w * 0.85} ${-l * 0.72} 0 ${-l} C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.22} 0 0 Z`}
              fill={url("leaf")}
            />
            <path d={`M0 -2 L0 ${-l * 0.92}`} style={{ stroke: "var(--illus-stem)", strokeWidth: 1.6 }} opacity="0.55" />
          </g>
        </g>
      ))}
      <path d="M1192 202 C1192 252 1212 302 1252 304 C1292 302 1312 252 1312 202 Z" fill={url("pot")} />
      <ellipse cx="1252" cy="202" rx="60" ry="9" style={fill("illus-pot")} />
      <ellipse cx="1252" cy="203" rx="50" ry="5.5" style={fill("illus-pot-mid")} />
    </svg>
  );
}

/** Soft lavender hills behind the Academic Tasks header, as in the reference. */
export function TasksHeroWaves({ className }: { className?: string }) {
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
