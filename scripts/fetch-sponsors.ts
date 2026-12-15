/**
 * GitHub sponsors into a committed file at build time, only on success. Private ones keep
 * kind and month, never the login. Needs GITHUB_SPONSORS_TOKEN; without it the list stays.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const OUT = join(here, "..", "src", "data", "githubSponsors.json");
const TIMEOUT_MS = 8000;
const QUERY = `{ organization(login: "Gryt-chat") { sponsorshipsAsMaintainer(first: 100, activeOnly: false, includePrivate: true) { nodes {
  createdAt isOneTimePayment isActive privacyLevel
  sponsorEntity { ... on User { login name } ... on Organization { login name } } } } } }`;

export interface GithubSponsor {
  name: string;
  github?: string;
  kind: "recurring" | "once";
  since: string;
}

interface Node {
  createdAt: string;
  isOneTimePayment: boolean;
  isActive: boolean;
  privacyLevel: string;
  sponsorEntity: { login?: string; name?: string | null } | null;
}

export function toSponsors(nodes: Node[]): GithubSponsor[] {
  return nodes
    .filter((n) => n.sponsorEntity?.login)
    .map((n): GithubSponsor => ({
      ...(n.privacyLevel === "PUBLIC"
        ? { name: n.sponsorEntity?.name || (n.sponsorEntity?.login as string), github: n.sponsorEntity?.login as string }
        : { name: "Private sponsor" }),
      // shortcut: a lapsed monthly sponsor is listed as once; show the months when one lapses.
      kind: n.isActive && !n.isOneTimePayment ? ("recurring" as const) : ("once" as const),
      since: n.createdAt.slice(0, 7),
    }))
    .sort((a, b) => a.since.localeCompare(b.since) || (a.github ?? "").localeCompare(b.github ?? ""));
}

function keepExisting(why: string) {
  let count = "an unreadable";
  try {
    count = `the committed ${JSON.parse(readFileSync(OUT, "utf8")).length}`;
  } catch {
    /* Reported below; the build carries on either way. */
  }
  console.warn(`fetch-sponsors: ${why}. Keeping ${count} sponsors.`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const token = process.env.GITHUB_SPONSORS_TOKEN;
  if (!token) {
    keepExisting("no GITHUB_SPONSORS_TOKEN");
  } else {
    try {
      const response = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: { authorization: `Bearer ${token}`, "user-agent": "gryt-site-build" },
        body: JSON.stringify({ query: QUERY }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      const body = (await response.json()) as {
        data?: { organization?: { sponsorshipsAsMaintainer?: { nodes: Node[] } } };
        errors?: { message: string }[];
      };
      const nodes = body.data?.organization?.sponsorshipsAsMaintainer?.nodes;
      if (!response.ok || body.errors || !nodes) {
        keepExisting(`GitHub answered ${response.status}${body.errors ? `: ${body.errors[0].message}` : ""}`);
      } else {
        const sponsors = toSponsors(nodes);
        writeFileSync(OUT, `${JSON.stringify(sponsors, null, 2)}\n`);
        console.log(`fetch-sponsors: ${sponsors.length} sponsors.`);
      }
    } catch (error) {
      keepExisting(`could not reach GitHub (${error instanceof Error ? error.message : error})`);
    }
  }
}
