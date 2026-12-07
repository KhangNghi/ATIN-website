import { cn } from "@/lib/utils";

/**
 * The rising arrow from the ATIN wordmark (inside the "G" of AGETECH), used as
 * the site's graphic motif in place of photography.
 */
export function BrandArrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn("block", className)}
      aria-hidden="true"
      focusable="false"
    >
      <polygon points="13,77 23,87 75,35 65,25" fill="currentColor" />
      <polygon points="38,20 80,20 80,62" fill="currentColor" />
    </svg>
  );
}

/** Decorative panel: dark teal field, soft glow, oversized arrow. */
export function BrandPanel({
  className,
  label,
  children,
}: {
  className?: string;
  label?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={cn("brand-glow-teal on-dark relative isolate overflow-hidden text-paper", className)}>
      <BrandArrow className="pointer-events-none absolute -right-[12%] -bottom-[18%] w-[78%] max-w-[30rem] text-paper/[0.07]" />
      <BrandArrow className="pointer-events-none absolute top-8 right-8 w-10 text-sun-light sm:w-12" />
      <div className="relative flex h-full flex-col justify-end p-8 sm:p-10">
        {label ? <p className="text-micro text-sun-light">{label}</p> : null}
        {children}
      </div>
    </div>
  );
}
