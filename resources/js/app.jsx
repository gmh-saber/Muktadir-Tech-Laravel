import { createInertiaApp, router } from '@inertiajs/react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { trackPageView } from '@/lib/tracking';
import { generateThemePalette, applyAdminTheme, getLocalAdminTheme } from '@/lib/adminTheme';

// Apply stored or initial brand theme immediately
if (typeof window !== 'undefined') {
  const localTheme = getLocalAdminTheme();
  if (localTheme?.primary_color) {
    applyAdminTheme(generateThemePalette(localTheme.primary_color, localTheme.preset, localTheme.link_color));
  }
}

// Track SPA page views on every Inertia navigation and sync site name, meta description, & active theme
router.on('navigate', (event) => {
  trackPageView(event.detail.page.url);
  const props = event.detail?.page?.props;
  const currentSiteName = props?.app?.name;
  if (currentSiteName) {
    const meta = document.querySelector('meta[name="site-name"]');
    if (meta) meta.setAttribute('content', currentSiteName);
  }

  // Keep meta[name="description"] up to date across SPA transitions without duplicate tags
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta && props?.app?.meta_description) {
    const nextDesc = props?.product?.short_description
      ? String(props.product.short_description).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 160)
      : props?.activeCategory?.name
        ? `Shop ${props.activeCategory.name} at ${currentSiteName || 'our store'}. Fast delivery and cash on delivery across Bangladesh.`
        : props.app.meta_description;
    if (nextDesc) descMeta.setAttribute('content', nextDesc);
  }

  // Synchronize brand theme across Storefront, User Dashboard, and Admin
  const localTheme = getLocalAdminTheme();
  const serverBrand = props?.brand_theme || props?.admin_theme;
  const activeColor = localTheme?.primary_color || serverBrand?.primary_color;
  const activePreset = localTheme?.preset || serverBrand?.preset || 'custom';
  const activeLink = (localTheme && 'link_color' in localTheme) ? localTheme.link_color : serverBrand?.link_color;
  if (activeColor) {
    applyAdminTheme(generateThemePalette(activeColor, activePreset, activeLink));
  }
});

function getDynamicSiteName() {
  const meta = document.querySelector('meta[name="site-name"]');
  return meta?.getAttribute('content')?.trim() || '';
}

const pages = import.meta.glob('./Pages/**/*.jsx');

createInertiaApp({
    title: (title) => {
        const siteName = getDynamicSiteName() || 'Shop';
        const cleanTitle = (title || '').trim();
        if (!cleanTitle || cleanTitle.toLowerCase() === 'home') {
            return siteName;
        }
        return `${cleanTitle} — ${siteName}`;
    },
    resolve: (name) => {
        const loader = pages[`./Pages/${name}.jsx`];
        if (!loader) {
            throw new Error(`Inertia page not found: ./Pages/${name}.jsx`);
        }
        return loader();
    },
    setup({ el, App, props }) {
        if (el.hasAttribute('data-server-rendered') || el.innerHTML.trim() !== '') {
            hydrateRoot(el, <App {...props} />);
        } else {
            createRoot(el).render(<App {...props} />);
        }
    },
    progress: {
        color: '#f15a24',
    },
});
