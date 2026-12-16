import Link from 'next/link';
import SeasonalLink from '@/components/SeasonalLink';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd, {
  breadcrumbJsonLd,
  faqJsonLd,
  videoJsonLd,
} from '@/components/JsonLd';
import Faq from '@/components/Faq';
import FarAwayLine from '@/components/FarAwayLine';
import Image from 'next/image';
import StickyOrderBar from '@/components/StickyOrderBar';
import StickerButton from '@/components/ui/StickerButton';
import { getWhatsAppUrl, isFeminineProduct, productTopic, type Product } from '@/lib/products';
import { productFaqs } from '@/lib/faqs';
import { siteConfig } from '@/lib/site';
import { ArrowIcon } from '@/components/Icons';

export type ProductPageData = {
  product: Product;
  seoName: string;
  categoryName: string;
  categoryPath: string;
  urlPath: string;
  related: { name: string; price: string; href: string }[];
  forWhom: string;
  occasions: string;
};

/* Ficha de producto: H1 único, galería con las fotos reales del producto,
   qué incluye según el texto actual, CTA a WhatsApp, relacionados y
   breadcrumbs. Los precios solo se muestran si siteConfig.showPrices.
   Sin inventar medidas, sabores ni contenido. */
export default function ProductDetail({ data }: { data: ProductPageData }) {
  const { product, seoName, categoryName, categoryPath, related, forWhom, occasions } = data;
  const orderLabel = `Quiero ${isFeminineProduct(product.name) ? 'esta' : 'este'} ${product.name.toLowerCase()}`;
  const crumbs = [
    { name: 'Inicio', path: '/' },
    { name: categoryName, path: categoryPath },
    { name: product.name },
  ];
  const faqs = productFaqs[product.id] ?? [];
  const singlePhoto = product.images.length + (product.video ? 1 : 0) === 1;

  return (
    <main className="min-h-dvh bg-paper text-ink">
      <JsonLd
        data={[
          /* Sin schema Product: Google lo exige con precio, reseñas o
             calificación, y la web no publica precios (daba error en GSC). */
          breadcrumbJsonLd(crumbs),
          ...(faqs.length ? [faqJsonLd(faqs)] : []),
          ...(product.video && product.videoMeta
            ? [
                videoJsonLd({
                  name: `${seoName} en video`,
                  description: product.description,
                  thumbnail: product.images[0].src,
                  contentPath: product.video,
                  ...product.videoMeta,
                }),
              ]
            : []),
        ]}
      />
      <Navbar />
      <Breadcrumbs items={crumbs} />

      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-5 sm:pt-10 pb-14">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <h1 className="display-md text-ink text-balance max-w-2xl">
            {seoName} a domicilio en Catamarca
          </h1>
          {siteConfig.showPrices && (
            <p className="font-display text-3xl sm:text-4xl font-semibold text-berry leading-none shrink-0">
              {product.price}
            </p>
          )}
        </div>
        {product.tag && <p className="label text-berry mt-2">{product.tag}</p>}

        {/* Una sola foto: va centrada. Con más, galería: en el celular es una fila que se desliza con el dedo; desde
            tablet, una grilla. Fotos reales del producto. */}
        <ul
          className={
            singlePhoto
              ? 'mt-5 flex justify-center'
              : '-mx-5 mt-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 pr-8 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 lg:grid-cols-4 sm:gap-6 sm:overflow-visible sm:px-0 sm:pr-0'
          }
        >
          {product.images.map((image, i) => (
            <li
              key={image.src}
              className={`brut-sm relative aspect-[4/5] overflow-hidden rounded-xl bg-paper-deep ${
                singlePhoto ? 'w-full max-w-sm' : 'w-[82%] shrink-0 snap-start sm:w-auto'
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                preload={i === 0}
                sizes="(max-width: 640px) 82vw, (max-width: 1024px) 33vw, 280px"
                className="object-cover"
              />
            </li>
          ))}
          {product.video && (
            <li className="brut-sm relative aspect-[4/5] w-[82%] shrink-0 snap-start overflow-hidden rounded-xl bg-paper-deep sm:w-auto">
              <video
                src={product.video}
                className="h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                poster={product.images[0].src}
              />
            </li>
          )}
        </ul>
        {product.images.length + (product.video ? 1 : 0) > 1 && (
          <p className="mt-2 text-xs font-bold text-ink-soft sm:hidden">
            Deslizá para ver más fotos →
          </p>
        )}

        <div className="mt-6 sm:mt-10 grid lg:grid-cols-12 gap-x-8 gap-y-8">
          <div className="lg:col-span-7 lg:order-1">
            <h2 className="display-md text-ink">Qué incluye</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              {product.description}
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              {product.detail}
            </p>
            <h2 className="display-md mt-10 text-ink">Para quién es</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">{forWhom}</p>
            <h2 className="display-md mt-10 text-ink">Para qué ocasiones</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">{occasions}</p>
            <FarAwayLine className="mt-8" />
          </div>
          {/* El pedido va antes del texto en el celular (order) y a la derecha en escritorio. */}
          <div id="pedir" className="lg:col-span-5 lg:order-2 order-first">
            <div className="brut rounded-xl bg-paper-card p-5 sm:p-8 lg:sticky lg:top-28">
              {siteConfig.showPrices && (
                <>
                  <p className="font-display text-3xl font-semibold text-berry leading-none">
                    {product.price}
                  </p>
                  <p className="label mt-2">Precio de lista</p>
                </>
              )}
              <StickerButton
                href={getWhatsAppUrl(productTopic(product.name))}
                size="lg"
                wrap
                className={`${siteConfig.showPrices ? 'mt-5' : ''} w-full`}
              >
                {orderLabel}
              </StickerButton>
              <p className="mt-4 text-[13px] leading-relaxed text-ink-soft">
                {!siteConfig.showPrices && 'Consultá el precio por WhatsApp. '}
                Se paga por transferencia (desde el exterior, también con Prex) y se entrega a
                domicilio en San Fernando del Valle de Catamarca.
              </p>
            </div>
          </div>
        </div>

        <h2 className="display-md mt-16 text-ink">También te puede gustar</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {related.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group brut-sm brut-press rounded-xl bg-paper-card p-5"
            >
              <span className="font-display text-xl font-semibold text-ink flex items-center gap-2">
                {item.name}
                <ArrowIcon className="w-4 h-4 text-berry transition-transform duration-200 group-hover:translate-x-1" />
              </span>
              {siteConfig.showPrices && (
                <span className="font-display text-2xl font-semibold text-berry mt-1 block">
                  {item.price}
                </span>
              )}
            </Link>
          ))}
        </div>
        <p className="mt-6 text-sm text-ink-soft">
          Mirá todos los{' '}
          <Link href={categoryPath} className="link-underline font-bold text-ink">
            {categoryName.toLowerCase()} a domicilio en Catamarca
          </Link>{' '}
          o el{' '}
          <Link href="/catalogo" className="link-underline font-bold text-ink">
            catálogo completo
          </Link>
          .
        </p>
        <SeasonalLink className="mt-3" />
      </section>

      {faqs.length > 0 && (
        <Faq
          items={faqs}
          label={`Dudas sobre ${product.name.toLowerCase()}`}
          title="Preguntas antes de pedir."
        />
      )}

      <Footer />
      {/* Celular: barra fija para pedir. Desde tablet: el botón flotante de siempre. */}
      <StickyOrderBar href={getWhatsAppUrl(productTopic(product.name))} label={orderLabel} />
      <div className="hidden sm:block">
        <FloatingWhatsApp topic={productTopic(product.name)} />
      </div>
    </main>
  );
}
