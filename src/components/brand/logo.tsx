import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

/**
 * ATIN lockup ("AGETECH / INVESTOR NETWORK"), traced to vector from the
 * master file in attachments/AgeTech Investor Network Logo.png.
 * `inverted` swaps to the paper-colored version for dark backgrounds.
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
        width={3952}
        height={1082}
        className={cn(
          "brand-mark w-auto object-contain object-left",
          size === "lg" ? "h-12 sm:h-14" : "h-9 sm:h-10",
        )}
      />
    </Link>
  );
}
