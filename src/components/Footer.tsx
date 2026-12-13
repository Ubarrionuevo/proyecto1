'use client';

import Link from 'next/link';
import { contact } from '@/lib/products';
import { productLinks, siteConfig } from '@/lib/site';
import GoogleRating from './GoogleRating';

/* Lista completa de secciones. El pie muestra solo las principales
   (footerHrefs); el catálogo usa la lista entera. */
export const pageLinks = [
  { href: '/', label: 'Inicio' },
  { href: '/regalos-en-catamarca', label: 'Regalos en Catamarca' },
  { href: '/catalogo', label: 'Catálogo' },
  { href: '/desayunos-sorpresa-catamarca', label: 'Desayunos sorpresa' },
  { href: '/meriendas-sorpresa-catamarca', label: 'Meriendas sorpresa' },
  { href: '/desayunos-sorpresa-para-hombre', label: 'Desayunos para hombre' },
  { href: '/ramos-de-golosinas-catamarca', label: 'Ramos de golosinas' },
  { href: '/regalos-personalizados-catamarca', label: 'Regalos personalizados' },
  { href: '/cartas-personalizadas', label: 'Cartas personalizadas' },
  { href: '/regalos-empresariales', label: 'Regalos empresariales' },
  { href: '/dia-de-la-madre', label: 'Regalos para el Día de la Madre' },
  { href: '/navidad', label: 'Regalos de Navidad' },
  { href: '/enviar-regalo-a-catamarca', label: 'Enviar regalo a Catamarca' },
  { href: '/guias-de-regalo', label: 'Guías de regalo' },
];

/* Pie simple y comercial: contacto, secciones principales y productos.
   Las páginas por provincia, país y localidad ya no van acá: siguen en el
   sitemap y enlazadas desde /enviar-regalo-a-catamarca. */
const footerHrefs = [
  '/desayunos-sorpresa-catamarca',
  '/ramos-de-golosinas-catamarca',
  '/catalogo',
  '/navidad',
  '/cartas-personalizadas',
  '/regalos-empresariales',
  '/enviar-regalo-a-catamarca',
  '/guias-de-regalo',
];
const footerLinks = footerHrefs.map((href) => pageLinks.find((l) => l.href === href)!);

const linkClass = 'link-underline text-ink-soft hover:text-ink';

export default function Footer() {
  return (
    <footer className="border-t border-plum bg-paper-deep text-ink">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-6 py-8 sm:grid-cols-3 sm:gap-8 sm:py-10">
          <div>
            <p className="pop-display text-3xl text-ink [font-variation-settings:'wdth'_75,'opsz'_96] tracking-[-0.01em]">
              LaPrincesa<span className="text-berry-deep">Cta</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink">
              <a href={contact.phoneHref} target="_blank" rel="noopener noreferrer" className="font-bold link-underline">
                WhatsApp {contact.phoneDisplay}
              </a>
              <br />
              <span className="text-ink-soft">{contact.hours}</span>
              <br />
              <span className="text-ink-soft">
                {siteConfig.streetAddress}, {contact.city}
              </span>
            </p>
            {siteConfig.instagramUrl && (
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-bold link-underline"
              >
                Instagram
              </a>
            )}
          </div>

          {/* Secciones y productos plegados: el pie queda corto, pero los enlaces
              siguen en el HTML para Google. */}
          <div className="divide-y divide-plum border-y border-plum sm:col-span-2 sm:grid sm:grid-cols-2 sm:divide-y-0 sm:border-0">
            {[
              { title: 'Secciones', links: footerLinks },
              { title: 'Productos', links: productLinks },
            ].map((group) => (
              <details key={group.title} className="group">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between font-bold [&::-webkit-details-marker]:hidden">
                  {group.title}
                  <span aria-hidden className="text-xl leading-none transition-transform group-open:rotate-45">+</span>
                </summary>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2 pb-4 text-sm sm:grid-cols-1">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={linkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>

        {/* pb extra en mobile: deja aire para el botón flotante de WhatsApp. */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-plum pb-24 pt-5 sm:pb-5">
          <GoogleRating size="sm" />
          <p className="text-[11px] text-ink-soft">© {new Date().getFullYear()} LaPrincesaCta</p>
        </div>
      </div>
    </footer>
  );
}
