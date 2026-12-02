<?php

namespace Database\Seeders;

use App\Models\Article;
use Illuminate\Database\Seeder;

class ArticleSeeder extends Seeder
{
    public function run(): void
    {
        $articles = json_decode(
            file_get_contents(database_path('data/legacy_articles.json')),
            true
        );

        // Only create missing articles; never overwrite edits made in the admin panel
        foreach ($articles as $article) {
            unset($article['legacy_id']);

            Article::firstOrCreate(
                ['slug_id' => $article['slug_id']],
                $article
            );
        }

        // Remove early testing samples and stale double-dash slugs from a previous import
        Article::whereIn('slug_id', [
            'new-business-do-you-need-to-pay-tax-right-away',
            'padankan-nik-npwp',
            'konsultan-pajak-spt-tahunan',
            'hal--hal-penting-yang-mungkin-belum-anda-ketahui-tentang-konsultan-pajak',
            'konsultan-pajak-pribadi-perlukah--apa-manfaatnya-untuk-anda',
            'investasi--trading-saham--yuk-pahami-dulu-perpajakkannya-juga',
        ])->delete();
    }
}
