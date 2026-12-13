import type { Metadata } from 'next';
import ProductDetail from '@/components/ProductDetail';
import { productPages } from '@/lib/product-pages';
import { pageMetadata } from '@/lib/seo';

const data = productPages['caja-con-ventana-y-ferrero'];

export const metadata: Metadata = pageMetadata({
  title: 'Caja de Chocolates con Ferrero Rocher en Catamarca | LaPrincesaCta',
  description:
    'Caja blanca con ventana, Ferrero Rocher, chocolates, moño y tarjeta con tu mensaje. A domicilio en Catamarca. Pedí por WhatsApp, también desde lejos.',
  path: data.urlPath,
  image: data.product.images[0],
});

export default function Page() {
  return <ProductDetail data={data} />;
}
