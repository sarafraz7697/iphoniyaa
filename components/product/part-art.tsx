import type { Condition, PartKind } from "@/types";
import { cn } from "@/lib/cn";

/*
 * Original line illustrations used in place of product photography.
 * Replace this component with next/image once real photos exist.
 */
const art: Record<PartKind, React.ReactNode> = {
  screen: (
    <>
      <rect x="62" y="24" width="76" height="152" rx="14" className="fill-ink" />
      <rect x="67" y="30" width="66" height="140" rx="9" className="fill-ink-soft" />
      <path d="M67 118 133 52v62l-66 56Z" className="fill-brand" opacity="0.55" />
      <rect x="86" y="34" width="28" height="7" rx="3.5" className="fill-ink" />
      <path d="M92 176v10h16v-10" className="fill-accent" />
    </>
  ),
  battery: (
    <>
      <rect x="58" y="44" width="84" height="132" rx="10" className="fill-ink" />
      <rect x="80" y="30" width="24" height="16" rx="3" className="fill-accent" />
      <rect x="68" y="58" width="64" height="104" rx="6" className="fill-ink-soft" />
      <path d="m106 80-22 36h15l-5 28 23-38h-15Z" className="fill-accent" />
    </>
  ),
  camera: (
    <>
      <rect x="48" y="48" width="104" height="104" rx="30" className="fill-ink" />
      {[
        [80, 80],
        [120, 120],
      ].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="24" className="fill-ink-soft" />
          <circle cx={x} cy={y} r="14" className="fill-brand" />
          <circle cx={x - 4} cy={y - 4} r="4" className="fill-white" />
        </g>
      ))}
      <circle cx="124" cy="76" r="7" className="fill-accent" />
      <path d="M100 152v26h30" className="stroke-accent" strokeWidth="8" fill="none" />
    </>
  ),
  board: (
    <>
      <path d="M36 62h128v54h-34v26H70v-26H36Z" className="fill-brand-strong" />
      <rect x="54" y="76" width="30" height="28" rx="3" className="fill-ink" />
      <rect x="96" y="80" width="18" height="18" rx="2" className="fill-ink" />
      <rect x="124" y="76" width="26" height="10" rx="2" className="fill-line" />
      <rect x="84" y="128" width="32" height="14" rx="3" className="fill-line" />
      <path d="M84 90h12m18 0h10M69 104v20h24v4" className="stroke-accent" strokeWidth="3" fill="none" />
      <circle cx="146" cy="104" r="5" className="fill-accent" />
    </>
  ),
  cover: (
    <>
      <rect x="58" y="22" width="84" height="156" rx="18" className="fill-brand" />
      <rect x="66" y="30" width="38" height="40" rx="11" className="fill-brand-strong" />
      <circle cx="78" cy="42" r="7" className="fill-ink" />
      <circle cx="92" cy="58" r="7" className="fill-ink" />
      <path d="M58 140 142 66v30l-84 74Z" className="fill-white" opacity="0.16" />
    </>
  ),
  speaker: (
    <>
      <rect x="42" y="72" width="116" height="56" rx="14" className="fill-ink" />
      {[62, 76, 90, 104].map((x) => (
        <rect key={x} x={x} y="86" width="7" height="28" rx="3.5" className="fill-line" />
      ))}
      <circle cx="136" cy="100" r="11" className="fill-brand" />
      <path d="M64 128v24h44" className="stroke-accent" strokeWidth="9" fill="none" />
    </>
  ),
  flex: (
    <>
      <path
        d="M52 44h30v56h52v58"
        className="stroke-accent"
        strokeWidth="22"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M52 44h30v56h52v58" className="stroke-ink" strokeWidth="3" fill="none" />
      <rect x="36" y="32" width="26" height="24" rx="4" className="fill-ink" />
      <rect x="118" y="152" width="32" height="24" rx="4" className="fill-ink" />
      <circle cx="82" cy="100" r="9" className="fill-line" />
    </>
  ),
  tool: (
    <g transform="rotate(38 100 100)">
      <rect x="84" y="20" width="32" height="96" rx="12" className="fill-brand" />
      <rect x="84" y="94" width="32" height="14" className="fill-ink" />
      <rect x="94" y="116" width="12" height="54" className="fill-ink-soft" />
      <path d="M94 170h12l-6 16Z" className="fill-accent" />
    </g>
  ),
};

const views = [
  "translate(0 0)",
  "translate(-55 -55) scale(1.55)",
  "translate(100 100) rotate(-20) scale(0.82) translate(-100 -100)",
];

export function PartArt({
  kind,
  view = 0,
  condition,
  className,
}: {
  kind: PartKind;
  view?: number;
  condition?: Condition;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      className={cn("blueprint h-full w-full bg-canvas", className)}
    >
      <ellipse cx="100" cy="186" rx="52" ry="5" className="fill-ink" opacity="0.08" />
      <g
        transform={views[view] ?? views[0]}
        className={condition === "used" ? "sepia-[.35]" : undefined}
      >
        {art[kind]}
      </g>
    </svg>
  );
}
