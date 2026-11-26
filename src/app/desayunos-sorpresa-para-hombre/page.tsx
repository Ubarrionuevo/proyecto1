import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SeasonalLink from '@/components/SeasonalLink';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Breadcrumbs from '@/components/Breadcrumbs';
import Faq from '@/components/Faq';
import JsonLd, { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/components/JsonLd';
import StickerButton from '@/components/ui/StickerButton';
import { desayunos, getWhatsAppUrl, ramos } from '@/lib/products';
import { productPageById } from '@/lib/product-pages';
import { pageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';
import type { FaqItem } from '@/lib/faqs';

/* "Desayunos sorpresa para hombre" (~1.000 búsquedas/mes en AR sumando
   variantes, Ubersuggest nov 2026). Es el mismo desayuno de siempre: no
   inventar una versión "para hombre" con otro contenido. Lo que cambia es la
   taza personalizada, la nota y, si quiere, sumar el ramo futbolero (real). */

const path = '/desayunos-sorpresa-para-hombre';
const title = 'Desayunos Sorpresa para Hombre a Domicilio en Catamarca | LaPrincesaCta';
const description =
  'Desayuno sorpresa para tu novio, tu papá o un amigo en Catamarca: café o té, delicias, taza personalizada y nota a mano. Sumale el ramo futbolero. Foto de la entrega.';

const desayuno = desayunos[0];
const futbolero = ramos.find((r) => r.id === 'ramo-futbolero');

export const metadata: Metadata = pageMetadata({ title, description, path, image: desayuno.images[0] });

const crumbs = [
  { name: 'Inicio', path: '/' },
  { name: 'Desayunos sorpresa', path: '/desayunos-sorpresa-catamarca' },
  { name: 'Para hombre' },
];

const trae = ['Café o té', 'Delicias artesanales', 'Taza personalizada', 'Nota escrita a mano'];

const paraQuien = [
  { t: 'Para tu novio o tu marido', d: 'Un cumpleaños, un aniversario o un "porque sí" que llega a su puerta a la mañana.' },
  { t: 'Para tu papá o tu abuelo', d: 'Muchas veces lo que más valoran es que alguien se acordó. La nota va escrita a mano con tus palabras.' },
  { t: 'Para un amigo o tu hermano', d: 'Para el cumpleaños, un logro o para levantarle el ánimo en una semana difícil.' },
  { t: 'Para un compañero de trabajo', d: 'Un desayuno en la oficina para festejar o para despedir a alguien.' },
];

const faqs: FaqItem[] = [
  {
    q: '¿Hacen desayunos sorpresa para hombre en Catamarca?',
    a: `Sí. Es nuestro desayuno sorpresa de siempre, entregado a domicilio en ${siteConfig.city}: café o té, delicias artesanales, taza personalizada y una nota escrita a mano.`,
  },
  {
    q: '¿Qué le puedo sumar a un desayuno para hombre?',
    a: 'Muchos lo acompañan con el ramo futbolero, armado con los colores de su club y la camiseta adentro, o con un ramo de chocolates.',
  },
  {
    q: '¿Cómo personalizo la taza y la nota?',
    a: 'Nos contás por WhatsApp para quién es y qué querés que diga la nota, y coordinamos la taza personalizada.',
  },
  {
    q: '¿Se lo puedo mandar desde otra provincia o desde otro país?',
    a: `Sí. Lo pedís por WhatsApp, lo entregamos en ${siteConfig.city} y te mandamos foto o video de la entrega.`,
  },
  {
    q: '¿Cuánto sale?',
    a: 'Te pasamos el presupuesto por WhatsApp según la caja que elijas y lo que le quieras sumar.',
  },
  {
    q: '¿En qué horario atienden?',
    a: `${siteConfig.hours}, en hora de Argentina.`,
  },
];

const whatsapp = 'un desayuno sorpresa para un hombre';

export default function DesayunosHombrePage() {
  const madera = productPageById[desayuno.id];
  const futboleroPage = futbolero ? productPageById[futbolero.id] : undefined;

  return (
    <main className="min-h-dvh bg-paper text-ink">
      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs),
          serviceJsonLd({
            name: 'Desayunos sorpresa para hombre a domicilio en Catamarca',
            description,
            urlPath: path,
            serviceType: 'Desayunos sorpresa a domicilio',
            areaServed: { '@type': 'City', name: siteConfig.city },
          }),
          faqJsonLd(faqs),
        ]}
      />
      <Navbar />
      <Breadcrumbs items={crumbs} />

      <section className="max-w-3xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-14">
        <h1 className="display-lg text-ink text-balance">Desayunos sorpresa para hombre en Catamarca</h1>
        <div className="mt-6 space-y-5 text-base leading-relaxed text-ink-soft max-w-prose">
          <p className="text-ink">
            Un desayuno sorpresa para tu novio, tu papá, tu hermano o un amigo, entregado a domicilio
            en {siteConfig.city}. Llega armado en caja, con taza personalizada y una nota escrita a
            mano con tu mensaje.
          </p>
          <p>
            Es nuestro desayuno de siempre: lo que lo hace suyo es la taza, lo que escribís en la
            nota y lo que le quieras sumar. Si es fanático del fútbol, el ramo futbolero con los
            colores de su club y la camiseta adentro lo completa.
          </p>
        </div>

        <ul className="mt-6 flex flex-wrap gap-2">
          {trae.map((item) => (
            <li key={item} className="rounded-full bg-paper-card px-4 py-2 text-sm font-bold text-ink">
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <StickerButton href={getWhatsAppUrl(whatsapp)} variant="wa" size="lg" wrap className="w-full sm:w-auto">
            Quiero un desayuno para él
          </StickerButton>
        </div>

        <h2 className="display-md mt-14 text-ink text-balance">Para quién</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {paraQuien.map((item) => (
            <div key={item.t} className="rounded-3xl border border-rule bg-paper-card p-6">
              <h3 className="font-display text-xl font-semibold text-ink">{item.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.d}</p>
            </div>
          ))}
        </div>

        <h2 className="display-md mt-14 text-ink text-balance">El desayuno y lo que le podés sumar</h2>
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="min-w-0">
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-paper-deep">
              <Image
                src={desayuno.images[0].src}
                alt="Desayuno sorpresa en caja de madera para regalarle a un hombre en Catamarca"
                fill
                sizes="(max-width: 640px) 50vw, 360px"
                className="object-cover"
              />
            </div>
            <h3 className="mt-3 font-display text-lg text-ink">Desayuno sorpresa</h3>
            <p className="mt-1 text-sm leading-snug text-ink-soft">{desayuno.description}</p>
            <Link href={madera.urlPath} className="mt-2 inline-block text-sm link-underline font-bold text-ink">
              Ver el desayuno
            </Link>
          </div>
          {futbolero && futboleroPage && (
            <div className="min-w-0">
              <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-paper-deep">
                <Image
                  src={futbolero.images[0].src}
                  alt={futbolero.images[0].alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 360px"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-3 font-display text-lg text-ink">Ramo futbolero</h3>
              <p className="mt-1 text-sm leading-snug text-ink-soft">{futbolero.description}</p>
              <Link href={futboleroPage.urlPath} className="mt-2 inline-block text-sm link-underline font-bold text-ink">
                Ver el ramo futbolero
              </Link>
            </div>
          )}
        </div>

        <h2 className="display-md mt-14 text-ink text-balance">Más ideas</h2>
        <p className="mt-4 text-base leading-relaxed text-ink-soft max-w-prose">
          Si todavía no te decidiste, mirá{' '}
          <Link href="/guias-de-regalo/que-regalarle-a-un-hombre" className="link-underline font-bold text-ink">
            qué regalarle a un hombre
          </Link>{' '}
          o{' '}
          <Link href="/guias-de-regalo/que-regalarle-a-mi-novio" className="link-underline font-bold text-ink">
            qué regalarle a tu novio
          </Link>
          . Todos los desayunos están en{' '}
          <Link href="/desayunos-sorpresa-catamarca" className="link-underline font-bold text-ink">
            desayunos sorpresa en Catamarca
          </Link>
          , y si no está a la mañana, hacemos{' '}
          <Link href="/meriendas-sorpresa-catamarca" className="link-underline font-bold text-ink">
            meriendas sorpresa
          </Link>
          .
        </p>

        <h2 className="display-md mt-14 text-ink text-balance">¿Vivís lejos?</h2>
        <p className="mt-4 text-base leading-relaxed text-ink-soft max-w-prose">
          Lo pedís desde cualquier provincia o país y te mandamos la foto de la entrega. Mirá cómo{' '}
          <Link href="/enviar-regalo-a-catamarca" className="link-underline font-bold text-ink">
            enviar un regalo a Catamarca
          </Link>
          .
        </p>

        <SeasonalLink className="mt-8" />

        <div className="mt-8">
          <StickerButton href={getWhatsAppUrl(whatsapp)} variant="wa" size="lg" wrap className="w-full sm:w-auto">
            Quiero un desayuno para él
          </StickerButton>
        </div>
      </section>

      <Faq items={faqs} label="Dudas sobre el desayuno para él" title="Preguntas frecuentes." />
      <Footer />
      <FloatingWhatsApp topic={whatsapp} />
    </main>
  );
}
