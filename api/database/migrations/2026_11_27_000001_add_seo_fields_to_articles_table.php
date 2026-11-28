<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('articles', function (Blueprint $table) {
            $table->string('meta_title_id')->nullable()->after('category_id');
            $table->text('meta_description_id')->nullable()->after('meta_title_id');
            $table->string('meta_title_en')->nullable()->after('category_en');
            $table->text('meta_description_en')->nullable()->after('meta_title_en');
            $table->string('canonical_url')->nullable()->after('cover_image');
            $table->string('cover_image_alt')->nullable()->after('canonical_url');
        });
    }

    public function down(): void
    {
        Schema::table('articles', function (Blueprint $table) {
            $table->dropColumn([
                'meta_title_id',
                'meta_description_id',
                'meta_title_en',
                'meta_description_en',
                'canonical_url',
                'cover_image_alt',
            ]);
        });
    }
};
