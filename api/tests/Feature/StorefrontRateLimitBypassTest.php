<?php

namespace Tests\Feature;

use Illuminate\Cache\RateLimiting\Unlimited;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Tests\TestCase;

class StorefrontRateLimitBypassTest extends TestCase
{
    private function limitFor(?string $header): mixed
    {
        $request = Request::create('/api/articles', 'GET');
        if ($header !== null) {
            $request->headers->set('X-Storefront-Key', $header);
        }

        return RateLimiter::limiter('api')($request);
    }

    public function test_valid_storefront_key_bypasses_rate_limit(): void
    {
        config(['services.storefront.ssr_key' => 'secret-123']);

        $this->assertInstanceOf(Unlimited::class, $this->limitFor('secret-123'));
    }

    public function test_wrong_or_missing_key_keeps_rate_limit(): void
    {
        config(['services.storefront.ssr_key' => 'secret-123']);

        $this->assertNotInstanceOf(Unlimited::class, $this->limitFor('wrong'));
        $this->assertNotInstanceOf(Unlimited::class, $this->limitFor(null));
    }

    public function test_empty_configured_key_never_bypasses(): void
    {
        config(['services.storefront.ssr_key' => null]);

        $this->assertNotInstanceOf(Unlimited::class, $this->limitFor(''));
    }
}
