import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowIcon, StarIcon } from '@/components/Icons';
import { cajas, clientPhotos, desayunos, getWhatsAppUrl, productTopic, ramos, type Product } from '@/lib/products';
import { productPageById } from '@/lib/product-pages';
import { fmtHour } from '@/lib/origins';
import { siteConfig } from '@/lib/site';
import GoogleRating from '@/components/GoogleRating';

/* Inicio simple y comercial, pensado primero para celular: la gente entra a
   buscar productos, así que aparecen en la primera pantalla. Mantiene el H1,
   los enlaces a las categorías y los anchors #desayunos, #ramos, #cajas y
   #clientes. Sin precios: se consultan por WhatsApp. */

const hoursShort = `${siteConfig.openHour} a ${fmtHour(siteConfig.closeHour)} h`;

const plainLink = 'font-bold text-plum underline decoration-fuchsia decoration-2 underline-offset-4';

/* ── Barra de temporada ───────────────────────────────────────── */

export function AnnounceBar() {
  const { enabled, label } = siteConfig.seasonalBanner;
  if (!enabled) return null;
  const extra = label === 'Navidad' ? ': pedidos hasta el 24/12 a las 20 h' : '';

  /* Aviso de temporada: solo informa, no lleva a ninguna página. */
  return (
    <p className="flex min-h-11 items-center justify-center gap-2.5 border-b border-plum bg-lemon px-4 py-2 text-center text-[13px] font-bold text-plum">
      <span className="pulse-dot" aria-hidden />
      <span className="breathe">
        Regalos de {label}
        {extra}
      </span>
    </p>
  );
}

/* ── Portada corta ────────────────────────────────────────────── */

export function PopHero() {
  return (
    <section className="flex min-h-[calc(var(--vh0,100svh)-11rem)] flex-col justify-center bg-cream px-5 pb-12 pt-10 text-plum sm:min-h-0">
      <div className="mx-auto w-full max-w-xl">
        <h1 className="pop-display pop-md text-balance">
          <span className="bg-bubble px-1 [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">Desayunos y ramos</span> a
          domicilio en Catamarca
        </h1>
        <p className="mt-5 text-[17px] leading-relaxed text-plum-soft">
          Lo armamos, lo llevamos a su puerta y te mandamos la foto de la entrega. También si lo pedís desde lejos.
        </p>
        <a
          href="#desayunos"
          className="brut brut-press shine relative mt-7 flex min-h-13 overflow-hidden w-full items-center justify-center gap-2 rounded-xl border border-plum bg-fuchsia px-6 py-3.5 text-[17px] font-bold text-white sm:inline-flex sm:w-auto"
        >
          Ver los regalos
          <ArrowIcon className="h-4 w-4 rotate-90" />
        </a>
        <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm font-bold">
          <GoogleRating size="lg" className="rounded-full border border-plum bg-white px-3 py-1.5" />
          <span>Todos los días de {hoursShort}</span>
        </div>
      </div>
    </section>
  );
}

/* ── Vidriera ─────────────────────────────────────────────────── */

/* Tarjeta chica, de a dos por fila: foto, nombre y botón. Toda la foto y el
   nombre llevan a la ficha; el botón abre WhatsApp con el producto. */
function ProductTile({ product, title, priority = false, wide = false }: { product: Product; title: string; priority?: boolean; wide?: boolean }) {
  const page = productPageById[product.id];
  const image = product.images[0];
  return (
    <li className={`brut-sm flex overflow-hidden rounded-xl bg-white ${wide ? 'col-span-2 flex-row' : 'flex-col'}`}>
      <Link href={page.urlPath} className={`relative block aspect-square bg-peach ${wide ? 'w-1/2 shrink-0 border-r border-plum' : 'border-b border-plum'}`} aria-label={`Ver ${page.seoName}`}>
        <Image src={image.src} alt={image.alt} fill sizes="(max-width: 640px) 50vw, 280px" preload={priority} className="photo-in object-cover" />
        {product.tag && (
          <span className="pop-kicker absolute left-2 top-2 rounded-full border border-plum bg-lemon px-2 py-1 text-[10px] text-plum">
            {product.tag}
          </span>
        )}
      </Link>
      <div className={`flex flex-1 flex-col p-2.5 ${wide ? 'justify-center' : ''}`}>
        <h3 className={`text-[15px] font-bold leading-tight text-plum ${wide ? '' : 'flex-1'}`}>
          <Link href={page.urlPath}>{title}</Link>
        </h3>
        <a
          href={getWhatsAppUrl(productTopic(product.name))}
          className="brut-press group mt-2.5 flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-plum bg-fuchsia text-sm font-bold text-white"
        >
          Lo quiero
          <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-150 group-active:translate-x-1" />
        </a>
      </div>
    </li>
  );
}

function Shelf({ id, title, intro, children }: { id: string; title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 pt-8">
      <h2 id={`${id}-title`} className="pop-display text-[1.75rem] text-plum">
        {title}
      </h2>
      <p className="mt-1.5 text-sm leading-snug text-plum-soft">{intro}</p>
      <ul className="mt-4 grid grid-cols-2 gap-3">{children}</ul>
    </section>
  );
}

/* Ramos del inicio: el mismo orden que el catálogo, sin el futbolero ni el
   ramo con oso (pedido del dueño, 16/12/2026) y sin el de cumpleaños, que se ve
   igual al celeste. Siguen en su ficha, la página de ramos y el catálogo. Son
   10: par, para que la grilla quede completa. Si quedan impares, el último
   ocupa todo el ancho. */
const fueraDelInicio = ['ramo-futbolero', 'ramo-oso', 'ramo-de-cumpleanos'];
const ramosInicio = ramos.filter((r) => !fueraDelInicio.includes(r.id));

export function Vitrina() {
  return (
    <div className="border-t border-plum bg-cream pb-10">
      <div className="mx-auto max-w-xl px-4">
        <Shelf
          id="desayunos"
          title="Desayunos sorpresa"
          intro={
            <>
              Llegan temprano, completos y envueltos. Mirá los{' '}
              <Link href="/desayunos-sorpresa-catamarca" className={plainLink}>
                desayunos sorpresa en Catamarca
              </Link>{' '}
              o las{' '}
              <Link href="/meriendas-sorpresa-catamarca" className={plainLink}>
                meriendas
              </Link>
              .
            </>
          }
        >
          {desayunos.map((p, i) => (
            <ProductTile key={p.id} product={p} title={`Desayuno en ${p.name.toLowerCase()}`} priority={i < 2} />
          ))}
        </Shelf>

        <Shelf
          id="ramos"
          title="Ramos de golosinas"
          intro={
            <>
              Golosinas, chocolates y peluches. Todos los{' '}
              <Link href="/ramos-de-golosinas-catamarca" className={plainLink}>
                ramos de golosinas en Catamarca
              </Link>
              .
            </>
          }
        >
          {ramosInicio.map((p, i) => (
            <ProductTile key={p.id} product={p} title={p.name} wide={ramosInicio.length % 2 === 1 && i === ramosInicio.length - 1} />
          ))}
        </Shelf>

        <Shelf id="cajas" title="Cajas con chocolates" intro="Con moño y una tarjeta para tu mensaje.">
          {cajas.map((p, i) => (
            <ProductTile key={p.id} product={p} title={p.name} wide={cajas.length % 2 === 1 && i === cajas.length - 1} />
          ))}
        </Shelf>

        <p className="mt-6 text-sm leading-relaxed text-plum-soft">
          ¿Estás en otra provincia o país?{' '}
          <Link href="/enviar-regalo-a-catamarca" className={plainLink}>
            Así se envía un regalo a Catamarca
          </Link>
          . También hacemos{' '}
          <Link href="/cartas-personalizadas" className={plainLink}>
            cartas personalizadas
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

/* ── Cómo funciona: tres líneas ───────────────────────────────── */

const pasos = [
  { t: 'Elegís el regalo', d: 'y nos escribís por WhatsApp.' },
  { t: 'Nos decís para quién es,', d: 'la dirección y el mensaje de la tarjeta.' },
  { t: 'Lo llevamos a su puerta', d: 'y te mandamos la foto de la entrega.' },
];

export function HowPop() {
  return (
    <section aria-labelledby="como-title" className="border-y border-plum bg-bubble px-4 py-9 text-plum">
      <div className="mx-auto max-w-xl">
        <h2 id="como-title" className="pop-display text-[1.75rem]">
          Pedir es así de fácil
        </h2>
        <ol className="mt-4 space-y-3">
          {pasos.map((paso, idx) => (
            <li key={paso.t} className="flex items-start gap-3 text-[15px] leading-snug">
              <span className="pop-display grid h-8 w-8 shrink-0 place-items-center rounded-full border border-plum bg-white text-lg">
                {idx + 1}
              </span>
              <span className="pt-1">
                <strong className="font-bold">{paso.t}</strong> {paso.d}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── Fotos reales: fila que se desliza ────────────────────────── */

export function PhotosPop() {
  return (
    <section id="clientes" aria-labelledby="clientes-title" className="scroll-mt-20 bg-cream py-9">
      <div className="mx-auto max-w-xl px-4">
        <h2 id="clientes-title" className="pop-display text-[1.75rem] text-plum">
          Entregas reales
        </h2>
        <p className="mt-1.5 text-sm text-plum-soft">Sin retoques: personas de Catamarca que recibieron una sorpresa.</p>
      </div>
      {/* Carrusel que pasa solo; la lista va dos veces para que el giro no corte.
          Se frena al tocarlo y queda quieto si el sistema pide menos movimiento. */}
      <div className="mt-4 overflow-hidden pb-2">
        <ul className="marquee-photos" style={{ animationDuration: `${clientPhotos.length * 3.5}s` }}>
          {[...clientPhotos, ...clientPhotos].map((photo, i) => (
            <li
              key={`${photo.image}-${i}`}
              aria-hidden={i >= clientPhotos.length || undefined}
              className="brut-sm relative mr-3 aspect-square w-[44vw] max-w-[220px] shrink-0 overflow-hidden rounded-xl bg-peach"
            >
              <Image src={photo.image} alt={i >= clientPhotos.length ? '' : photo.alt} fill sizes="(max-width: 640px) 44vw, 220px" className="object-cover" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── Reseñas reales (texto textual de Google, todas de 5 estrellas: no
   editar). La primera es la de siempre; las otras las pasó el dueño el
   16/12/2026 desde Google Maps. ─────────────────────────────────── */

const reviewList = [
  {
    name: 'Brisa Magali Soria',
    text: 'Les compro desayunos desde la provincia de Santa Cruz, para que se los entreguen a mi papá y mamá que viven en Catamarca. Siempre puntual, todo fresco, abundante, con detalles delicados que hacen que además de rico se vea lindo, me responden los mensajes rápido y me mantienen al tanto de la entrega. Super confiables!!',
  },
  {
    name: 'Melisa Rios',
    text: 'En el dia de hoy buscaba un desayuno para el día. Contacte a otros pero me decían que el pedido tenia que ser anticipación y lo entendi pero sin embargo Roxana cuando me comunique con ella me dio la posibilidad de que fuera merienda y lo logró!!. Desde bs as contrate su servicios a la distancia y siempre estuvo muy atenta y predispuesta, destaco mucho su hospitaliridad y lo amorosa que fue🙌🏽🙏🏽. Finalmente se entregó el regalito de cumpleaños que queríamos enviar desde acá. Muchas gracias Roxana!! Sin dudas lo recomiendo y la volvería a elegir. Quedamos fascinados con la merienda🥰',
  },
  {
    name: 'Lucila Raimondi',
    text: 'Excelente trato y disponibilidad para cualquier duda o consulta sobre los productos que venden. Lo super recomiendo, también para los que están viviendo en el exterior como en mi situación, pueden confiar porque cumplen con todo lo que ofrecieron.',
  },
  {
    name: 'Raquel Lazarte',
    text: 'Excelente atención y predisposición,a pesar de hacer el pedido a la noche tarde lo entregó en el horario acordado y sin importar la lluvia tampoco!! Unos genios!!!',
  },
  {
    name: 'mar Par',
    text: 'Hola vivo en Mendoza y mi nieta en Catamarca la atención que me brindo Roxana  excelente . El regalo quedó hermoso . Muchas gracias .',
  },
];

export function ReviewPop() {
  return (
    <section aria-label="Reseñas de clientes" className="border-y border-plum bg-lemon py-9 text-plum">
      <div className="mx-auto max-w-xl px-4">
        <div className="flex items-center gap-2">
          <span className="flex gap-0.5" aria-label={`${siteConfig.googleRating} estrellas`}>
            {[0, 1, 2, 3, 4].map((i) => (
              <StarIcon key={i} className="h-5 w-5 text-fuchsia" />
            ))}
          </span>
          <span className="pop-kicker">en Google</span>
        </div>
      </div>
      {/* Fila que se desliza con el dedo; cada tarjeta deja ver la siguiente. */}
      <ul className="mx-auto mt-4 flex max-w-xl snap-x snap-mandatory items-start gap-3 overflow-x-auto scroll-px-4 px-4 pb-3 pr-6 [scrollbar-width:none]">
        {reviewList.map((r) => (
          <li key={r.name} className="w-[86%] shrink-0 snap-start sm:w-[80%]">
            <figure className="brut rounded-xl bg-white p-5">
              <span className="flex gap-0.5" aria-label="5 estrellas">
                {[0, 1, 2, 3, 4].map((i) => (
                  <StarIcon key={i} className="h-4 w-4 text-fuchsia" />
                ))}
              </span>
              <blockquote className="mt-2 text-base leading-relaxed">“{r.text}”</blockquote>
              <figcaption className="pop-kicker mt-3 text-plum-soft">{r.name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="mx-auto max-w-xl px-4">
        <p className="text-xs font-bold text-plum-soft">Deslizá para leer más →</p>
        {siteConfig.googleMapsUrl && (
          <a
            href={siteConfig.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold underline decoration-2 underline-offset-4"
          >
            Ver las {siteConfig.googleReviews} opiniones en Google
            <ArrowIcon className="h-4 w-4" />
          </a>
        )}
      </div>
    </section>
  );
}
