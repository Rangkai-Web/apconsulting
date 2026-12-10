<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\JsonResponse;

class SettingsController extends Controller
{
    public function show(): JsonResponse
    {
        $settings = Setting::all()->pluck('value', 'key')->toArray();

        $logoPath = $settings['company_logo'] ?? null;
        $logoUrl = $logoPath ? asset('uploads/' . $logoPath) : null;

        $ogImagePath = $settings['homepage_og_image'] ?? null;
        $ogImageUrl = $ogImagePath ? asset('uploads/' . $ogImagePath) : null;

        return response()->json([
            'status' => 'success',
            'data' => [
                'company' => [
                    'logo' => $logoUrl,
                ],
                'seo' => [
                    'homepage_meta_title' => $settings['homepage_meta_title'] ?? 'AP Consulting — Tax & Consulting Services',
                    'homepage_meta_description' => $settings['homepage_meta_description'] ?? 'Kantor konsultan pajak berbasis hukum, akuntansi, dan payroll outsourcing profesional di Indonesia. Dikelola oleh konsultan berizin resmi Kemenkeu & anggota IKPI.',
                    'homepage_canonical_url' => $settings['homepage_canonical_url'] ?? 'https://apconsulting.id',
                    'homepage_keywords' => $settings['homepage_keywords'] ?? 'konsultan pajak, konsultan pajak jakarta, konsultan pajak tangerang, jasa spt tahunan, konsultan bisnis',
                    'homepage_og_image' => $ogImageUrl,
                    'homepage_og_image_alt' => $settings['homepage_og_image_alt'] ?? 'AP Consulting — Tax & Business Advisory',
                ],
                'legal' => [
                    'license_number' => !empty($settings['license_number']) ? $settings['license_number'] : Setting::DEFAULT_LICENSE_NUMBER,
                ],
                'contact' => [
                    'email' => $settings['contact_email'] ?? 'contact@apconsulting.id',
                    'phone' => $settings['contact_phone'] ?? '+62 857 5417 2217',
                    'whatsapp' => $settings['whatsapp_number'] ?? '6285754172217',
                    'address' => !empty($settings['office_address']) ? $settings['office_address'] : 'SUN Plaza, Jl. Meruya Ilir Raya No. 20, Jakarta Barat',
                    'maps_embed_url' => !empty($settings['google_maps_embed_url']) ? $settings['google_maps_embed_url'] : 'https://maps.google.com/maps?q=SUN+Plaza+Jl+Meruya+Ilir+Raya+No+20+Jakarta+Barat&output=embed',
                    'branch_address' => !empty($settings['branch_office_address']) ? $settings['branch_office_address'] : (!empty($settings['branch_address']) ? $settings['branch_address'] : null),
                    'branch_maps_embed_url' => !empty($settings['branch_google_maps_embed_url']) ? $settings['branch_google_maps_embed_url'] : (!empty($settings['branch_maps_embed_url']) ? $settings['branch_maps_embed_url'] : null),
                ],
                'social' => [
                    'linkedin' => $settings['social_linkedin'] ?? '',
                    'instagram' => $settings['social_instagram'] ?? '',
                    'tiktok' => $settings['social_tiktok'] ?? '',
                    'threads' => $settings['social_threads'] ?? '',
                    'facebook' => $settings['social_facebook'] ?? '',
                    'twitter' => $settings['social_twitter'] ?? '',
                    'youtube' => $settings['social_youtube'] ?? '',
                ],
            ],
        ]);
    }
}
