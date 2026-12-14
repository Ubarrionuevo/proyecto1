import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Karla } from "next/font/google";
import { siteConfig } from "@/lib/site";
import { ratingHook } from "@/lib/seo";
import Analytics from "@/components/Analytics";
import "./globals.css";

const homeTitle = "Regalería en Catamarca: Desayunos Sorpresa y Ramos | LaPrincesaCta";
const homeDescription = `Regalería en Catamarca: desayunos sorpresa, ramos de golosinas y cajas de chocolates a domicilio. ${ratingHook}. Foto de la entrega. Pedí por WhatsApp, también desde el exterior.`;

/* Karla para texto corrido. Se cargan tambien los italicos porque varias citas
   los usan en cursiva. */
const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

/* Bricolage Grotesque para los titulos: variable, con eje de ancho para
   usarla angosta y en mayúsculas. */
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["wdth", "opsz"],
});

/* Token publico de verificacion de Google Search Console (metodo etiqueta meta).
   Es publico a proposito: va en el <head> de todas las paginas y no es un
   secreto. Se puede sobrescribir con NEXT_PUBLIC_GSC_VERIFICATION. */
const gscVerification =
  process.env.NEXT_PUBLIC_GSC_VERIFICATION ??
  "pfQzGupXvMO-Hc-SmXQe80tRkmLFNdESpV0aJD2UrWA";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: homeTitle,
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: "/",
    siteName: siteConfig.name,
    locale: "es_AR",
    type: "website",
    images: [
      {
        url: "/og-laprincesacta.jpg",
        width: 1200,
        height: 630,
        alt: "Desayuno sorpresa a domicilio de LaPrincesaCta en Catamarca",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: ["/og-laprincesacta.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: { google: gscVerification },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFF7EF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    /* Las variables de fuente van en <html> y no en <body>: --font-display y
       --font-body se resuelven en :root y si no las encuentran quedan vacias. */
    <html
      lang="es-AR"
      className={`${karla.variable} ${bricolage.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        {/* Alto de pantalla medido una sola vez (y de nuevo solo si cambia el
            ancho, al girar el celular). Algunos navegadores de iPhone achican y
            agrandan la página al esconder sus barras mientras se scrollea, y
            con 100svh la portada se estiraba y saltaba. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document.documentElement,w=0;function s(){if(innerWidth===w)return;w=innerWidth;d.style.setProperty('--vh0',innerHeight+'px')}s();addEventListener('resize',s)})()",
          }}
        />
      </head>
      <body className="font-body antialiased">
        <Analytics />
        {children}
      </body>
    </html>
  );
}
