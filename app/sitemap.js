import { POPULAR } from '@/lib/popular';
import { POSTS } from '@/lib/blog';
// "ana-kategori/alt-kategori/slug" biçiminde SEO uyumlu ürün yolları
// (scripts/build-catalog.mjs üretir).
import PRODUCT_PATHS from '@/lib/catalog-slugs.json';
import CATEGORY_SLUGS from '@/lib/category-slugs.json';
import { caturl } from '@/lib/purl';
import { recentSlugs } from '@/lib/store';
import { KATALOG_DIZINDE } from '@/lib/dizin';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://klimasun.vercel.app';

const STATIC_PATHS = [
  ['/', 1, 'daily'],
  ['/urunler', 0.9, 'daily'],
  ['/kategoriler', 0.8, 'weekly'],
  ['/markalar', 0.8, 'weekly'],
  ['/cozumler', 0.7, 'monthly'],
  ['/blog', 0.7, 'weekly'],
  ['/iletisim', 0.6, 'monthly'],
  ['/asistan', 0.6, 'weekly'],
];

// Katalog dizin dışıyken sitemap'e yazılmayan sabit sayfalar (bkz. lib/dizin.js).
const KATALOG_PATHS = new Set(['/urunler', '/kategoriler', '/markalar']);

export default async function sitemap() {
  const now = new Date();

  const entries = STATIC_PATHS.filter(
    ([path]) => KATALOG_DIZINDE || !KATALOG_PATHS.has(path)
  ).map(([path, priority, changeFrequency]) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));

  for (const slug of KATALOG_DIZINDE ? CATEGORY_SLUGS : []) {
    entries.push({
      url: `${SITE_URL}${caturl(slug)}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
    });
  }

  for (const productPath of KATALOG_DIZINDE ? PRODUCT_PATHS : []) {
    entries.push({
      url: `${SITE_URL}/urun/${productPath}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.6,
    });
  }

  for (const p of POSTS) {
    entries.push({
      url: `${SITE_URL}/blog/${p.s}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
    });
  }

  const slugs = new Set(POPULAR.map((p) => p.slug));
  try {
    for (const s of await recentSlugs(200)) slugs.add(s);
  } catch {
    // KV yoksa yalnızca popüler sorular listelenir.
  }
  for (const slug of slugs) {
    entries.push({
      url: `${SITE_URL}/soru/${slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.5,
    });
  }

  return entries;
}
