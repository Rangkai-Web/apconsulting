<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'title_id',
    'slug_id',
    'excerpt_id',
    'content_id',
    'category_id',
    'meta_title_id',
    'meta_description_id',
    'title_en',
    'slug_en',
    'excerpt_en',
    'content_en',
    'category_en',
    'meta_title_en',
    'meta_description_en',
    'cover_image',
    'canonical_url',
    'cover_image_alt',
    'author_name',
    'reviewed_by',
    'read_time',
    'published_at',
    'is_published',
    'views_count',
])]
class Article extends Model
{
    use HasFactory;

    protected function casts(): array
    {
        return [
            'is_published' => 'boolean',
            'published_at' => 'date',
            'read_time' => 'integer',
            'views_count' => 'integer',
        ];
    }

    /**
     * Map model attributes dynamically for locale ('id' or 'en')
     */
    public function toLocalizedArray(string $locale = 'id'): array
    {
        $isEn = strtolower($locale) === 'en';

        $title = ($isEn && !empty($this->title_en)) ? $this->title_en : $this->title_id;
        $excerpt = ($isEn && !empty($this->excerpt_en)) ? $this->excerpt_en : $this->excerpt_id;

        $metaTitle = ($isEn && !empty($this->meta_title_en))
            ? $this->meta_title_en
            : (!empty($this->meta_title_id) ? $this->meta_title_id : $title);

        $metaDescription = ($isEn && !empty($this->meta_description_en))
            ? $this->meta_description_en
            : (!empty($this->meta_description_id) ? $this->meta_description_id : $excerpt);

        return [
            'id' => $this->id,
            'title' => $title,
            'slug' => ($isEn && !empty($this->slug_en)) ? $this->slug_en : $this->slug_id,
            'excerpt' => $excerpt,
            'content' => ($isEn && !empty($this->content_en)) ? $this->content_en : $this->content_id,
            'category' => ($isEn && !empty($this->category_en)) ? $this->category_en : $this->category_id,
            'meta_title' => $metaTitle,
            'meta_description' => $metaDescription,
            'canonical_url' => $this->canonical_url,
            'cover_image' => $this->cover_image,
            'cover_image_alt' => $this->cover_image_alt ?: $title,
            'author_name' => $this->author_name,
            'reviewed_by' => $this->reviewed_by,
            'read_time' => (int) ($this->read_time ?? 5),
            'published_at' => $this->published_at ? $this->published_at->format('Y-m-d') : null,
            'is_published' => $this->is_published,
            'views_count' => $this->views_count,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
