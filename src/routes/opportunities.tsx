import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { DealCard } from "@/components/deals/deal-card";
import { DealLogo } from "@/components/deals/deal-logo";
import { YcBadge } from "@/components/deals/yc-badge";
import { Kicker } from "@/components/layout/kicker";
import { PageHero } from "@/components/layout/page-hero";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DEALS, SECTORS, SITE, type Deal, type SectorName } from "@/lib/content";
import { useWatchlist } from "@/lib/watchlist";
import { cn } from "@/lib/utils";
import { pageHead, pageTitle } from "@/lib/seo";

type Search = {
  sector?: SectorName;
};

export const Route = createFileRoute("/opportunities")({
  head: () =>
    pageHead({
      title: pageTitle("Portfolio"),
      description:
        "Portfolio companies the AgeTech Investor Network has backed, and companies previously featured for members. These two lists are kept separate.",
    }),
  validateSearch: (search: Record<string, unknown>): Search => ({
    sector: typeof search.sector === "string" ? (search.sector as SectorName) : undefined,
  }),
  component: OpportunitiesPage,
});

function OpportunitiesPage() {
  const { sector: sectorFromUrl } = Route.useSearch();
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState<SectorName | "All">(sectorFromUrl ?? "All");
  const [savedOnly, setSavedOnly] = useState(false);
  const slugs = useWatchlist((s) => s.slugs);

  const matches = useMemo(() => {
    return DEALS.filter((deal) => {
      if (sector !== "All" && deal.sector !== sector) return false;
      if (savedOnly && !slugs.includes(deal.slug)) return false;
      if (query.trim()) {
        const hay = `${deal.name} ${deal.tagline} ${deal.summary} ${deal.location}`.toLowerCase();
        if (!hay.includes(query.trim().toLowerCase())) return false;
      }
      return true;
    });
  }, [query, sector, savedOnly, slugs]);

  const portfolio = matches.filter((d) => d.status === "In portfolio");
  const featured = matches.filter((d) => d.status === "Previously featured");
  const empty = portfolio.length === 0 && featured.length === 0;

  return (
    <SiteShell>
      <PageHero
        kicker="Portfolio"
        title={
          <>
            Companies the committee has put in front of the <em>network</em>.
          </>
        }
        lede="Live allocations, memos, and data rooms sit behind the member NDA."
      />

      <section className="page-x mx-auto max-w-page">
        <div className="flex flex-col gap-4 border-b border-linen py-6 lg:flex-row lg:items-end">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search companies, sectors, cities…"
            aria-label="Search portfolio"
            className="lg:flex-1"
          />
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant={savedOnly ? "default" : "outline"}
              aria-pressed={savedOnly}
              onClick={() => setSavedOnly((v) => !v)}
            >
              Watchlist{slugs.length ? ` (${slugs.length})` : ""}
            </Button>
            <Button asChild variant="ink">
              <a href={SITE.portalUrl} target="_blank" rel="noreferrer">
                Portal
              </a>
            </Button>
          </div>
        </div>
        <FilterRow
          label="Sector"
          value={sector}
          options={["All", ...SECTORS.map((s) => s.name)]}
          onChange={(v) => setSector(v as SectorName | "All")}
        />

        {empty ? (
          <div className="mt-8 mb-20 border border-dashed border-border px-6 py-16 text-center">
            <p className="font-display text-2xl">No companies match those filters.</p>
            <p className="mt-2 text-sm text-moss">Clear a filter or search a different term.</p>
            <Button
              className="mt-5"
              variant="outline"
              onClick={() => {
                setQuery("");
                setSector("All");
                setSavedOnly(false);
              }}
            >
              Reset filters
            </Button>
          </div>
        ) : null}

        {!empty && portfolio.length > 0 ? (
          <div className="mt-12 pb-16">
            <Kicker>In portfolio</Kicker>
            <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
              <h2 className="font-display text-title text-ink">Portfolio companies</h2>
              <p className="text-sm text-moss">
                {portfolio.length} {portfolio.length === 1 ? "company" : "companies"}
              </p>
            </div>
            <p className="mt-3 max-w-xl text-sm text-moss">
              High-level descriptions of companies the network has backed. Full memos
              are available to signed members.
            </p>
            <div className="mt-4">
              {portfolio.map((deal) => (
                <DealCard key={deal.slug} deal={deal} />
              ))}
            </div>
          </div>
        ) : null}
      </section>

      {!empty && featured.length > 0 ? (
        <section
          id="companies"
          aria-labelledby="previously-featured-heading"
          className="border-t border-linen bg-cream"
        >
          <div className="page-x mx-auto max-w-page py-16 sm:py-20">
            <Kicker>Previously featured</Kicker>
            <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
              <h2 id="previously-featured-heading" className="font-display text-title text-ink">
                Companies
              </h2>
              <p className="text-sm text-moss">
                {featured.length} {featured.length === 1 ? "company" : "companies"}
              </p>
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-moss">
              These companies were presented to members. They are not ATIN portfolio
              investments.
            </p>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((deal) => (
                <li key={deal.slug}>
                  <FeaturedCompanyTile deal={deal} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </SiteShell>
  );
}

function FeaturedCompanyTile({ deal }: { deal: Deal }) {
  return (
    <Link
      to="/opportunities/$slug"
      params={{ slug: deal.slug }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-linen bg-paper no-underline transition-transform duration-300 hover:-translate-y-0.5"
      aria-label={
        deal.ycBatch
          ? `${deal.name}: previously featured. YC ${deal.ycBatch}. ${deal.tagline}`
          : `${deal.name}: previously featured. ${deal.tagline}`
      }
    >
      <DealLogo deal={deal} className="h-24 w-full rounded-none border-0 border-b border-linen" imgClassName="max-h-10" />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-micro text-sage">Previously featured</p>
        <h3 className="font-display mt-2 text-xl text-ink">{deal.name}</h3>
        {deal.ycBatch ? <YcBadge batch={deal.ycBatch} className="mt-2" /> : null}
        <p className="mt-2 text-sm leading-relaxed text-moss">{deal.tagline}</p>
        <p className="mt-4 text-xs text-moss">
          {deal.sector} · {deal.location}
        </p>
      </div>
    </Link>
  );
}

function FilterRow({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="mt-6">
      <p className="text-micro text-moss">{label}</p>
      <div role="radiogroup" aria-label={label} className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
        {options.map((option) => {
          const active = option === value;
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(option)}
              className={cn(
                "h-9 border-b text-sm transition-colors duration-150",
                active ? "border-ink text-ink" : "border-transparent text-moss hover:text-ink",
              )}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
