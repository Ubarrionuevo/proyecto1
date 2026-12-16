import type { Metadata } from 'next';
import ProductDetail from '@/components/ProductDetail';
import { productPages } from '@/lib/product-pages';
import { pageMetadata } from '@/lib/seo';

const data = productPages['ramo-en-cono-con-corazones'];

export const metadata: Metadata = pageMetadata({
  title: 'Ramo de Golosinas en Cono con Corazones en Catamarca',
  description:
    'Ramo de golosinas en cono rosa con corazones, globo de corazón y tarjeta. A domicilio en Catamarca. Pedí por WhatsApp, también desde lejos.',
  path: data.urlPath,
  image: data.product.images[0],
});

export default function Page() {
  return <ProductDetail data={data} />;
}
