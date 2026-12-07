import { NextResponse } from "next/server";
export async function POST() {
  const response = await fetch(new URL("/developer/v1/checkout-sessions", process.env.ASTRO_API_URL!), {
    method: "POST", headers: { accept: "application/json", "content-type": "application/json", "x-api-key": process.env.ASTRO_API_KEY! },
    body: JSON.stringify({ checkout: process.env.ASTRO_CHECKOUT_SLUG, items: [{ priceId: process.env.ASTRO_PRICE_ID, quantity: 1 }], uiMode: "hosted", externalReference: "replace-with-authenticated-user-id" }), cache: "no-store",
  });
  return NextResponse.json(await response.json(), { status: response.status });
}

