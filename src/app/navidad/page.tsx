import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd, { breadcrumbJsonLd, faqJsonLd } from '@/components/JsonLd';
import Faq from '@/components/Faq';
import ProductGrid from '@/components/ProductGrid';
import StickerButton from '@/components/ui/StickerButton';
import DeliveredPhotos from '@/components/DeliveredPhotos';
import { ArrowIcon } from '@/components/Icons';
import { clientPhotos, getWhatsAppUrl } from '@/lib/products';
import { navidadFaqs } from '@/lib/faqs';
import { pageMetadata } from '@/lib/seo';
import { countryLinks, originLinks, siteConfig } from '@/lib/site';

/* La página está abierta hasta el 24/12 a las 20 h, cuando se cierran los
   pedidos (pedido del dueño, 22/12/2026). Después vuelve sola al cartel de
   "Próximamente", con el contenido nublado detrás. Para el año que viene,
   cambiar `cierre`.

   Evergreen: sin año en la URL, el H1 ni el texto, para reutilizarla cada año.
   Confirmado por el dueño (13/12/2026): se trabaja hasta el 24 de diciembre a
   las 20 h; el 25 no se toman pedidos ni se entrega. */

const cierre = Date.parse('2026-12-24T20:00:00-03:00');
const estaAbierta = () => Date.now() < cierre;

/* Se regenera cada 5 minutos para que el cierre se aplique sin publicar. */
export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  /* ≤60 caracteres para que Google no corte el título. */
  title: 'Regalos de Navidad a Domicilio en Catamarca | LaPrincesaCta',
  description:
    'Regalos de Navidad para hombre, mujer y mamá a domicilio en Catamarca: desayunos sorpresa, ramos de golosinas y chocolates. Pedidos hasta el 24/12, con foto de la entrega.',
  path: '/navidad',
});

/* Guía rápida: cada idea enlaza a la ficha real del producto. */
const ideas = [
  {
    para: 'Para la familia',
    texto: 'Un desayuno sorpresa para compartir en familia en estas fiestas.',
    links: [
      { href: '/desayunos/caja-de-madera', name: 'Desayuno en caja de madera' },
      { href: '/desayunos/caja-de-carton', name: 'Desayuno en caja de cartón' },
    ],
  },
  {
    para: 'Para una amiga o compañera',
    texto: 'Un ramo de golosinas o de chocolates para cerrar el año con un gracias.',
    links: [
      { href: '/ramos/ramo-comun', name: 'Ramo común de golosinas' },
      { href: '/ramos/ramo-de-chocolates', name: 'Ramo de chocolates' },
    ],
  },
  {
    para: 'Para tu pareja',
    texto: 'Chocolates en una caja con forma de corazón, con moño y tarjeta para tu mensaje.',
    links: [
      { href: '/cajas/caja-ventana-corazon', name: 'Caja de ventana de corazón' },
      { href: '/cajas/corazon-transparente', name: 'Corazón transparente' },
    ],
  },
  {
    para: 'Para los más chicos',
    texto: 'Golosinas con un peluche en el centro, o el ramo futbolero con camiseta y escudos.',
    links: [
      { href: '/ramos/ramo-de-peluche', name: 'Ramo de peluche' },
      { href: '/ramos/ramo-futbolero', name: 'Ramo futbolero' },
    ],
  },
];

/* Búsquedas con volumen (Ubersuggest, AR, nov 2026): "regalos de navidad para
   hombre" 320/mes, "para una mujer" 210, "para mamá" 20. Solo productos reales. */
const paraQuien = [
  {
    t: 'Regalos de Navidad para hombre',
    d: 'Para tu papá, tu novio, tu hermano o un amigo: el ramo futbolero con camiseta y escudos de su equipo, un ramo de chocolates o un desayuno sorpresa para el 24 a la mañana.',
    links: [
      { href: '/ramos/ramo-futbolero', name: 'Ramo futbolero' },
      { href: '/desayunos-sorpresa-para-hombre', name: 'Desayuno sorpresa para hombre' },
      { href: '/guias-de-regalo/que-regalarle-a-un-hombre', name: 'Más ideas para un hombre' },
    ],
  },
  {
    t: 'Regalos de Navidad para mujer',
    d: 'Para tu novia, tu hermana o una amiga: un ramo de golosinas, una caja con chocolates en forma de corazón o un desayuno sorpresa con taza personalizada.',
    links: [
      { href: '/ramos/ramo-comun', name: 'Ramo de golosinas' },
      { href: '/cajas/caja-ventana-corazon', name: 'Caja de ventana de corazón' },
      { href: '/guias-de-regalo/que-regalarle-a-una-amiga', name: 'Más ideas para una amiga' },
    ],
  },
  {
    t: 'Regalos de Navidad para mamá',
    d: 'Un desayuno sorpresa para que el 24 arranque sin cocinar, con tu saludo escrito a mano en la nota. Si no llegás a la mesa, te mandamos la foto de la entrega.',
    links: [
      { href: '/desayunos/caja-de-madera', name: 'Desayuno en caja de madera' },
      { href: '/ramos/ramo-de-chocolates', name: 'Ramo de chocolates' },
      { href: '/guias-de-regalo/que-regalarle-a-mama', name: 'Más ideas para mamá' },
    ],
  },
];

const crumbs = [
  { name: 'Inicio', path: '/' },
  { name: 'Navidad' },
];

/* Fin de año: cada idea enlaza a una guía o página propia. */
const finDeAnio = [
  {
    t: 'Para el amigo invisible',
    d: 'Un ramo de golosinas o de chocolates que llega a la puerta de quien te tocó.',
    href: '/guias-de-regalo/que-regalar-para-el-amigo-invisible',
    link: 'Ideas para el amigo invisible',
  },
  {
    t: 'Para la seño o el profe',
    d: 'Un gracias de fin de año de parte de toda la familia o de todo el grado.',
    href: '/guias-de-regalo/regalo-de-fin-de-ano-para-la-seno',
    link: 'Ideas para la seño o el profe',
  },
  {
    t: 'El desayuno del 24',
    d: 'Para arrancar la víspera de Navidad con un desayuno sorpresa y tu saludo en la nota.',
    href: '/desayunos-sorpresa-catamarca',
    link: 'Desayunos sorpresa en Catamarca',
  },
  {
    t: 'Para tu equipo o tus clientes',
    d: 'Propuestas con los mismos desayunos y ramos para cerrar el año.',
    href: '/regalos-empresariales',
    link: 'Regalos empresariales de fin de año',
  },
];

/* Ejemplos propios para la tarjeta (no copiados). */
const mensajes = [
  '“Este año no llego a la mesa, pero quería estar en el desayuno. ¡Feliz Navidad!”',
  '“Gracias por bancarme todo el año. Que estas fiestas sean tan lindas como vos.”',
  '“Para que arranques la Navidad con algo dulce. Te quiero mucho.”',
  '“Feliz Navidad, ma. El abrazo te lo debo; esto va en su lugar.”',
];

/* Copos de nieve: posiciones fijas (no aleatorias) para que el HTML del
   servidor y el del navegador coincidan. */
const copos = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37) % 100,
  top: (i * 53) % 100,
  size: 4 + ((i * 7) % 6),
  delay: -((i * 1.3) % 9),
  dur: 7 + ((i * 5) % 6),
}));

function Nieve() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {copos.map((c, i) => (
        <span
          key={i}
          className="copo absolute rounded-full bg-white"
          style={{
            left: `${c.left}%`,
            top: `${c.top - 10}%`,
            width: c.size,
            height: c.size,
            animationDelay: `${c.delay}s`,
            animationDuration: `${c.dur}s`,
          }}
        />
      ))}
    </div>
  );
}

function Luces() {
  return (
    <div aria-hidden className="absolute inset-x-6 top-4 flex justify-between">
      {['#e63946', '#ffe27a', '#ffffff', '#e63946', '#ffe27a', '#ffffff', '#e63946'].map((c, i) => (
        <span
          key={i}
          className="luz h-3.5 w-3.5 rounded-full border border-plum"
          style={{ background: c, animationDelay: `${i * 0.25}s` }}
        />
      ))}
    </div>
  );
}

function ComingSoon() {
  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      <div className="sticky top-[18vh] flex justify-center px-5 pt-10">
        <div className="pointer-events-auto relative w-full max-w-md rounded-3xl border-2 border-plum bg-[#0f5a3a] px-6 pb-8 pt-14 text-center text-white shadow-[8px_8px_0_#2b1530]">
          <Luces />
          <p className="inline-block -rotate-2 rounded-full border-2 border-plum bg-[#e63946] px-4 py-1.5 font-display text-sm font-bold uppercase tracking-wide">
            Navidad en LaPrincesaCta
          </p>
          <p className="mt-4 font-display text-5xl font-extrabold leading-none tracking-tight sm:text-6xl">
            Próxi&shy;mamente
          </p>
          <p className="mx-auto mt-4 max-w-xs text-base leading-snug text-white/90">
            Estamos preparando los regalos de Navidad. Atentos a nuestro Instagram para enterarte
            primero.
          </p>
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="brut-press mt-6 inline-flex min-h-12 items-center justify-center rounded-xl border-2 border-plum bg-lemon px-6 text-lg font-bold text-plum shadow-[4px_4px_0_#2b1530]"
          >
            @laprincesa.cta
          </a>
          <p className="mt-5 text-sm text-white/80">
            Mientras tanto, mirá el{' '}
            <Link href="/catalogo" className="font-bold text-white underline underline-offset-2">
              catálogo
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

export default function NavidadPage() {
  const abierta = estaAbierta();
  return (
    <main className="min-h-dvh bg-paper text-ink">
      <JsonLd data={[breadcrumbJsonLd(crumbs), faqJsonLd(navidadFaqs)]} />
      <Navbar />
      <div className="relative">
        {!abierta && <ComingSoon />}
        {/* Cerrada: contenido nublado detrás del cartel, no se puede tocar ni enfocar. */}
        <div
          inert={!abierta}
          className={abierta ? undefined : 'pointer-events-none select-none opacity-60 blur-[7px]'}
        >
      <Breadcrumbs items={crumbs} />

      <section className="relative mt-4 overflow-hidden bg-[#0f5a3a] bg-[radial-gradient(circle_at_20%_10%,#1d7a50_0,transparent_45%),radial-gradient(circle_at_85%_90%,#7a1020_0,transparent_45%)] text-white">
        <Nieve />
        <Luces />
        <div className="relative mx-auto max-w-3xl px-5 pb-12 pt-16 sm:px-8 sm:pb-16 sm:pt-20">
          <p className="inline-block -rotate-2 rounded-full border-2 border-plum bg-[#e63946] px-4 py-1.5 font-display text-sm font-bold">
            Pedidos hasta el 24/12 a las 20 h
          </p>
          <h1 className="display-lg mt-5 text-balance text-white">
            Regalos de Navidad a domicilio en Catamarca
          </h1>
          <div className="mt-7">
            <StickerButton
              href={getWhatsAppUrl('un regalo de Navidad')}
              size="lg"
              className="!bg-lemon !text-plum"
            >
              Quiero un regalo de Navidad
            </StickerButton>
          </div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-14">
        <div className="space-y-5 text-base leading-relaxed text-ink-soft max-w-prose">
          <p className="text-ink">
            Desayunos sorpresa, ramos de golosinas y cajas con chocolates para regalar en Navidad,
            entregados a domicilio en {siteConfig.city}. Se piden por WhatsApp al{' '}
            {siteConfig.phoneDisplay}, {siteConfig.hoursCopy}.
          </p>
          <p>
            Diciembre pasa rápido y siempre hay alguien a quien te gustaría saludar con algo más
            que un mensaje. Un desayuno sorpresa o un ramo de golosinas son regalos que no hay que
            envolver ni salir a buscar entre el calor y las colas: los armamos nosotras y los
            llevamos hasta la puerta en San Fernando del Valle de Catamarca.
          </p>
          <p>
            Sirven para la familia, para esa amiga que te bancó todo el año o para arrancar la
            Nochebuena con un desayuno distinto. Nos decís para quién es y el mensaje de la nota,
            y del resto nos ocupamos.
          </p>
          <p>
            Tomamos pedidos hasta el 24 de diciembre: ese día trabajamos hasta las 20 h y el 25
            no hacemos entregas. Los últimos días son los de más pedidos, así que escribinos con
            tiempo y reservá el día y el horario que necesitás.
          </p>
        </div>

        <h2 className="display-md mt-14 text-ink">Qué regalar en Navidad según para quién</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {ideas.map((idea) => (
            <div key={idea.para} className="rounded-3xl border border-rule bg-paper-card p-6">
              <h3 className="font-display text-xl font-semibold text-ink">{idea.para}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{idea.texto}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {idea.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-2 font-bold text-ink link-underline"
                    >
                      {link.name}
                      <ArrowIcon className="w-3.5 h-3.5 text-berry transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h2 className="display-md mt-14 text-ink text-balance">
          Regalos de Navidad para hombre, para mujer y para mamá
        </h2>
        <div className="mt-6 grid gap-4">
          {paraQuien.map((idea) => (
            <div key={idea.t} className="rounded-3xl border border-rule bg-paper-card p-6">
              <h3 className="font-display text-xl font-semibold text-ink">{idea.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{idea.d}</p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {idea.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-2 font-bold text-ink link-underline"
                    >
                      {link.name}
                      <ArrowIcon className="w-3.5 h-3.5 text-berry transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h2 className="display-md mt-14 text-ink">Fechas clave de diciembre</h2>
        <ul className="mt-4 space-y-2 list-disc pl-5 text-base leading-relaxed text-ink-soft max-w-prose marker:text-berry">
          <li>
            <strong className="font-bold text-ink">24 de diciembre:</strong> entregamos hasta las
            20 h. El 25 no hacemos entregas.
          </li>
          <li>
            <strong className="font-bold text-ink">Último momento para pedir:</strong> el 24 de
            diciembre, hasta las 20 h.
          </li>
          <li>
            <strong className="font-bold text-ink">Reservá con tiempo:</strong> los días antes de
            Navidad son los de más pedidos.
          </li>
          <li>
            <strong className="font-bold text-ink">El resto de diciembre:</strong>{' '}
            {siteConfig.hours.toLowerCase()}.
          </li>
        </ul>

        <h2 className="display-md mt-14 text-ink">Más regalos de fin de año</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {finDeAnio.map((idea) => (
            <div key={idea.t} className="rounded-3xl border border-rule bg-paper-card p-6">
              <h3 className="font-display text-xl font-semibold text-ink">{idea.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{idea.d}</p>
              <Link
                href={idea.href}
                className="group mt-4 inline-flex items-center gap-2 text-sm font-bold text-ink link-underline"
              >
                {idea.link}
                <ArrowIcon className="w-3.5 h-3.5 text-berry transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          ))}
        </div>

        <h2 className="display-md mt-14 text-ink">Qué escribir en la tarjeta de Navidad</h2>
        <p className="mt-4 text-base leading-relaxed text-ink-soft max-w-prose">
          Los desayunos traen una nota escrita a mano y las cajas de corazón llevan tarjeta. Si no
          sabés qué poner, tomá una de estas ideas y cambiala a tu manera:
        </p>
        <ul className="mt-4 space-y-3 text-base leading-relaxed text-ink max-w-prose">
          {mensajes.map((m) => (
            <li key={m} className="border-l-2 border-butter pl-4 quote">
              {m}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-ink-soft max-w-prose">
          Más ejemplos en{' '}
          <Link href="/guias-de-regalo/que-escribir-en-la-tarjeta" className="link-underline font-bold text-ink">
            qué escribir en la tarjeta de un regalo
          </Link>
          .
        </p>

        <h2 className="display-md mt-14 text-ink">Todos los regalos para Navidad</h2>
        <ProductGrid />

        <h2 className="display-md mt-14 text-ink">Navidad a distancia</h2>
        <div className="mt-4 space-y-4 text-base leading-relaxed text-ink-soft max-w-prose">
          <p>
            Si este año las fiestas te encuentran en otra provincia o en otro país, el regalo puede
            estar en Catamarca aunque vos no llegues. Lo pedís por WhatsApp y te mandamos foto o
            video de la entrega, así compartís el momento desde donde estés.
          </p>
          <p>
            Te contamos cómo funciona, paso a paso, en{' '}
            <Link href="/enviar-regalo-a-catamarca" className="link-underline font-bold text-ink">
              enviar regalos a Catamarca desde cualquier lugar
            </Link>
            . Y si querés el detalle de la diferencia horaria y el pago desde donde vivís:
          </p>
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {[...originLinks.filter((l) => !l.href.endsWith('otras-provincias')), ...countryLinks].map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="link-underline font-bold text-ink">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-14 border-l-2 border-butter pl-5">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink text-balance">
            Regalos de fin de año para empresas
          </h2>
          <p className="mt-2 text-base leading-relaxed text-ink-soft max-w-prose">
            Para cerrar el año con tu equipo o con tus clientes, armamos propuestas con estos mismos
            desayunos y ramos. Mirá cómo trabajamos en{' '}
            <Link href="/regalos-empresariales" className="link-underline font-bold text-ink">
              regalos empresariales de fin de año
            </Link>
            .
          </p>
        </div>

        <div className="mt-10">
          <StickerButton href={getWhatsAppUrl('un regalo de Navidad')} variant="wa" size="lg">
            Escribinos por tu regalo
          </StickerButton>
        </div>
      </section>

      <DeliveredPhotos title="Regalos que ya entregamos" photos={clientPhotos.slice(0, 4)} />

      <Faq
        items={navidadFaqs}
        label="Dudas para Navidad"
        title="Preguntas antes de encargar tu regalo de Navidad."
      />
        </div>
      </div>

      <Footer />
      <FloatingWhatsApp topic="un regalo de Navidad" />
    </main>
  );
}
