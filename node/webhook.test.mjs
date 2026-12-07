import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import test from "node:test";
import { verifyAstroWebhook } from "./webhook.mjs";
test("validates exact bytes", () => {
  const raw = '{"livemode":true}', timestamp = "1796600000", secret = "example-secret";
  const signature = createHmac("sha256", secret).update(`${timestamp}.${raw}`).digest("hex");
  assert.equal(verifyAstroWebhook(raw, { "astro-timestamp": timestamp, "astro-signature": signature }, secret, 1796600000), true);
  assert.equal(verifyAstroWebhook(`${raw}\n`, { "astro-timestamp": timestamp, "astro-signature": signature }, secret, 1796600000), false);
});

