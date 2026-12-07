<?php
declare(strict_types=1);
$rawBody = file_get_contents('php://input');
$timestamp = $_SERVER['HTTP_ASTRO_TIMESTAMP'] ?? '';
$received = $_SERVER['HTTP_ASTRO_SIGNATURE'] ?? '';
$secret = getenv('ASTRO_WEBHOOK_SECRET') ?: '';
$fresh = ctype_digit($timestamp) && abs(time() - (int) $timestamp) <= 300;
$expected = hash_hmac('sha256', $timestamp . '.' . $rawBody, $secret);
if (!$fresh || !preg_match('/^[a-f0-9]{64}$/', $received) || !hash_equals($expected, $received)) {
    http_response_code(401); exit;
}
$event = json_decode($rawBody, true, 512, JSON_THROW_ON_ERROR);
// Persist HTTP_ASTRO_EVENT_ID with a unique index and apply the access update atomically.
header('content-type: application/json');
echo json_encode(['received' => true], JSON_THROW_ON_ERROR);

