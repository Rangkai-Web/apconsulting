<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

// One-time NAP fix: ArticleSeeder no longer overwrites existing rows,
// so the old phone number must be replaced in already-imported articles here.
return new class extends Migration
{
    private const OLD = '+6282210252558';
    private const NEW = '+6285754172217';

    public function up(): void
    {
        foreach (['content_id', 'content_en'] as $column) {
            DB::table('articles')
                ->where($column, 'like', '%' . self::OLD . '%')
                ->update([$column => DB::raw("REPLACE({$column}, '" . self::OLD . "', '" . self::NEW . "')")]);
        }
    }

    public function down(): void
    {
        // Irreversible data fix: the old number must not come back.
    }
};
