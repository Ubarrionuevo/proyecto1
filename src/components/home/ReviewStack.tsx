'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowIcon, StarIcon } from '@/components/Icons';

export type StackReview = { name: string; text: string };

/* Reseñas como una pila de tarjetas superpuestas: la de arriba se lee entera y
   las de atrás asoman por los bordes, sin texto, para que no molesten. La pila
   toma el alto de la tarjeta de arriba: las de atrás se estiran a ese tamaño,
   así una reseña corta no queda con espacio vacío.

   Pasan solas, una por una, con tiempo de lectura según el largo de cada
   reseña (más palabras, más tiempo). El reloj corre solo mientras la pila se
   ve en pantalla, se frena mientras la tocás o le pasás el mouse, y se puede
   pausar con el botón. También se pasan con el dedo o con las flechas. */

/* Cómo asoma cada tarjeta según su lugar en la pila (0 = la de arriba). */
const behind = [
  'translate-x-0 translate-y-0 rotate-0',
  'translate-x-2.5 translate-y-2.5 rotate-[2.5deg]',
  '-translate-x-2 translate-y-4 -rotate-[2deg]',
];

/* Unas 230 palabras por minuto, más 3 s para ubicarse: entre ~10 s (reseña
   corta) y ~27 s (la más larga). */
const readMs = (text: string) => 3000 + text.trim().split(/\s+/).length * 260;

export default function ReviewStack({ reviews }: { reviews: StackReview[] }) {
  const [current, setCurrent] = useState(0);
  const [inView, setInView] = useState(false);
  const [holding, setHolding] = useState(false);
  const [paused, setPaused] = useState(false);
  const startX = useRef<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const n = reviews.length;
  const running = inView && !holding && !paused;
  const ms = readMs(reviews[current].text);

  const go = (step: number) => setCurrent((c) => (c + step + n) % n);

  /* Solo cuenta el tiempo cuando la pila está en pantalla. */
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* Al cambiar de reseña el reloj arranca de cero. Si se pausa, se reinicia
     al seguir: así nadie pierde la reseña a mitad de lectura. */
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setCurrent((c) => (c + 1) % n), ms);
    return () => clearTimeout(t);
  }, [running, current, ms, n]);

  return (
    <div ref={box} onMouseEnter={() => setHolding(true)} onMouseLeave={() => setHolding(false)}>
      <div
        className="relative touch-pan-y select-none"
        onPointerDown={(e) => {
          startX.current = e.clientX;
          setHolding(true);
        }}
        onPointerUp={(e) => {
          if (e.pointerType !== 'mouse') setHolding(false);
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
        onPointerCancel={() => {
          startX.current = null;
          setHolding(false);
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
              className={`brut rounded-xl bg-white p-5 ${top ? 'relative' : 'absolute inset-0 overflow-hidden'} transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none ${
                behind[Math.min(place, behind.length - 1)]
              } ${place >= behind.length ? 'opacity-0' : 'opacity-100'}`}
            >
              {/* Las de atrás no muestran el texto: solo el borde de la tarjeta. */}
              <div className={`transition-opacity duration-300 ${top ? 'opacity-100' : 'opacity-0'}`}>
                <span className="flex gap-0.5" aria-label="5 estrellas">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <StarIcon key={i} className="h-4 w-4 text-fuchsia" />
                  ))}
                </span>
                <blockquote className="mt-2 text-base leading-relaxed">“{r.text}”</blockquote>
                <figcaption className="pop-kicker mt-3 text-plum-soft">{r.name}</figcaption>
              </div>
              {/* Barrita del tiempo que queda para esta reseña. */}
              {top && (
                <span
                  key={`${current}-${running}`}
                  aria-hidden
                  className="review-timer absolute bottom-0 left-0 h-1 rounded-bl-xl bg-fuchsia"
                  style={{ animationDuration: `${ms}ms`, animationPlayState: running ? 'running' : 'paused' }}
                />
              )}
            </figure>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Reseña anterior"
          className="brut-press flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-plum bg-white"
        >
          <ArrowIcon className="h-4 w-4 rotate-180" />
        </button>
        <div className="flex items-center gap-2">
          <p className="text-sm font-bold" aria-live={paused ? 'polite' : 'off'}>
            {current + 1} de {n}
          </p>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Seguir pasando las reseñas' : 'Pausar las reseñas'}
            className="flex min-h-11 items-center rounded-full px-2 text-sm font-bold underline decoration-2 underline-offset-4"
          >
            {paused ? 'Seguir' : 'Pausar'}
          </button>
        </div>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Reseña siguiente"
          className="brut-press flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-plum bg-fuchsia text-white"
        >
          <ArrowIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
