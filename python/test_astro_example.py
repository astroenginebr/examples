import hashlib
import hmac
import unittest
from astro_example import verify_webhook

class WebhookTest(unittest.TestCase):
    def test_exact_body(self):
        body, timestamp, secret = b'{"livemode":true}', "1796600000", "example-secret"
        signature = hmac.new(secret.encode(), timestamp.encode() + b"." + body, hashlib.sha256).hexdigest()
        self.assertTrue(verify_webhook(body, timestamp, signature, secret, 1796600000))
        self.assertFalse(verify_webhook(body + b"\n", timestamp, signature, secret, 1796600000))

if __name__ == "__main__":
    unittest.main()

