import assert from "node:assert/strict";
import { test } from "node:test";
import { blockedInvites, isBlocked } from "../src/data/blockedInvites.ts";

const example = "ac199dc1f4596619e9a8b4a94868e95ea3a82807f6cf3263e83130af6d944dd0";

test("a host is blocked by its hash, whatever the case", async () => {
  assert.equal(await isBlocked(" Chat.Example.com", [example]), true);
  assert.equal(await isBlocked("chat.example.org", [example]), false);
  assert.equal(await isBlocked("chat.example.com", []), false);
});

test("the list holds hashes, never addresses", () => {
  for (const entry of blockedInvites) assert.match(entry, /^[0-9a-f]{64}$/);
});
