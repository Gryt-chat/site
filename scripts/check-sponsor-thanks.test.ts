import { test } from "node:test";
import assert from "node:assert/strict";
import { owedThanks, type Sponsorship } from "./check-sponsor-thanks.ts";
import type { ReleaseLine } from "../content/changelog/releases.ts";

const once = (createdAt: string, privacyLevel: string, login: string, price = 50): Sponsorship => ({
  createdAt,
  privacyLevel,
  tier: { isOneTime: true, monthlyPriceInDollars: price },
  sponsorEntity: { login, name: login === "tom" ? "Tom" : null },
});
const release = (version: string, date: string, sponsor?: string): ReleaseLine => ({ version, date, line: "x", sponsor });

test("a credited sponsor is checked off, an uncredited one is owed", () => {
  const owed = owedThanks([once("2026-12-14T10:00:00Z", "PUBLIC", "tom"), once("2026-12-17T10:00:00Z", "PRIVATE", "p")], [
    release("1.16.9", "2026-12-15", "Tom"),
  ]);
  assert.deepEqual(owed, [{ credit: "a private sponsor", since: "2026-12-17", missedBy: undefined }]);
});

test("a release after the sponsorship without the thanks fails it", () => {
  const owed = owedThanks([once("2026-12-17T10:00:00Z", "PUBLIC", "tom")], [release("1.17.0", "2026-12-18")]);
  assert.equal(owed[0].missedBy, "1.17.0");
});

test("releases before the check started don't count as missing it", () => {
  const owed = owedThanks([once("2026-11-14T10:00:00Z", "PRIVATE", "p")], [release("1.16.9", "2026-12-15")]);
  assert.equal(owed[0].missedBy, undefined);
});

test("monthly and cheaper tiers owe nothing", () => {
  const monthly = { ...once("2026-12-17T10:00:00Z", "PUBLIC", "tom"), tier: { isOneTime: false, monthlyPriceInDollars: 100 } };
  assert.deepEqual(owedThanks([monthly, once("2026-12-17T10:00:00Z", "PUBLIC", "tom", 10)], []), []);
});

test("two private sponsors need two private credits", () => {
  const nodes = [once("2026-12-17T10:00:00Z", "PRIVATE", "a"), once("2026-12-18T10:00:00Z", "PRIVATE", "b")];
  const owed = owedThanks(nodes, [release("1.17.0", "2026-12-19", "a private sponsor")]);
  assert.equal(owed.length, 1);
  assert.equal(owed[0].since, "2026-12-18");
});
