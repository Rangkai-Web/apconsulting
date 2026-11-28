<?php

namespace App\Filament\Resources;

use App\Filament\Resources\LandingPageResource\Pages\CreateLandingPage;
use App\Filament\Resources\LandingPageResource\Pages\EditLandingPage;
use App\Filament\Resources\LandingPageResource\Pages\ListLandingPages;
use App\Models\LandingPage;
use Filament\Actions\Action;
use Filament\Actions\DeleteAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\RichEditor;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Group;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Components\Utilities\Set;
use Filament\Schemas\Schema;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\ToggleColumn;
use Filament\Tables\Filters\TernaryFilter;
use Filament\Tables\Table;
use Illuminate\Support\Str;

class LandingPageResource extends Resource
{
    protected static ?string $model = LandingPage::class;

    protected static string|\BackedEnum|null $navigationIcon = 'heroicon-o-globe-alt';

    protected static ?string $navigationLabel = 'Landing Pages (SEO)';

    protected static ?string $modelLabel = 'Landing Page';

    protected static ?string $pluralModelLabel = 'Landing Pages (SEO)';

    protected static ?int $navigationSort = 25;

    public static function form(Schema $schema): Schema
    {
        return $schema
            ->columns([
                'default' => 1,
                'lg' => 3,
            ])
            ->schema([
                // ==========================================
                // KOLOM KIRI (Konten Utama - 2 Kolom)
                // ==========================================
                Group::make()
                    ->schema([
                        Section::make('Informasi & Konten Landing Page')
                            ->description('Judul, URL slug, dan konten editorial halaman lokasi')
                            ->icon('heroicon-o-document-text')
                            ->schema([
                                TextInput::make('title')
                                    ->label('Judul Halaman (Browser Title)')
                                    ->required()
                                    ->maxLength(255)
                                    ->placeholder('Contoh: Konsultan Pajak Jakarta Barat Berpengalaman | AP Consulting')
                                    ->live(debounce: 500)
                                    ->afterStateUpdated(function (string $operation, Set $set, ?string $state) {
                                        if ($operation === 'create' && !empty($state)) {
                                            $set('slug', Str::slug($state));
                                            $set('h1', $state);
                                        }
                                    }),

                                TextInput::make('slug')
                                    ->label('Slug URL (Permanen)')
                                    ->prefix(function () {
                                        $frontendUrl = config('app.frontend_url', env('FRONTEND_URL', 'https://apconsulting.id'));
                                        $host = parse_url($frontendUrl, PHP_URL_HOST) ?: $frontendUrl;
                                        return rtrim($host, '/') . '/';
                                    })
                                    ->required()
                                    ->maxLength(255)
                                    ->unique(ignoreRecord: true)
                                    ->helperText('URL ramah mesin pencari, gunakan huruf kecil dan tanda hubung (-).'),

                                TextInput::make('h1')
                                    ->label('Judul Utama (H1 Header)')
                                    ->placeholder('Contoh: Konsultan Pajak Jakarta Barat Terpercaya & Berpengalaman')
                                    ->maxLength(255)
                                    ->helperText('Heading 1 yang muncul di banner atas halaman.'),

                                Group::make()
                                    ->schema([
                                        TextInput::make('area_name')
                                            ->label('Nama Wilayah / Kota')
                                            ->placeholder('Contoh: Jakarta Barat / BSD Serpong')
                                            ->maxLength(100),

                                        TextInput::make('breadcrumb')
                                            ->label('Teks Breadcrumb')
                                            ->placeholder('Contoh: Jakarta Barat')
                                            ->maxLength(100),

                                        TextInput::make('category')
                                            ->label('Badge / Kategori Layanan')
                                            ->placeholder('Contoh: Konsultan Pajak Jakarta Barat')
                                            ->maxLength(150),
                                    ])
                                    ->columns(3),

                                Textarea::make('excerpt')
                                    ->label('Ringkasan Singkat / Subtitle Hero')
                                    ->placeholder('Deskripsi ringkas layanan di wilayah ini (120-160 karakter untuk hasil pencarian Google terbaik)...')
                                    ->rows(3)
                                    ->maxLength(500)
                                    ->helperText('Tampil di banner hero dan cuplikan hasil pencarian Google.'),

                                RichEditor::make('content')
                                    ->label('Konten Editorial Lengkap (Artikel Landing Page)')
                                    ->fileAttachmentsDisk('public_uploads')
                                    ->fileAttachmentsDirectory('landing-pages')
                                    ->helperText('Tuliskan detail layanan, keunggulan, tata cara konsultasi, dan call-to-action.'),
                            ]),
                    ])
                    ->columnSpan([
                        'default' => 1,
                        'lg' => 2,
                    ]),

                // ==========================================
                // KOLOM KANAN (SEO & Pengaturan - 1 Kolom)
                // ==========================================
                Group::make()
                    ->schema([
                        // 1. Visibilitas & Urutan
                        Section::make('Visibilitas')
                            ->icon('heroicon-o-eye')
                            ->schema([
                                Toggle::make('is_active')
                                    ->label('Halaman Aktif')
                                    ->helperText('Jika nonaktif, halaman akan merespons 404 Not Found.')
                                    ->default(true),

                                TextInput::make('order')
                                    ->label('Nomor Urut')
                                    ->numeric()
                                    ->default(0)
                                    ->minValue(0),
                            ]),

                        // 2. Metadata SEO Google
                        Section::make('Optimasi SEO Google')
                            ->description('Pengaturan meta tags untuk pencarian Google')
                            ->icon('heroicon-o-magnifying-glass')
                            ->schema([
                                TextInput::make('meta_title')
                                    ->label('Meta Title')
                                    ->placeholder('Default: Mengikuti Judul Halaman')
                                    ->maxLength(70)
                                    ->helperText('Rekomendasi: 50-60 karakter. Jika kosong, otomatis memakai Judul.'),

                                Textarea::make('meta_description')
                                    ->label('Meta Description')
                                    ->rows(3)
                                    ->placeholder('Default: Mengikuti Ringkasan Singkat')
                                    ->maxLength(160)
                                    ->helperText('Rekomendasi: 140-160 karakter agar tidak terpotong di Google.'),

                                TextInput::make('canonical_url')
                                    ->label('Canonical URL')
                                    ->url()
                                    ->placeholder('https://apconsulting.id/slug')
                                    ->helperText('Kosongkan untuk otomatis menggunakan URL halaman ini.'),

                                TextInput::make('keywords')
                                    ->label('Meta Keywords')
                                    ->placeholder('konsultan pajak, jakarta barat, spt tahunan')
                                    ->helperText('Pisahkan dengan tanda koma (,).'),

                                Select::make('robots')
                                    ->label('Robots Meta Tag')
                                    ->options([
                                        'index, follow' => 'index, follow (Direkomendasikan)',
                                        'noindex, follow' => 'noindex, follow',
                                        'index, nofollow' => 'index, nofollow',
                                        'noindex, nofollow' => 'noindex, nofollow',
                                    ])
                                    ->default('index, follow')
                                    ->required(),
                            ]),

                        // 3. Open Graph (Sosial Media)
                        Section::make('Gambar Social Share (Open Graph)')
                            ->description('Thumbnail saat URL dibagikan ke WhatsApp / LinkedIn')
                            ->icon('heroicon-o-share')
                            ->schema([
                                FileUpload::make('og_image')
                                    ->label('Unggah Gambar OG')
                                    ->disk('public_uploads')
                                    ->directory('seo')
                                    ->visibility('public')
                                    ->image()
                                    ->maxSize(2048)
                                    ->acceptedFileTypes(['image/jpeg', 'image/png', 'image/webp'])
                                    ->helperText('Rasio 1.91:1 (1200x630 px). Jika kosong, menggunakan logo standar.'),

                                TextInput::make('og_image_alt')
                                    ->label('Alt Text Gambar (SEO Image)')
                                    ->placeholder('Deskripsi alternatif untuk gambar...')
                                    ->maxLength(150),
                            ]),
                    ])
                    ->columnSpan([
                        'default' => 1,
                        'lg' => 1,
                    ]),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('order', 'asc')
            ->columns([
                TextColumn::make('title')
                    ->label('Judul Landing Page')
                    ->searchable()
                    ->sortable()
                    ->limit(45)
                    ->description(fn (LandingPage $record): string => "apconsulting.id/{$record->slug}")
                    ->wrap(),

                TextColumn::make('area_name')
                    ->label('Wilayah')
                    ->badge()
                    ->color('info')
                    ->searchable()
                    ->sortable(),

                ToggleColumn::make('is_active')
                    ->label('Aktif')
                    ->onColor('success')
                    ->offColor('gray')
                    ->sortable(),

                TextColumn::make('order')
                    ->label('Urutan')
                    ->sortable()
                    ->alignCenter(),

                TextColumn::make('updated_at')
                    ->label('Terakhir Diubah')
                    ->dateTime('d M Y H:i')
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                TernaryFilter::make('is_active')
                    ->label('Status Aktif')
                    ->trueLabel('Hanya Aktif')
                    ->falseLabel('Hanya Nonaktif'),
            ])
            ->actions([
                Action::make('view_website')
                    ->label('Lihat Halaman')
                    ->icon('heroicon-o-arrow-top-right-on-square')
                    ->color('gray')
                    ->url(function (LandingPage $record): string {
                        $frontendUrl = rtrim(config('app.frontend_url', env('FRONTEND_URL', 'https://apconsulting.id')), '/');
                        return $frontendUrl . '/' . $record->slug;
                    })
                    ->openUrlInNewTab(),

                EditAction::make(),
                DeleteAction::make(),
            ]);
    }

    public static function getRelations(): array
    {
        return [];
    }

    public static function getPages(): array
    {
        return [
            'index' => ListLandingPages::route('/'),
            'create' => CreateLandingPage::route('/create'),
            'edit' => EditLandingPage::route('/{record}/edit'),
        ];
    }
}
