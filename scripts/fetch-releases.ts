/**
 * The published releases, cached for the changelog check. A network that is not there
 * leaves the previous cache, and a missing cache makes the check skip rather than fail.
 */

import { mkdirSync, writeFileSync } from "node:fs";

const REPOS = {
  app: "Gryt-chat/gryt",
  server: "Gryt-chat/server",
  voice: "Gryt-chat/sfu",
  images: "Gryt-chat/image-worker",
  grytrs: "Gryt-chat/grytrs",
};

async function releasesOf(repo: string) {
  const pages: { draft: boolean; tag_name: string; published_at: string; prerelease: boolean }[] = [];
  for (let page = 1; page <= 20; page++) {
    const response = await fetch(
      `https://api.github.com/repos/${repo}/releases?per_page=100&page=${page}`,
      { headers: { accept: "application/vnd.github+json" } },
    );
    if (!response.ok) throw new Error(`GitHub answered ${response.status} for ${repo}`);
    const body = await response.json();
    if (body.length === 0) break;
    pages.push(...body);
  }
  return pages
    // Tags like server-program hold files the app downloads. They aren't versions of anything.
    .filter((r) => !r.draft && /^v\d/.test(r.tag_name))
    .map((r) => ({ tag: r.tag_name, date: r.published_at, prerelease: r.prerelease }));
}

try {
  const cache: Record<string, Awaited<ReturnType<typeof releasesOf>>> = {};
  for (const [surface, repo] of Object.entries(REPOS)) {
    cache[surface] = await releasesOf(repo);
  }

  mkdirSync(".cache", { recursive: true });
  writeFileSync(".cache/releases.json", JSON.stringify(cache, null, 1));
  console.log(
    Object.entries(cache)
      .map(([surface, list]) => `${surface} ${list.length}`)
      .join(", "),
  );
} catch (error) {
  console.warn(`could not fetch releases (${error instanceof Error ? error.message : String(error)}) — keeping the cache there is`);
}
