<?php

namespace Tests\Feature;

use App\Models\Article;
use Database\Seeders\ArticleSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ArticleSeederTest extends TestCase
{
    use RefreshDatabase;

    public function test_repairs_malformed_slug_and_removes_test_samples(): void
    {
        // Production state: malformed slug_id but correct (unique) slug_en, plus an early test sample
        $malformed = Article::create([
            'title_id' => 'Kelebihan Akan Konsultan Pajak Terdaftar',
            'slug_id' => 'kelebihan-akan-kelebihan-akan-konsultan-pajak-terdaftar-yang-anda-pilihkonsultan-pajak-terdaftar-yang-anda-pilih',
            'slug_en' => 'kelebihan-akan-konsultan-pajak-terdaftar-yang-anda-pilih',
            'content_id' => '<p>Edited in admin</p>',
            'is_published' => true,
        ]);
        Article::create([
            'title_id' => 'Sample',
            'slug_id' => 'padankan-nik-npwp',
            'slug_en' => 'padankan-nik-npwp',
            'content_id' => '<p>x</p>',
            'is_published' => true,
        ]);

        $this->seed(ArticleSeeder::class);

        $total = count(json_decode(file_get_contents(database_path('data/legacy_articles.json')), true));
        $this->assertSame($total, Article::count());
        $this->assertNull(Article::where('slug_id', 'padankan-nik-npwp')->first());

        $malformed->refresh();
        $this->assertSame('kelebihan-akan-konsultan-pajak-terdaftar-yang-anda-pilih', $malformed->slug_id);
        $this->assertSame('<p>Edited in admin</p>', $malformed->content_id, 'admin edits must not be overwritten');

        // Idempotent: a second run changes nothing
        $this->seed(ArticleSeeder::class);
        $this->assertSame($total, Article::count());
    }
}
