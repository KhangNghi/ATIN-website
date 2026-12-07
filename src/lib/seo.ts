import { SITE } from "@/lib/content";

/**
 * Per-page <title> and meta description. Share tags (og:*, twitter:*) are
 * injected by the platform head middleware from src/lib/og/site.json and
 * public/og.jpg, so they are intentionally not set here.
 */
export function pageHead({
  title,
  description,
}: {
  title: string;
  description: string;
  path?: string;
}) {
  const desc = description.length > 160 ? `${description.slice(0, 157).trimEnd()}…` : description;
  return {
    meta: [{ title }, { name: "description", content: desc }],
  };
}

export const pageTitle = (label: string) => `${label} | ${SITE.name}`;
