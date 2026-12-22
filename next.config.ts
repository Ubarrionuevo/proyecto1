import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Canónico con www: redirección 301 del dominio pelado al con www.
     Se usa `statusCode: 301` (no `permanent: true`, que da 308) para el 301
     literal que pide SEO. Funciona en Vercel y en Node propio; si el hosting
     no respeta next.config, configurar el 301 ahí (ver TODO-contenido.md). */
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "laprincesacta.com.ar" }],
        destination: "https://www.laprincesacta.com.ar/:path*",
        statusCode: 301,
      },
      /* Ya no se hacen cartas (22/12/2026): el link viejo va a la página más
         parecida, para no perder a quien llegue desde Google. */
      {
        source: "/cartas-personalizadas",
        destination: "/regalos-personalizados-catamarca",
        statusCode: 301,
      },
      /* La ficha de Google Business todavía enlaza a la dirección vieja de
         Vercel y no se puede editar hasta verificarla. Solo este host exacto:
         las vistas previas de Vercel (otros *.vercel.app) siguen andando. */
      {
        source: "/:path*",
        has: [{ type: "host", value: "proyecto1-omega-nine.vercel.app" }],
        destination: "https://www.laprincesacta.com.ar/:path*",
        statusCode: 301,
      },
    ];
  },

  /* Formatos de salida del optimizador de imagenes.
     Se medieron las 9 fotos pesadas en los anchos que realmente se piden
     (640/828/1080/1200): AVIF gana solo un 5% en el total y Pierde entre 7% y
     10% en las fotos de ramo con mas detalle, que son las que pesan en
     mobile. Como la diferencia no es univoca, se deja el default (WebP). */
  images: {
    formats: ["image/webp"],
  },
};
export default nextConfig;
