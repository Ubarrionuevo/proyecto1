import type { Metadata } from 'next';
import ProductDetail from '@/components/ProductDetail';
import { productPages } from '@/lib/product-pages';
import { pageMetadata } from '@/lib/seo';

const data = productPages['ramo-para-egresados'];

export const metadata: Metadata = pageMetadata({
  title: 'Ramo para Egresados en Catamarca: Golosinas y Tarjeta | LaPrincesaCta',
  description:
    'Ramo de golosinas para egresados con tarjeta Felicidades Egresado/a, o cono con peluche y birrete. A domicilio en Catamarca. Pedí por WhatsApp.',
  path: data.urlPath,
  image: data.product.images[0],
});

export default function Page() {
  return <ProductDetail data={data} />;
}
