// app/api/checkout-session/route.ts — cria a sessão embutida no servidor (a chave nunca vai ao navegador).
import { NextResponse } from "next/server";

export async function POST() {
  const response = await fetch(new URL("/developer/v1/checkout-sessions", process.env.ASTRO_API_URL!), {
    method: "POST",
    headers: { accept: "application/json", "content-type": "application/json", "x-api-key": process.env.ASTRO_API_KEY! },
    body: JSON.stringify({
      checkout: process.env.ASTRO_CHECKOUT_SLUG,
      items: [{ priceId: process.env.ASTRO_PRICE_ID, quantity: 1 }],
      uiMode: "embedded",
      externalReference: "replace-with-authenticated-user-id",
    }),
    cache: "no-store",
  });
  const payload = await response.json();
  if (!response.ok) return NextResponse.json(payload, { status: response.status });
  // Só o clientSecret vai para o navegador. Não registre esse valor em logs.
  return NextResponse.json({ clientSecret: payload.data.clientSecret });
}
