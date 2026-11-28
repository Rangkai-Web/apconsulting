<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LandingPage extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'h1',
        'slug',
        'area_name',
        'breadcrumb',
        'category',
        'excerpt',
        'content',
        'is_active',
        'order',
        'meta_title',
        'meta_description',
        'canonical_url',
        'og_image',
        'og_image_alt',
        'keywords',
        'robots',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'order' => 'integer',
    ];

    /**
     * Get effective meta title
     */
    public function getEffectiveMetaTitleAttribute(): string
    {
        return $this->meta_title ?: $this->title;
    }

    /**
     * Get effective meta description
     */
    public function getEffectiveMetaDescriptionAttribute(): ?string
    {
        return $this->meta_description ?: $this->excerpt;
    }

    /**
     * Get effective canonical URL
     */
    public function getEffectiveCanonicalUrlAttribute(): string
    {
        return $this->canonical_url ?: "https://apconsulting.id/{$this->slug}";
    }
}
