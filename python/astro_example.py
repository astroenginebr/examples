from __future__ import annotations
import hashlib
import hmac
import json
import os
import time
import urllib.request

def required(name: str) -> str:
    value = os.environ.get(name)
    if not value:
        raise RuntimeError(f"Set {name}")
    return value

def create_checkout() -> dict:
    payload = json.dumps({
        "checkout": required("ASTRO_CHECKOUT_SLUG"),
        "items": [{"priceId": required("ASTRO_PRICE_ID"), "quantity": 1}],
        "uiMode": "hosted",
        "externalReference": required("ASTRO_EXTERNAL_REFERENCE"),
    }).encode()
    request = urllib.request.Request(
        required("ASTRO_API_URL").rstrip("/") + "/developer/v1/checkout-sessions",
        data=payload,
        headers={"accept": "application/json", "content-type": "application/json", "x-api-key": required("ASTRO_API_KEY")},
        method="POST",
    )
    with urllib.request.urlopen(request, timeout=10) as response:
        return json.load(response)["data"]

def verify_webhook(raw_body: bytes, timestamp: str, received: str, secret: str, now: int | None = None) -> bool:
    if not timestamp.isdigit() or len(received) != 64:
        return False
    if abs((now or int(time.time())) - int(timestamp)) > 300:
        return False
    expected = hmac.new(secret.encode(), timestamp.encode() + b"." + raw_body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, received)

if __name__ == "__main__":
    print(json.dumps(create_checkout(), indent=2))

