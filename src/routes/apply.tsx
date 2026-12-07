import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { cloneElement, isValidElement, useMemo, useState, type FormEvent, type ReactElement, type ReactNode } from "react";
import { toast } from "sonner";
import { PageHero } from "@/components/layout/page-hero";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DEALS, SECTORS, SITE } from "@/lib/content";
import { cn } from "@/lib/utils";
import { pageHead, pageTitle } from "@/lib/seo";

type Role = "investor" | "founder";

const FOUNDER_FORM_URL = "https://forms.gle/unnQQHC7W3uxL4cQ9";
const FOUNDER_FORM_EMBED =
  "https://docs.google.com/forms/d/e/1FAIpQLSdYwsMalbC2kd254rIKYcXqNV-PmY7EH8XouMv0g1J_Cqgn3g/viewform?embedded=true";

const FOUNDER_FIT = [
  "Building for adults 50+, their families, or the people and operators who care for them.",
  "Pre-seed or seed (priced round or SAFE), with select later-stage rounds.",
  "Based in the United States or Canada.",
  "Strong founders, quality co-investors, and directional commercial traction.",
];

const FOUNDER_NEXT = [
  { title: "Initial filter", text: "AgeTech Capital reviews every application for sector, stage, geography, and founder signal." },
  { title: "Preliminary memo", text: "If you advance, AgeTech Capital prepares a preliminary investment memo for the committee." },
  { title: "Expert Selection Committee", text: "Payer, operator, user, design, and founder experts score the batch. Up to three companies are selected." },
  { title: "Live with members", text: "Selected companies open to angels for a two-week window with a founder Q&A. Above $100K committed, ATIN forms an SPV: one line on your cap table." },
];

const ANGEL_NEXT = [
  "Create a profile from the public invite on the AgeTech Capital investment portal.",
  "Confirm accredited investor status and sign the member NDA.",
  "See full memos, data rooms, and founder Q&A sessions, then commit deal by deal.",
];

type Search = {
  as?: Role;
  company?: string;
  event?: string;
};

export const Route = createFileRoute("/apply")({
  head: () => pageHead({
    title: pageTitle("Apply"),
    description: "Join ATIN as an accredited angel, or apply as an AgeTech founder. What to expect and how long it takes.",
  }),
  validateSearch: (search: Record<string, unknown>): Search => ({
    as: search.as === "founder" ? "founder" : search.as === "investor" ? "investor" : undefined,
    company: typeof search.company === "string" ? search.company : undefined,
    event: typeof search.event === "string" ? search.event : undefined,
  }),
  component: ApplyPage,
});

function ApplyPage() {
  const search = Route.useSearch();
  const [role, setRole] = useState<Role>(search.as ?? "investor");
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const company = useMemo(
    () => DEALS.find((d) => d.slug === search.company),
    [search.company],
  );

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const nextErrors: { name?: string; email?: string } = {};
    if (!name) nextErrors.name = "Enter your full name.";
    if (!email) nextErrors.email = "Enter an email address.";
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      document.getElementById(nextErrors.name ? "name" : "email")?.focus();
      toast.error("Check the highlighted fields before sending.", {
        duration: Infinity,
        closeButton: true,
      });
      return;
    }
    setErrors({});
    const lines = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Organization: ${String(data.get("org") || "").trim() || "-"}`,
      `Typical check size: ${String(data.get("check") || "").trim() || "-"}`,
      `Sectors of interest: ${String(data.get("sectors") || "").trim() || "-"}`,
      `Accredited investor: ${data.get("accredited") ? "Yes" : "Not confirmed"}`,
      company ? `About: ${company.name}` : "",
      search.event ? `Event: ${search.event}` : "",
      "",
      String(data.get("note") || "").trim(),
    ].filter((line, i, all) => line !== "" || i === all.length - 2);
    const href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      `ATIN angel inquiry: ${name}`,
    )}&body=${encodeURIComponent(lines.join("\n"))}`;
    window.location.href = href;
    setSent(true);
  }

  return (
    <SiteShell>
      <PageHero
        kicker="Apply"
        title="Join the network."
        lede="Accredited angels join through the investment portal invite. Founders apply with a short form and a deck. AgeTech Capital reviews every application before the Expert Selection Committee sees it."
      />
      <section className="page-x mx-auto max-w-2xl py-12 sm:py-16">
        {sent ? (
          <div className="bg-cream p-8 shadow-border">
            <h2 className="font-display text-3xl">Almost there.</h2>
            <p className="mt-4 leading-relaxed text-moss">
              Your email app should have opened with your note to the ATIN
              team. Press send and the team will be in touch. If
              nothing opened, write{" "}
              <a className="text-sage underline-offset-2 hover:underline" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
              .
            </p>
          </div>
        ) : (
          <>
            <div role="radiogroup" aria-label="I am applying as" className="flex gap-8 border-b border-ink/10">
              <RoleButton active={role === "investor"} onClick={() => setRole("investor")}>
                I’m an angel
              </RoleButton>
              <RoleButton active={role === "founder"} onClick={() => setRole("founder")}>
                I’m a founder
              </RoleButton>
            </div>
            {role === "investor" ? (
              <div className="mt-8">
                <h2 className="font-display text-2xl">Join as an angel</h2>
                <p className="mt-3 text-sm leading-relaxed text-moss">
                  For accredited investors. Membership and per-deal fees are
                  set out on the portal before you commit to anything, and you
                  decide deal by deal.
                </p>
                <ol className="mt-5 space-y-2 text-sm leading-relaxed text-ink">
                  {ANGEL_NEXT.map((step, i) => (
                    <li key={step} className="flex gap-3">
                      <span className="font-display w-5 shrink-0 text-sage">{i + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button asChild>
                    <a href={SITE.inviteUrl} target="_blank" rel="noreferrer">
                      {SITE.inviteLabel}
                      <ArrowUpRight className="size-4" />
                    </a>
                  </Button>
                  <Button asChild variant="outline">
                    <a href={SITE.portalUrl} target="_blank" rel="noreferrer">
                      Already a member? Log in
                    </a>
                  </Button>
                </div>
              </div>
            ) : (
              <div className="mt-8">
                <h2 className="font-display text-2xl">Founder application</h2>
                <p className="mt-3 text-sm leading-relaxed text-moss">
                  No fees for startups. Have your deck and round details ready
                  before you start.
                </p>
                <h3 className="mt-6 text-sm font-medium text-ink">Who should apply</h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-moss">
                  {FOUNDER_FIT.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 inline-block h-px w-4 shrink-0 bg-sage" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild size="lg">
                    <a href={FOUNDER_FORM_URL} target="_blank" rel="noreferrer">
                      Open the founder application
                      <ArrowUpRight className="size-4" />
                    </a>
                  </Button>
                </div>
                <p className="mt-3 text-xs text-moss">
                  Opens Google Forms in a new tab. Google may ask you to sign in
                  to attach your deck.
                </p>
                <h3 className="mt-10 text-sm font-medium text-ink">What happens next</h3>
                <ol className="mt-4 grid gap-5 sm:grid-cols-2">
                  {FOUNDER_NEXT.map((step, i) => (
                    <li key={step.title} className="border-t border-ink/10 pt-4">
                      <p className="text-micro text-sage">Step {i + 1}</p>
                      <p className="font-display mt-1 text-lg text-ink">{step.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-moss">{step.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {company ? (
              <p className="mt-6 text-sm text-moss">
                You are writing about <strong>{company.name}</strong>.
              </p>
            ) : null}
            {role === "founder" ? (
              <div className="mt-12">
                <h3 className="text-sm font-medium text-ink">Or fill it in here</h3>
                <div className="mt-4 overflow-hidden rounded-sm border border-ink/10 bg-cream shadow-border">
                  <iframe
                    title="ATIN founder application form"
                    src={FOUNDER_FORM_EMBED}
                    className="h-[1100px] w-full sm:h-[1400px]"
                    loading="lazy"
                  >
                    Loading…
                  </iframe>
                </div>
                <p className="mt-4 text-sm text-moss">
                  Trouble loading the form?{" "}
                  <a
                    className="text-sage underline-offset-2 hover:underline"
                    href={FOUNDER_FORM_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open it in a new tab
                  </a>{" "}
                  or email{" "}
                  <a className="text-sage underline-offset-2 hover:underline" href={`mailto:${SITE.email}`}>
                    {SITE.email}
                  </a>
                  .
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-12 space-y-5">
                <h3 className="text-sm font-medium text-ink">
                  Prefer to talk to the team first? Send a note.
                </h3>
                <input type="hidden" name="company" value={search.company ?? ""} />
                <input type="hidden" name="event" value={search.event ?? ""} />
                <Field id="name" label="Full name" required error={errors.name}>
                  <Input id="name" name="name" autoComplete="name" required />
                </Field>
                <Field id="email" label="Email" required error={errors.email}>
                  <Input id="email" name="email" type="email" autoComplete="email" required />
                </Field>
                <Field id="org" label="Organization or family office">
                  <Input id="org" name="org" />
                </Field>
                <Field id="check" label="Typical check size">
                  <Input id="check" name="check" placeholder="Optional" />
                </Field>
                <Field id="sectors" label="Sectors of interest">
                  <Input
                    id="sectors"
                    name="sectors"
                    placeholder={SECTORS.map((s) => s.name).slice(0, 3).join(", ")}
                  />
                </Field>
                <label className="flex items-start gap-3 bg-cream p-4 text-sm leading-relaxed">
                  <input
                    type="checkbox"
                    name="accredited"
                    required
                    className="mt-1 size-4 accent-sage"
                  />
                  <span>
                    I am an accredited investor under SEC guidelines, or I am
                    authorized to apply on behalf of an entity that is.
                  </span>
                </label>
                <Field id="note" label="Anything we should know">
                  <Textarea id="note" name="note" rows={5} />
                </Field>
                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  Email the team
                </Button>
                <p className="text-xs text-moss">
                  Opens your email app with these details addressed to the ATIN
                  team. Nothing is stored on this site. This is not an offer, a
                  commitment, or a client relationship.
                </p>
              </form>
            )}
          </>
        )}
      </section>
    </SiteShell>
  );
}

function RoleButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      onClick={onClick}
      className={cn(
        "h-12 border-b-2 text-sm font-medium transition-colors duration-150",
        active
          ? "border-ink text-ink"
          : "border-transparent text-moss hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  const errorId = `${id}-error`;
  const control = isValidElement(children)
    ? cloneElement(children as ReactElement<Record<string, unknown>>, {
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? errorId : undefined,
      })
    : children;
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {label}
        {required ? <span className="text-sage"> *</span> : null}
      </Label>
      {control}
      {error ? (
        <p id={errorId} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
