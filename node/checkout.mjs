const required = (name) => {
  const value = process.env[name];
  if (!value) throw new Error(`Set ${name}`);
  return value;
};
export async function createCheckout(fetcher = fetch) {
  const response = await fetcher(new URL("/developer/v1/checkout-sessions", required("ASTRO_API_URL")), {
    method: "POST",
    headers: { accept: "application/json", "content-type": "application/json", "x-api-key": required("ASTRO_API_KEY") },
    body: JSON.stringify({ checkout: required("ASTRO_CHECKOUT_SLUG"), items: [{ priceId: required("ASTRO_PRICE_ID"), quantity: 1 }], uiMode: "hosted", externalReference: required("ASTRO_EXTERNAL_REFERENCE") }),
    signal: AbortSignal.timeout(10_000),
  });
  const payload = await response.json();
  if (!response.ok) throw new Error(`${payload.detail ?? "Astro request failed"} (${payload.requestId ?? "no request id"})`);
  return payload.data;
}
if (import.meta.url === `file://${process.argv[1]}`) console.log(await createCheckout());

