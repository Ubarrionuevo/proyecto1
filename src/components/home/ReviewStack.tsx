'use client';

import { useRef, useState } from 'react';
import { ArrowIcon, StarIcon } from '@/components/Icons';

export type StackReview = { name: string; text: string };

/* Reseñas como una pila de tarjetas superpuestas: la de arriba se lee entera y
   las de atrás asoman por los bordes, sin texto, para que no molesten. Se pasa
   con el dedo (deslizar) o con las flechas. La pila toma el alto de la
   tarjeta de arriba: las de atrás se estiran a ese tamaño, así una reseña
   corta no queda con espacio vacío. */

/* Cómo asoma cada tarjeta según su lugar en la pila (0 = la de arriba). */
const behind = [
  'translate-x-0 translate-y-0 rotate-0',
  'translate-x-2.5 translate-y-2.5 rotate-[2.5deg]',
  '-translate-x-2 translate-y-4 -rotate-[2deg]',
];

export default function ReviewStack({ reviews }: { reviews: StackReview[] }) {
  const [current, setCurrent] = useState(0);
  const startX = useRef<number | null>(null);
  const n = reviews.length;

  const go = (step: number) => setCurrent((c) => (c + step + n) % n);

  return (
    <div>
      <div
        className="relative touch-pan-y select-none"
        onPointerDown={(e) => {
          startX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
        onPointerCancel={() => {
          startX.current = null;
        }}
      >
        {reviews.map((r, j) => {
          const place = (j - current + n) % n;
          const top = place === 0;
          return (
            <figure
              key={r.name}
              aria-hidden={!top}
              style={{ zIndex: n - place }}
              className={`brut rounded-xl bg-white p-5 ${top ? 'relative' : 'absolute inset-0 overflow-hidden'} transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none ${
                behind[Math.min(place, behind.length - 1)]
              } ${place >= behind.length ? 'opacity-0' : 'opacity-100'}`}
            >
              {/* Las de atrás no muestran el texto: solo el borde de la tarjeta. */}
              <div className={`transition-opacity duration-200 ${top ? 'opacity-100' : 'opacity-0'}`}>
                <span className="flex gap-0.5" aria-label="5 estrellas">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <StarIcon key={i} className="h-4 w-4 text-fuchsia" />
                  ))}
                </span>
                <blockquote className="mt-2 text-base leading-relaxed">“{r.text}”</blockquote>
                <figcaption className="pop-kicker mt-3 text-plum-soft">{r.name}</figcaption>
              </div>
            </figure>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Reseña anterior"
          className="brut-press flex h-11 w-11 items-center justify-center rounded-full border-2 border-plum bg-white"
        >
          <ArrowIcon className="h-4 w-4 rotate-180" />
        </button>
        <p className="text-sm font-bold" aria-live="polite">
          {current + 1} de {n} · deslizá para leer más
        </p>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Reseña siguiente"
          className="brut-press flex h-11 w-11 items-center justify-center rounded-full border-2 border-plum bg-fuchsia text-white"
        >
          <ArrowIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
