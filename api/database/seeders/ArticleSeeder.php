<?php

namespace Database\Seeders;

use App\Models\Article;
use Illuminate\Database\Seeder;

class ArticleSeeder extends Seeder
{
    public function run(): void
    {
        // Remove early testing samples and stale/malformed slugs from previous imports.
        // Runs first so a later failure can never leave duplicates published.
        Article::whereIn('slug_id', [
            'new-business-do-you-need-to-pay-tax-right-away',
            'padankan-nik-npwp',
            'konsultan-pajak-spt-tahunan',
            'hal--hal-penting-yang-mungkin-belum-anda-ketahui-tentang-konsultan-pajak',
            'konsultan-pajak-pribadi-perlukah--apa-manfaatnya-untuk-anda',
            'investasi--trading-saham--yuk-pahami-dulu-perpajakkannya-juga',
        ])->delete();

        $articles = json_decode(
            file_get_contents(database_path('data/legacy_articles.json')),
            true
        );

        // Only create missing articles; never overwrite edits made in the admin panel.
        foreach ($articles as $article) {
            unset($article['legacy_id']);

            // Match on slug_id OR slug_en (both unique) so a row with a malformed
            // slug_id is repaired instead of colliding on the slug_en unique index.
            $existing = Article::where('slug_id', $article['slug_id'])
                ->when(!empty($article['slug_en']), fn ($q) => $q->orWhere('slug_en', $article['slug_en']))
                ->first();

            if (!$existing) {
                Article::create($article);
            } elseif ($existing->slug_id !== $article['slug_id']) {
                $existing->update(['slug_id' => $article['slug_id']]);
            }
        }
    }
}
