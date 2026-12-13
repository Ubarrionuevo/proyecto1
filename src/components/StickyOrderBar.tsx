'use client';

import { useEffect, useState } from 'react';
import { WhatsAppIcon } from './Icons';

/* Barra fija abajo, solo en el celular, para las fichas de producto. Aparece
   cuando el bloque de pedido (#pedir) ya salió de la pantalla, así nunca hay
   dos botones iguales a la vista. */
export default function StickyOrderBar({ href, label }: { href: string; label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById('pedir');
    if (!target) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 }
    );
    io.observe(target);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-plum bg-cream px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] transition-transform duration-300 sm:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
      aria-hidden={!visible}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visible ? 0 : -1}
        className="sticker sticker-wa w-full px-4 py-3 text-base"
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span className="truncate font-bold">{label}</span>
      </a>
    </div>
  );
}
