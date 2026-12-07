import { cn } from "@/lib/utils";

/** Eyebrow label: official ATIN green on light, light tint of the same green on dark. */
export function Kicker({
  children,
  className,
  inverted = false,
}: {
  children: string;
  className?: string;
  inverted?: boolean;
}) {
  return (
    <p className={cn("text-micro", inverted ? "text-sun-light" : "text-sage", className)}>
      {children}
    </p>
  );
}
