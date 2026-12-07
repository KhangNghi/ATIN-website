import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-[opacity,transform,background-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun-light focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:scale-[0.96] [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-sun text-paper hover:bg-sage-deep",
        ink: "bg-ink text-paper hover:bg-ink-soft",
        cream: "bg-sun text-paper hover:bg-sage-deep",
        outline:
          "border border-ink/25 bg-transparent text-foreground hover:border-ink hover:bg-cream",
        ghost: "text-foreground hover:bg-secondary",
        mist: "bg-cream text-ink hover:bg-linen",
        link: "text-ink underline decoration-sun decoration-2 underline-offset-4 hover:decoration-ink",
        /* Light ATIN green on navy: 7.2:1 text, and the fill itself is visible on #0b1724. */
        onDark: "bg-sun-light text-ink hover:bg-[#44a19d]",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 px-3 text-sm",
        lg: "h-12 px-6",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />
  );
}

export { Button, buttonVariants };
