<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, viewport-fit=cover" />
    <meta name="csrf-token" content="{{ csrf_token() }}" />
    @php
        $siteName = site_name();
        $component = $page['component'] ?? '';
        $props = $page['props'] ?? [];
        $defaultMetaDesc = trim((string) setting('default_meta_description', $siteName . ' — Flash deals, vouchers, and authentic products with fast Cash on Delivery across Bangladesh.'));
        $metaDescription = $defaultMetaDesc;
        $lcpImageUrl = null;
        $lcpMobileImageUrl = null;
        $lcpMobileWidth = 640;
        $lcpSideImageUrl = null;
        $lcpCrossOrigin = false;

        if ($component === 'Storefront/Home') {
            $firstBanner = $props['heroBanners'][0]['image'] ?? null;
            if (is_array($props['heroBanners'] ?? null) && empty($firstBanner) && isset($props['heroBanners'][0])) {
                $firstBanner = data_get($props['heroBanners'], '0.image');
            }
            if (!empty($firstBanner)) {
                $lcpImageUrl = optimized_image_url((string) $firstBanner, 1200);
            }
            $firstMobileBanner = data_get($props['heroBanners'] ?? [], '0.mobile_image');
            if (!empty($firstMobileBanner)) {
                $lcpMobileWidth = (int) (data_get($props['heroBanners'] ?? [], '0.mobile_image_width') ?: 640);
                $lcpMobileImageUrl = optimized_image_url((string) $firstMobileBanner, $lcpMobileWidth);
            }
            $sideBanner = data_get($props['heroSideBanner'] ?? null, 'image');
            if (!empty($sideBanner)) {
                $lcpSideImageUrl = optimized_image_url((string) $sideBanner, 600);
            }
        } elseif ($component === 'Storefront/Product') {
            $prod = $props['product'] ?? [];
            $prodDesc = trim(preg_replace('/\s+/', ' ', strip_tags((string) data_get($prod, 'short_description', ''))));
            if ($prodDesc !== '') {
                $metaDescription = \Illuminate\Support\Str::limit($prodDesc, 158, '...');
            } elseif (!empty(data_get($prod, 'name'))) {
                $metaDescription = \Illuminate\Support\Str::limit(data_get($prod, 'name') . ' — Buy online from ' . $siteName . ' with nationwide delivery.', 158, '...');
            }
            $firstProdImg = data_get($prod, 'images.0.path');
            if (!empty($firstProdImg)) {
                $lcpImageUrl = optimized_image_url((string) $firstProdImg, 800);
            }
        } elseif ($component === 'Storefront/Shop') {
            $catName = data_get($props, 'activeCategory.name');
            $pageTitleProp = data_get($props, 'pageTitle');
            $label = $catName ?: ($pageTitleProp ?: 'All Products');
            $metaDescription = \Illuminate\Support\Str::limit("Browse {$label} at {$siteName}. Great prices, genuine quality, and fast delivery across Bangladesh.", 158, '...');
        }

        if ($lcpImageUrl) {
            $lcpHost = strtolower((string) parse_url($lcpImageUrl, PHP_URL_HOST));
            $lcpCrossOrigin = $lcpHost !== '' && (
                $lcpHost === 'static-01.daraz.com.bd'
                || str_ends_with($lcpHost, '.slatic.net')
            );
        }

        $activeBrandColor = setting('admin_primary_color', '#f97316');
        $savedLinkColor = trim((string) setting('admin_link_color', ''));
        $accessibleAccent = "color-mix(in srgb, {$activeBrandColor} 64%, black)";
        $activeLinkColor = $savedLinkColor !== '' ? $savedLinkColor : $accessibleAccent;
        $savedHeaderNavBg = setting('header_nav_bg', '');
        $savedHeaderNavText = setting('header_nav_text', '');
        $savedHeaderNavHover = setting('header_nav_hover', '');

        $isHot = is_file(public_path('hot'));
        $isStorefront = str_starts_with($component, 'Storefront/');
        $cssEntry = $isStorefront ? 'resources/css/storefront.css' : 'resources/css/app.css';
        $inlineStorefrontCss = null;
        $pageModulePreloads = [];
        if (! $isHot && is_file(public_path('build/manifest.json'))) {
            static $viteManifest = null;
            if ($viteManifest === null) {
                $viteManifest = json_decode((string) file_get_contents(public_path('build/manifest.json')), true) ?: [];
            }
            if ($isStorefront && ! empty($viteManifest['resources/css/storefront.css']['file'])) {
                $cssPath = public_path('build/' . ltrim($viteManifest['resources/css/storefront.css']['file'], '/'));
                if (is_file($cssPath)) {
                    $inlineStorefrontCss = (string) file_get_contents($cssPath);
                }
            }
            if ($component !== '') {
                $appCoveredKeys = [];
                $collectApp = function (string $key) use (&$collectApp, &$appCoveredKeys, $viteManifest): void {
                    if (isset($appCoveredKeys[$key]) || ! isset($viteManifest[$key])) {
                        return;
                    }
                    $appCoveredKeys[$key] = true;
                    foreach ($viteManifest[$key]['imports'] ?? [] as $imp) {
                        $collectApp($imp);
                    }
                };
                $collectApp('resources/js/app.jsx');

                $entryKey = "resources/js/Pages/{$component}.jsx";
                $seenKeys = [];
                $collectImports = function (string $key) use (&$collectImports, &$pageModulePreloads, &$seenKeys, $appCoveredKeys, $viteManifest): void {
                    if (isset($seenKeys[$key]) || ! isset($viteManifest[$key])) {
                        return;
                    }
                    $seenKeys[$key] = true;
                    $item = $viteManifest[$key];
                    if (! isset($appCoveredKeys[$key]) && ! empty($item['file']) && str_ends_with($item['file'], '.js')) {
                        $pageModulePreloads[] = '/build/' . ltrim($item['file'], '/');
                    }
                    foreach ($item['imports'] ?? [] as $imp) {
                        $collectImports($imp);
                    }
                };
                $collectImports($entryKey);
                $pageModulePreloads = array_values(array_unique($pageModulePreloads));
            }
        }
    @endphp
    <title inertia>{{ $siteName }}</title>
    <meta name="description" content="{{ $metaDescription }}" />
    <meta name="site-name" content="{{ $siteName }}" />
    <link rel="icon" href="{{ favicon_url() }}" />
    @if(str_starts_with($component, 'Storefront/'))
    <link rel="preconnect" href="https://static-01.daraz.com.bd" crossorigin />
    @endif
    <link rel="preload" as="font" type="font/woff2" href="/fonts/inter-tight-latin.woff2" crossorigin />
    @if($lcpImageUrl)
        @if($lcpMobileImageUrl)
    <link rel="preload" as="image" href="{{ $lcpImageUrl }}" imagesrcset="{{ $lcpMobileImageUrl }} {{ $lcpMobileWidth }}w, {{ $lcpImageUrl }} 1000w" imagesizes="(max-width: 640px) calc(100vw - 24px), 860px" fetchpriority="high" @if($lcpCrossOrigin) crossorigin="anonymous" @endif />
        @else
    <link rel="preload" as="image" href="{{ $lcpImageUrl }}" fetchpriority="high" @if($lcpCrossOrigin) crossorigin="anonymous" @endif />
        @endif
    @endif
    @if($lcpSideImageUrl)
    <link rel="preload" as="image" href="{{ $lcpSideImageUrl }}" media="(min-width: 1024px)" />
    @endif
    @foreach($pageModulePreloads as $preloadHref)
    <link rel="modulepreload" href="{{ $preloadHref }}" />
    @endforeach
    <style id="theme-root-variables">
        :root {
            --brand-primary: {{ $activeBrandColor }};
            --brand-primary-hover: color-mix(in srgb, {{ $activeBrandColor }} 85%, black);
            --brand-primary-contrast: {{ $accessibleAccent }};
            --brand-primary-light: color-mix(in srgb, {{ $activeBrandColor }} 12%, white);
            --brand-primary-border: color-mix(in srgb, {{ $activeBrandColor }} 30%, white);
            --brand-primary-shadow: color-mix(in srgb, {{ $activeBrandColor }} 25%, transparent);
            --brand-primary-subtle: color-mix(in srgb, {{ $activeBrandColor }} 10%, transparent);
            --admin-primary: {{ $activeBrandColor }};
            --admin-primary-hover: color-mix(in srgb, {{ $activeBrandColor }} 85%, black);
            --admin-primary-light: color-mix(in srgb, {{ $activeBrandColor }} 12%, white);
            --admin-primary-border: color-mix(in srgb, {{ $activeBrandColor }} 30%, white);
            --admin-primary-shadow: color-mix(in srgb, {{ $activeBrandColor }} 25%, transparent);
            --brand-link: {{ $activeLinkColor }};
            --brand-link-hover: color-mix(in srgb, {{ $activeLinkColor }} 80%, black);
            --header-nav-bg: {{ $savedHeaderNavBg ?: '#0A2A22' }};
            --header-nav-text: {{ $savedHeaderNavText ?: '#ffffff' }};
            --header-nav-hover: {{ $savedHeaderNavHover ?: '#fbbf24' }};
        }
    </style>
    @include('partials.tracking-head')
    @if($isHot)
    @viteReactRefresh
    @endif
    @if($inlineStorefrontCss !== null)
    <style id="storefront-inline-css">{!! $inlineStorefrontCss !!}</style>
    @vite('resources/js/app.jsx')
    @else
    @vite([$cssEntry, 'resources/js/app.jsx'])
    @endif
    @inertiaHead
</head>
<body class="antialiased">
    @include('partials.tracking-body')
    @inertia
</body>
</html>
