import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

/**
 * Official ATIN lockup (AGETECH / INVESTOR NETWORK / ACCESS IT EARLY., with the
 * dark-teal rising arrow), the same mark agetechcapital.com uses, traced to
 * vector. `inverted` is the white version for dark backgrounds (arrow in the
 * lighter brand teal so it stays visible on ink).
 */
export function Logo({
  className,
  inverted = false,
  size = "md",
}: {
  className?: string;
  inverted?: boolean;
  size?: "md" | "lg";
}) {
  return (
    <Link
      to="/"
      className={cn("group flex shrink-0 items-center no-underline", className)}
      aria-label="AgeTech Investor Network home"
    >
      <img
        src={inverted ? "/brand/atin-logo-light.svg" : "/brand/atin-logo.svg"}
        alt="AgeTech Investor Network"
        width={2076}
        height={695}
        className={cn(
          "brand-mark w-auto object-contain object-left",
          size === "lg" ? "h-14 sm:h-16" : "h-10 sm:h-11",
        )}
      />
    </Link>
  );
}
