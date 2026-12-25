import { KATALOG_ROBOTS } from '@/lib/dizin';

// page.js istemci bileşeni olduğu için metadata burada tanımlanır.
// Tek marka listeleri de bu sayfadır: /urunler?marka=...
export const metadata = { robots: KATALOG_ROBOTS };

export default function UrunlerLayout({ children }) {
  return children;
}
