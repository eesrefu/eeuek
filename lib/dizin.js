// Katalog sayfaları arama motoru dizininde mi? Tek ayar: KATALOG_DIZINDE.
//   0 → katalog "noindex, follow" döner ve sitemap.xml'e yazılmaz
//   1 → katalog dizine açılır, sitemap.xml'e geri girer
// Varsayılan değer next.config.mjs içindedir ve build sırasında koda gömülür;
// değişiklik yeni bir deploy ile yayına çıkar.
// robots.txt'ye Disallow YAZILMAZ: Google sayfayı tarayamazsa noindex'i göremez.
export const KATALOG_DIZINDE = process.env.KATALOG_DIZINDE === '1';

// Katalog sayfalarının metadata.robots değeri (ürün, kategori, marka, liste).
export const KATALOG_ROBOTS = { index: KATALOG_DIZINDE, follow: true };
