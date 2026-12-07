import { cn } from "@/lib/utils";

/** Official Y Combinator square plus a batch label, e.g. "YC F26". */
export function YcBadge({
  batch,
  className,
}: {
  batch: string;
  className?: string;
}) {
  const label = `YC ${batch}`;
  return (
    <span
      className={cn("inline-flex items-center gap-1.5 text-micro text-ink", className)}
      aria-label={`Y Combinator ${batch}`}
    >
      <img
        src="/brand/yc-logo.svg"
        alt=""
        width={14}
        height={14}
        className="size-3.5 shrink-0"
      />
      <span>{label}</span>
    </span>
  );
}
