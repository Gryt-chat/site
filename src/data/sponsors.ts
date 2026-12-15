/**
 * Who has sponsored Gryt. Public GitHub sponsors come from githubSponsors.json, which the
 * build refreshes; this file adds anyone who paid another way, and wins on the same login.
 */
import githubSponsors from "./githubSponsors.json";

export interface Sponsor {
  /** As they want to be shown. Not necessarily a GitHub handle. */
  name: string;
  /** Where their logo links to. Theirs to choose. */
  href?: string;
  /**
   * Path under `public/`, for the logo tiers. SVG or a 2x PNG that holds up on a dark
   * background — there is no light appearance to fall back to.
   */
  logo?: string;
  /** GitHub login. Their tile shows that avatar and links to the profile; without one it's the owl. */
  github?: string;
  /**
   * `recurring` is a sponsorship still running; `once` is a single payment, listed
   * separately, because somebody who gave once has not stopped.
   */
  kind: "recurring" | "once";
  /**
   * `YYYY-MM`. When a recurring sponsorship started, or when a one-off arrived. Shown as a
   * month and a year, so nobody has to publish the day they sent money.
   */
  since: string;
  /** Sorts to the front of the logos. */
  featured?: boolean;
}

const listedByHand: Sponsor[] = [
  // No amount field on purpose: being listed is what the tiers promise.
  { name: "Carlo", github: "wan0v", kind: "once", since: "2026-03" },
];

export const sponsors: Sponsor[] = [
  ...listedByHand,
  ...(githubSponsors as Sponsor[]).filter((g) => !g.github || !listedByHand.some((h) => h.github === g.github)),
];

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** `2026-03` as `March 2026`. Returns the input unchanged if it is not that shape. */
export function formatSince(since: string): string {
  const match = /^(\d{4})-(\d{2})$/.exec(since);
  if (!match) return since;
  const month = MONTHS[Number(match[2]) - 1];
  return month ? `${month} ${match[1]}` : since;
}
