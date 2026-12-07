#!/usr/bin/env sh
set -eu
: "${ASTRO_API_URL:?Set ASTRO_API_URL}"
: "${ASTRO_API_KEY:?Set ASTRO_API_KEY}"
: "${ASTRO_CHECKOUT_SLUG:?Set ASTRO_CHECKOUT_SLUG}"
: "${ASTRO_PRICE_ID:?Set ASTRO_PRICE_ID}"
: "${ASTRO_EXTERNAL_REFERENCE:?Set ASTRO_EXTERNAL_REFERENCE}"
curl --fail-with-body --silent --show-error \
  --request POST "${ASTRO_API_URL}/developer/v1/checkout-sessions" \
  --header "accept: application/json" \
  --header "content-type: application/json" \
  --header "x-api-key: ${ASTRO_API_KEY}" \
  --data "{\"checkout\":\"${ASTRO_CHECKOUT_SLUG}\",\"items\":[{\"priceId\":\"${ASTRO_PRICE_ID}\",\"quantity\":1}],\"uiMode\":\"hosted\",\"externalReference\":\"${ASTRO_EXTERNAL_REFERENCE}\"}"

