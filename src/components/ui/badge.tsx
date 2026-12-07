import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-micro font-semibold",
  {
    variants: {
      variant: {
        default: "bg-secondary text-moss",
        sage: "bg-sage/10 text-sage-deep",
        ink: "bg-ink text-paper",
        outline: "border border-border text-moss",
        mist: "bg-sun text-paper",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

function Badge({
  className,
  variant,
  ...props
}: HTMLAttributes<HTMLDivElement> & VariantProps<typeof badgeVariants>) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
