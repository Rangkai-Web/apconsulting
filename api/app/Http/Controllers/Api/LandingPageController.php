<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\LandingPage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class LandingPageController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $pages = LandingPage::where('is_active', true)
            ->orderBy('order', 'asc')
            ->orderBy('id', 'asc')
            ->get()
            ->map(fn (LandingPage $page) => $this->transform($page));

        return response()->json([
            'status' => 'success',
            'data' => $pages,
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $page = LandingPage::where('is_active', true)
            ->where('slug', $slug)
            ->first();

        if (!$page) {
            return response()->json([
                'status' => 'error',
                'message' => 'Landing page tidak ditemukan',
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'data' => $this->transform($page),
        ]);
    }

    private function transform(LandingPage $page): array
    {
        $ogImageUrl = $page->og_image ? asset('uploads/' . $page->og_image) : null;

        return [
            'id' => $page->id,
            'title' => $page->title,
            'h1' => $page->h1 ?: $page->title,
            'slug' => $page->slug,
            'area_name' => $page->area_name,
            'breadcrumb' => $page->breadcrumb ?: $page->area_name ?: $page->title,
            'category' => $page->category ?: 'Layanan Perpajakan & Akuntansi',
            'excerpt' => $page->excerpt,
            'content' => $page->content,
            'meta_title' => $page->meta_title ?: $page->title,
            'meta_description' => $page->meta_description ?: $page->excerpt,
            'canonical_url' => $page->canonical_url ?: "https://apconsulting.id/{$page->slug}",
            'keywords' => $page->keywords,
            'robots' => $page->robots ?: 'index, follow',
            'og_image' => $ogImageUrl,
            'og_image_alt' => $page->og_image_alt,
            'updated_at' => $page->updated_at?->toIso8601String(),
        ];
    }
}
