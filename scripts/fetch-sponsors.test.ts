import { test } from "node:test";
import assert from "node:assert/strict";
import { toSponsors } from "./fetch-sponsors.ts";

const node = (login: string, over: object = {}) => ({
  createdAt: "2026-12-14T12:00:00Z",
  isOneTimePayment: false,
  isActive: true,
  privacyLevel: "PUBLIC",
  sponsorEntity: { login, name: null },
  ...over,
});

test("private sponsors are never listed", () => {
  assert.deepEqual(toSponsors([node("hidden", { privacyLevel: "PRIVATE" })]), []);
});

test("one-time and lapsed sponsors are once, running ones recurring, login stands in for a missing name", () => {
  assert.deepEqual(
    toSponsors([
      node("a", { isOneTimePayment: true }),
      node("b"),
      node("c", { isActive: false, createdAt: "2026-03-01T00:00:00Z", sponsorEntity: { login: "c", name: "Cee" } }),
    ]),
    [
      { name: "Cee", github: "c", kind: "once", since: "2026-03" },
      { name: "a", github: "a", kind: "once", since: "2026-12" },
      { name: "b", github: "b", kind: "recurring", since: "2026-12" },
    ],
  );
});
