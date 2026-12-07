<?php
namespace App\Http\Controllers;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
final class AstroController extends Controller
{
    public function checkout(Request $request): JsonResponse
    {
        $response = Http::acceptJson()->withHeaders(['x-api-key' => config('services.astro.key')])
            ->timeout(10)->post(rtrim(config('services.astro.url'), '/') . '/developer/v1/checkout-sessions', [
                'checkout' => config('services.astro.checkout'),
                'items' => [['priceId' => config('services.astro.price_id'), 'quantity' => 1]],
                'uiMode' => 'hosted',
                'externalReference' => (string) $request->user()->getAuthIdentifier(),
            ]);
        return response()->json($response->json(), $response->status());
    }
    public function webhook(Request $request): JsonResponse
    {
        $raw = $request->getContent();
        $timestamp = (string) $request->header('Astro-Timestamp', '');
        $received = (string) $request->header('Astro-Signature', '');
        $fresh = ctype_digit($timestamp) && abs(time() - (int) $timestamp) <= 300;
        $expected = hash_hmac('sha256', $timestamp . '.' . $raw, config('services.astro.webhook_secret'));
        abort_unless($fresh && preg_match('/^[a-f0-9]{64}$/', $received) && hash_equals($expected, $received), 401);
        // In one DB transaction: insert Astro-Event-Id into a unique column and update access.
        return response()->json(['received' => true]);
    }
}

