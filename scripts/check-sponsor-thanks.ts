/**
 * Fails when an app release went out after a $50 one-time sponsorship without thanking it.
 * Credit is read from `sponsor` in releases.ts, so writing it there is what checks it off.
 */
import { fileURLToPath } from "node:url";
import { app, type ReleaseLine } from "../content/changelog/releases.ts";

/** Releases before this were written by hand before the check existed. */
const CHECKED_FROM = "2026-12-16";
const PRIVATE = "a private sponsor";
const QUERY = `{ organization(login: "Gryt-chat") { sponsorshipsAsMaintainer(first: 100, activeOnly: false, includePrivate: true) { nodes {
  createdAt privacyLevel tier { isOneTime monthlyPriceInDollars }
  sponsorEntity { ... on User { login name } ... on Organization { login name } } } } } }`;

export interface Sponsorship {
  createdAt: string;
  privacyLevel: string;
  tier: { isOneTime: boolean; monthlyPriceInDollars: number } | null;
  sponsorEntity: { login?: string; name?: string | null } | null;
}

export interface Owed {
  credit: string;
  since: string;
  /** The first release that should have carried it, if one has gone out. */
  missedBy?: string;
}

export function owedThanks(nodes: Sponsorship[], releases: ReleaseLine[]): Owed[] {
  const credited = new Map<string, number>();
  for (const r of releases) if (r.sponsor) credited.set(r.sponsor, (credited.get(r.sponsor) ?? 0) + 1);
  return nodes
    .filter((n) => n.tier?.isOneTime && n.tier.monthlyPriceInDollars >= 50)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    .flatMap((n): Owed[] => {
      const name = n.privacyLevel === "PUBLIC" ? n.sponsorEntity?.name || n.sponsorEntity?.login : PRIVATE;
      if (!name) return [];
      const left = credited.get(name) ?? 0;
      if (left > 0) {
        credited.set(name, left - 1);
        return [];
      }
      const since = n.createdAt.slice(0, 10);
      const after = since > CHECKED_FROM ? since : CHECKED_FROM;
      const missed = releases.filter((r) => r.date >= after).sort((a, b) => a.date.localeCompare(b.date))[0];
      return [{ credit: name, since, missedBy: missed?.version }];
    });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const token = process.env.GITHUB_SPONSORS_TOKEN;
  if (!token) {
    console.log("check-sponsor-thanks: no GITHUB_SPONSORS_TOKEN, skipping.");
    process.exit(0);
  }
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "user-agent": "gryt-site-check" },
    body: JSON.stringify({ query: QUERY }),
    signal: AbortSignal.timeout(8000),
  });
  const body = (await response.json()) as {
    data?: { organization?: { sponsorshipsAsMaintainer?: { nodes: Sponsorship[] } } };
    errors?: { message: string }[];
  };
  const nodes = body.data?.organization?.sponsorshipsAsMaintainer?.nodes;
  if (!response.ok || body.errors || !nodes) {
    throw new Error(`GitHub answered ${response.status}${body.errors ? `: ${body.errors[0].message}` : ""}`);
  }
  const owed = owedThanks(nodes, app);
  for (const o of owed) {
    const where = o.missedBy ? `missed by ${o.missedBy}` : "goes on the next app release";
    console.log(`owed: sponsor: "${o.credit}" (sponsored ${o.since}, ${where})`);
  }
  if (owed.some((o) => o.missedBy)) process.exit(1);
  if (!owed.length) console.log("check-sponsor-thanks: every release-notes sponsor is thanked.");
}
