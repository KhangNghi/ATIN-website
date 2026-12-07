import type { ReactNode } from "react";
import { BrandPanel } from "@/components/brand/brand-arrow";
import { Kicker } from "@/components/layout/kicker";

/**
 * Page hero. Photography was retired in the Dec 2026 brand pass: "split" now
 * pairs the copy with a typographic brand panel, and "banner" is the plain hero.
 */
export function PageHero({
  kicker,
  title,
  lede,
  actions,
  panel,
  variant = "plain",
  children,
}: {
  kicker?: string;
  title: ReactNode;
  lede?: ReactNode;
  actions?: ReactNode;
  /** Short statement shown inside the brand panel (split variant). */
  panel?: ReactNode;
  variant?: "plain" | "split" | "banner";
  children?: ReactNode;
}) {
  const copy = (
    <>
      {kicker ? <Kicker className="rise-in">{kicker}</Kicker> : null}
      <h1 className="font-display text-display mt-4 max-w-3xl text-ink rise-in-2">{title}</h1>
      {lede ? <p className="text-lede mt-6 max-w-xl text-moss rise-in-3">{lede}</p> : null}
      {actions ? (
        <div className="mt-8 flex flex-wrap items-center gap-3 rise-in-4">{actions}</div>
      ) : null}
      {children}
    </>
  );

  if (variant === "split") {
    return (
      <section className="border-b border-linen bg-paper">
        <div className="page-x mx-auto grid max-w-page gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-stretch lg:gap-14">
          <div className="flex flex-col justify-end">{copy}</div>
          <BrandPanel className="min-h-56 rounded-3xl lg:min-h-[22rem]" label={kicker}>
            {panel ? (
              <p className="font-display mt-3 max-w-xs text-2xl leading-snug">{panel}</p>
            ) : null}
          </BrandPanel>
        </div>
      </section>
    );
  }

  return (
    <section className="border-b border-linen bg-paper">
      <div className="page-x mx-auto max-w-page pt-14 pb-12 sm:pt-20 sm:pb-16">{copy}</div>
    </section>
  );
}
