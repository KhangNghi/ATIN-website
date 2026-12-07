import type { Deal } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Company logo on a white tile, so every mark gets the same treatment. */
export function DealLogo({
  deal,
  className,
  imgClassName,
}: {
  deal: Pick<Deal, "name" | "logo">;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <span
      className={cn(
        "flex items-center justify-center rounded-xl border border-linen bg-paper px-4 py-3",
        className,
      )}
    >
      <img
        src={deal.logo}
        alt={`${deal.name} logo`}
        loading="lazy"
        decoding="async"
        className={cn("brand-mark max-h-8 w-auto max-w-full object-contain", imgClassName)}
      />
    </span>
  );
}
