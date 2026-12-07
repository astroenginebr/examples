export interface CheckoutSession { id: string; uiMode: "hosted" | "embedded" | "custom"; url?: string; clientSecret?: string; expiresAt: string }
interface Envelope<T> { data: T; meta?: unknown }
interface Problem { detail?: string; requestId?: string }
export class AstroClient {
  constructor(private readonly baseUrl: string, private readonly apiKey: string) {}
  async createHostedSession(input: { checkout: string; priceId: string; externalReference: string }): Promise<CheckoutSession> {
    const response = await fetch(new URL("/developer/v1/checkout-sessions", this.baseUrl), {
      method: "POST", headers: { accept: "application/json", "content-type": "application/json", "x-api-key": this.apiKey },
      body: JSON.stringify({ checkout: input.checkout, items: [{ priceId: input.priceId, quantity: 1 }], uiMode: "hosted", externalReference: input.externalReference }), signal: AbortSignal.timeout(10_000),
    });
    const body = await response.json() as Envelope<CheckoutSession> & Problem;
    if (!response.ok) throw new Error(`${body.detail ?? "Astro request failed"}; requestId=${body.requestId ?? "unknown"}`);
    return body.data;
  }
}

