# Embedded checkout with React

Uses the official SDK [`@astroenginebr/js`](https://www.npmjs.com/package/@astroenginebr/js) to render Astro's checkout inside your app.

1. Authorize your app origin under **Developers → App domains** in Astro.
2. `route.ts` creates the session on the server with `uiMode: "embedded"` and returns only `clientSecret`.
3. `Checkout.tsx` mounts `<AstroCheckout />` with that secret.

Grant access from the signed `payment.approved` webhook, never from the browser event. Full guide: https://astroengine.com.br/docs/desenvolvedores/checkout-transparente/
