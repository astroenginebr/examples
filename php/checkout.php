<?php
declare(strict_types=1);
function required_env(string $name): string {
    $value = getenv($name);
    if ($value === false || $value === '') throw new RuntimeException("Set {$name}");
    return $value;
}
$payload = json_encode([
    'checkout' => required_env('ASTRO_CHECKOUT_SLUG'),
    'items' => [['priceId' => required_env('ASTRO_PRICE_ID'), 'quantity' => 1]],
    'uiMode' => 'hosted',
    'externalReference' => required_env('ASTRO_EXTERNAL_REFERENCE'),
], JSON_THROW_ON_ERROR);
$curl = curl_init(rtrim(required_env('ASTRO_API_URL'), '/') . '/developer/v1/checkout-sessions');
curl_setopt_array($curl, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 10,
    CURLOPT_HTTPHEADER => ['accept: application/json', 'content-type: application/json', 'x-api-key: ' . required_env('ASTRO_API_KEY')], CURLOPT_POSTFIELDS => $payload]);
$body = curl_exec($curl);
if ($body === false) throw new RuntimeException(curl_error($curl));
$status = curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
if ($status < 200 || $status >= 300) throw new RuntimeException("Astro returned HTTP {$status}: {$body}");
echo $body . PHP_EOL;

