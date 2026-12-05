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
        $lcpCrossOrigin = false;

        if ($component === 'Storefront/Home') {
            $firstBanner = $props['heroBanners'][0]['image'] ?? null;
            if (is_array($props['heroBanners'] ?? null) && empty($firstBanner) && isset($props['heroBanners'][0])) {
                $firstBanner = data_get($props['heroBanners'], '0.image');
            }
            if (!empty($firstBanner)) {
                $lcpImageUrl = optimized_image_url((string) $firstBanner, 1200);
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

        $pageModulePreloads = [];
        if ($component !== '' && ! is_file(public_path('hot')) && is_file(public_path('build/manifest.json'))) {
            static $viteManifest = null;
            if ($viteManifest === null) {
                $viteManifest = json_decode((string) file_get_contents(public_path('build/manifest.json')), true) ?: [];
            }
            $entryKey = "resources/js/Pages/{$component}.jsx";
            $seenKeys = [];
            $collectImports = function (string $key) use (&$collectImports, &$pageModulePreloads, &$seenKeys, $viteManifest): void {
                if (isset($seenKeys[$key]) || ! isset($viteManifest[$key])) {
                    return;
                }
                $seenKeys[$key] = true;
                $item = $viteManifest[$key];
                if (! empty($item['file']) && str_ends_with($item['file'], '.js')) {
                    $pageModulePreloads[] = asset('build/' . ltrim($item['file'], '/'));
                }
                foreach ($item['imports'] ?? [] as $imp) {
                    $collectImports($imp);
                }
            };
            $collectImports($entryKey);
            $pageModulePreloads = array_values(array_unique($pageModulePreloads));
        }
    @endphp
    <title inertia>{{ $siteName }}</title>
    <meta name="description" content="{{ $metaDescription }}" />
    <meta name="site-name" content="{{ $siteName }}" />
    <link rel="icon" href="{{ favicon_url() }}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    @if(str_starts_with($component, 'Storefront/'))
    <link rel="preconnect" href="https://static-01.daraz.com.bd" crossorigin />
    @endif
    @foreach($pageModulePreloads as $preloadHref)
    <link rel="modulepreload" href="{{ $preloadHref }}" />
    @endforeach
    @if($lcpImageUrl)
    <link rel="preload" as="image" href="{{ $lcpImageUrl }}" fetchpriority="high" @if($lcpCrossOrigin) crossorigin="anonymous" @endif />
    @endif
    <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&display=swap" />
    <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&display=swap" rel="stylesheet" media="print" onload="this.media='all'" />
    <noscript><link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&display=swap" rel="stylesheet" /></noscript>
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
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
    @inertiaHead
</head>
<body class="antialiased">
    @include('partials.tracking-body')
    @inertia
</body>
</html>
