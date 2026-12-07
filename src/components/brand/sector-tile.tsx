import { Link } from "@tanstack/react-router";
import { ArrowUpRight, HandHeart, HeartPulse, House, Wallet } from "lucide-react";
import { SECTORS } from "@/lib/content";
import { cn } from "@/lib/utils";

type Sector = (typeof SECTORS)[number];

const ICONS = {
  "financial-wellbeing": Wallet,
  "independent-living": House,
  "health-vitality": HeartPulse,
  caregiving: HandHeart,
} as const;

const TONES = [
  "bg-ink text-paper on-dark",
  "bg-sage text-paper on-dark",
  "bg-cream text-ink",
  "bg-mint text-ink",
];

/** Typographic thesis tile (replaces the old stock photography tiles). */
export function SectorTile({
  sector,
  index,
  className,
}: {
  sector: Sector;
  index: number;
  className?: string;
}) {
  const Icon = ICONS[sector.slug as keyof typeof ICONS] ?? ArrowUpRight;
  const dark = index % 4 < 2;
  return (
    <Link
      to="/opportunities"
      search={{ sector: sector.name }}
      className={cn(
        "group relative flex min-h-60 flex-col justify-between overflow-hidden rounded-2xl p-6 no-underline transition-transform duration-300 hover:-translate-y-0.5 sm:p-8",
        TONES[index % 4],
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "flex size-12 items-center justify-center rounded-full",
            dark ? "bg-paper/10 text-sun-light" : "bg-sage/10 text-sage",
          )}
        >
          <Icon className="size-5" aria-hidden />
        </span>
        <span className={cn("font-display text-sm", dark ? "text-paper/50" : "text-ink/45")}>
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="mt-10">
        <h3 className="font-display text-2xl leading-tight">{sector.name}</h3>
        <p className={cn("mt-2 max-w-sm text-sm leading-relaxed", dark ? "text-mist" : "text-ink/70")}>
          {sector.summary}
        </p>
        <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">
          See companies
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </p>
      </div>
    </Link>
  );
}
