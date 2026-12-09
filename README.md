# Astro Engine integration examples

Small, independent examples built against Astro Engine's current public developer API and webhook contract.

| Directory | Demonstrates |
| --- | --- |
| [`curl/`](curl/) | Create a hosted checkout session from a shell |
| [`node/`](node/) | Create a session and validate a webhook with Node.js only |
| [`typescript/`](typescript/) | Typed, dependency-free developer API client |
| [`nextjs/`](nextjs/) | Minimal App Router checkout route |
| [`php/`](php/) | Session creation and raw-body HMAC validation |
| [`laravel/`](laravel/) | Controller examples and raw-body middleware notes |
| [`python/`](python/) | Standard-library client and webhook verifier |
| [`embedded-react/`](embedded-react/) | Embedded checkout inside a React/Next.js app with [`@astroenginebr/js`](https://www.npmjs.com/package/@astroenginebr/js) |

All examples use `POST /developer/v1/checkout-sessions` with a server-side `x-api-key`. The checkout slug and price ID must already exist in your Astro account. Never expose `ASTRO_API_KEY` or `ASTRO_WEBHOOK_SECRET` to browser code.

Read the [documentation](https://astroengine.com.br/docs/), [AI context](https://astroengine.com.br/docs/llms.txt), and [OpenAPI contract](https://astroengine.com.br/docs/openapi.json) before adapting an example.

## Shared environment

```dotenv
ASTRO_API_URL=https://api.astroengine.com.br
ASTRO_API_KEY=astro_test_replace_me
ASTRO_CHECKOUT_SLUG=your-published-checkout
ASTRO_PRICE_ID=pri_replace_me
ASTRO_WEBHOOK_SECRET=replace_me
ASTRO_EXTERNAL_REFERENCE=user_123
```

The webhook examples verify `HMAC-SHA256(secret, timestamp + "." + rawBody)`. Production handlers also need durable event-ID deduplication and atomic entitlement updates; see each example's notes.

Astro Engine does not add a percentage-based transaction fee. Your connected payment provider still charges its own processing fees.

