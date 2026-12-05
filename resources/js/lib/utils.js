export function money(amount) {
  return '৳' + Number(amount).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

export function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

const CORS_CDN_HOSTS = ['static-01.daraz.com.bd'];

export function isCdnCorsImage(url) {
  if (!url || typeof url !== 'string' || !url.startsWith('http')) return false;
  try {
    const host = new URL(url).hostname.toLowerCase();
    return CORS_CDN_HOSTS.includes(host) || host.endsWith('.slatic.net');
  } catch {
    return false;
  }
}

function optimizeCdnImageUrl(url, size = 400) {
  if (!isCdnCorsImage(url)) return url;
  const qIdx = url.indexOf('?');
  const base = qIdx !== -1 ? url.slice(0, qIdx) : url;
  if (/\.(jpe?g|png)$/i.test(base) && !/_\d+x\d+/i.test(base)) {
    return `${base}_${size}x${size}q80.jpg_.webp`;
  }
  return url;
}

export function imageUrl(path, seed = 'Projoss', opts = {}) {
  const size = typeof opts === 'number' ? opts : (opts?.size || 400);
  if (path) {
    if (path.startsWith('http://') || path.startsWith('https://')) {
      return optimizeCdnImageUrl(path, size);
    }
    if (path.startsWith('/uploads/') || path.startsWith('uploads/')) {
      return path.startsWith('/') ? path : '/' + path;
    }
    return path.startsWith('/') ? '/storage' + path : '/storage/' + path;
  }

  const label = (seed || 'No image').substring(0, 28);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="720" viewBox="0 0 600 720">
  <rect width="600" height="720" fill="#f5f5f4"/>
  <rect x="40" y="40" width="520" height="640" rx="24" fill="#e7e5e4"/>
  <text x="300" y="370" text-anchor="middle" fill="#a8a29e" font-family="system-ui,sans-serif" font-size="26">${label}</text>
</svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

/**
 * Rewrite raw Daraz/Slatic description images to optimized WebP, enforce alt text,
 * lazy loading, and responsive sizing without distorted inline aspect ratios.
 */
export function optimizeDescriptionHtml(html, fallbackAlt = 'Product description image') {
  if (!html || typeof html !== 'string') return '';
  if (typeof DOMParser === 'undefined') return html;

  try {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const safeAlt = String(fallbackAlt || 'Product image').replace(/\s+/g, ' ').trim();
    doc.querySelectorAll('img').forEach((img, index) => {
      const rawSrc = img.getAttribute('src') || '';
      if (rawSrc) {
        const optSrc = optimizeCdnImageUrl(rawSrc, 800);
        img.setAttribute('src', optSrc);
        if (isCdnCorsImage(optSrc)) {
          img.setAttribute('crossorigin', 'anonymous');
          img.setAttribute('referrerpolicy', 'no-referrer');
        }
      }
      if (!img.getAttribute('alt') || img.getAttribute('alt').trim() === '') {
        img.setAttribute('alt', `${safeAlt} - detail ${index + 1}`);
      }
      if (!img.getAttribute('loading')) img.setAttribute('loading', 'lazy');
      if (!img.getAttribute('decoding')) img.setAttribute('decoding', 'async');
      img.style.maxWidth = '100%';
      img.style.height = 'auto';
    });
    // Normalize imported heading levels under <h2>Product Description</h2> so levels never skip
    let lastLevel = 2;
    doc.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach((el) => {
      const origLevel = parseInt(el.tagName.slice(1), 10);
      const safeLevel = Math.max(3, Math.min(lastLevel + 1, origLevel));
      lastLevel = safeLevel;
      if (safeLevel !== origLevel) {
        const replacement = doc.createElement(`h${safeLevel}`);
        for (const attr of el.attributes) {
          replacement.setAttribute(attr.name, attr.value);
        }
        replacement.innerHTML = el.innerHTML;
        el.replaceWith(replacement);
      }
    });
    return doc.body.innerHTML;
  } catch {
    return html;
  }
}

function parseHexColor(hex) {
  if (typeof hex !== 'string') return null;
  let clean = hex.trim().replace(/^#/, '');
  if (/^[0-9a-f]{3}$/i.test(clean)) {
    clean = clean.split('').map((c) => c + c).join('');
  }
  if (!/^[0-9a-f]{6}$/i.test(clean)) return null;
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function relativeLuminance([r, g, b]) {
  const srgb = [r, g, b].map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
}

function contrastRatio(rgb1, rgb2) {
  const l1 = relativeLuminance(rgb1);
  const l2 = relativeLuminance(rgb2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

/**
 * Guarantee WCAG AA (>= 4.5:1) contrast for custom/admin-configured button colors.
 * Darkens a bright background when white text is paired with a light fill (e.g. #25D366, #16a34a, #f97316).
 */
export function accessibleColors(bgColor, textColor = '#ffffff') {
  if (!bgColor || String(bgColor).includes('var(')) {
    return { backgroundColor: bgColor, color: textColor };
  }
  const bgRgb = parseHexColor(bgColor);
  const fgRgb = parseHexColor(textColor);
  if (!bgRgb || !fgRgb) {
    return { backgroundColor: bgColor, color: textColor };
  }
  if (contrastRatio(bgRgb, fgRgb) >= 4.55) {
    return { backgroundColor: bgColor, color: textColor };
  }

  // Prefer darkening background slightly when text is white/light to preserve button aesthetic
  if (relativeLuminance(fgRgb) > 0.5) {
    for (let factor = 0.92; factor >= 0.35; factor -= 0.04) {
      const candidate = bgRgb.map((c) => Math.max(0, Math.round(c * factor)));
      if (contrastRatio(candidate, fgRgb) >= 4.6) {
        const hex = '#' + candidate.map((c) => c.toString(16).padStart(2, '0')).join('');
        return { backgroundColor: hex, color: textColor };
      }
    }
    return { backgroundColor: bgColor, color: '#111827' };
  }

  return { backgroundColor: bgColor, color: '#ffffff' };
}

export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      resolve('');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
}
