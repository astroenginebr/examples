import { createHmac, timingSafeEqual } from "node:crypto";
export function verifyAstroWebhook(rawBody, headers, secret, now = Math.floor(Date.now() / 1000)) {
  const timestamp = headers["astro-timestamp"] ?? "";
  const received = headers["astro-signature"] ?? "";
  if (!/^\d+$/.test(timestamp) || !/^[a-f0-9]{64}$/.test(received)) return false;
  if (Math.abs(now - Number(timestamp)) > 300) return false;
  const expected = createHmac("sha256", secret).update(`${timestamp}.${rawBody}`).digest("hex");
  return timingSafeEqual(Buffer.from(received, "hex"), Buffer.from(expected, "hex"));
}
// Verify before JSON.parse. Then insert Astro-Event-Id with a unique constraint and update the
// matching externalReference in the same transaction.

