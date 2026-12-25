/* Configuración central del sitio: una sola fuente de verdad para los datos
   del negocio. Se usa en metadatos, JSON-LD, UI y enlaces de WhatsApp.
   Las URL de Maps/Instagram/Facebook vienen vacías: los elementos de UI que
   las usan solo se renderizan si hay valor. */

export const siteConfig = {
  name: 'LaPrincesaCta',
  url: 'https://www.laprincesacta.com.ar',
  phoneDisplay: '+54 9 3834 90-3387',
  whatsappNumber: '5493834903387',
  phoneHref: 'https://wa.me/5493834903387',
  /* WhatsApp de quien hizo la web: lo usa el aviso "catálogo igual" de /catalogo.
     No es el número del negocio. */
  catalogPromoWhatsappNumber: '5493834035119',
  city: 'San Fernando del Valle de Catamarca',
  /* Misma dirección que el perfil de Google (confirmada por el dueño). */
  streetAddress: 'Hualfín 28',
  postalCode: 'K4700ABC',
  /* Coordenadas del pin de la ficha de Google Maps (12/12/2026). */
  geo: { latitude: -28.4519984, longitude: -65.7930054 },
  region: 'Catamarca',
  country: 'AR',
  hours: 'Lunes a domingo, 7 a 23:30 h',
  /* Horario en hora de Argentina: la diferencia horaria de las páginas por
     origen se calcula desde acá. */
  hoursCopy: 'todos los días de 7 a 23:30 h',
  /* Horas en número: 23.5 = 23:30. Coinciden con el perfil de Google. */
  openHour: 7,
  closeHour: 23.5,
  /* Cuando es false, la UI no muestra precios en ningún lado (los datos de
     precio siguen en products.ts). Se activa de nuevo en true cuando el
     dueño quiera publicarlos. */
  showPrices: false,
  /* Bloque de temporada en la home y link destacado en el navbar. Para
     apagarlo cuando termine la fecha, poner enabled en false: la página
     sigue publicada porque es evergreen. */
  seasonalBanner: { enabled: false, label: 'Navidad', href: '/navidad' },
  googleRating: '5.0',
  /* Texto tal cual se muestra ("+60 opiniones"). Actualizado 16/12/2026: la ficha tiene 60. */
  googleReviews: '+60',
  /* Ficha real de Google Maps (verificada). Se usa para el enlace de opiniones
     y para el bloque de reseñas: al tocar, abre la ficha del negocio. */
  googleMapsUrl:
    'https://www.google.com/maps/place/?q=place_id:ChIJ-RyK7pUpJJQRijlTyxNIULk',
  instagramUrl: 'https://www.instagram.com/laprincesa.cta',
  facebookUrl: '',
};

export type SiteConfig = typeof siteConfig;

/* Páginas por origen. Vive acá y no en origins.ts porque la usan Footer y
   GeoBanner, que son componentes de cliente: así no cargan todos los textos. */
export const originLinks = [
  { href: '/enviar-regalo-a-catamarca/desde-peru', label: 'Desde Perú' },
  { href: '/enviar-regalo-a-catamarca/desde-italia', label: 'Desde Italia' },
  { href: '/enviar-regalo-a-catamarca/desde-suiza', label: 'Desde Suiza' },
  /* Santa Cruz: pedidos confirmados por una reseña real en Google. */
  { href: '/enviar-regalo-a-catamarca/desde-santa-cruz', label: 'Desde Santa Cruz' },
  { href: '/enviar-regalo-a-catamarca/desde-otras-provincias', label: 'Desde otras provincias' },
];

/* Provincias más pobladas y localidades del interior de Catamarca. Los textos
   están en origins-argentina.ts; si se agrega una página allá, sumarla acá. */
export const provinceLinks = [
  { href: '/enviar-regalo-a-catamarca/desde-buenos-aires', label: 'Desde Buenos Aires' },
  { href: '/enviar-regalo-a-catamarca/desde-cordoba', label: 'Desde Córdoba' },
  { href: '/enviar-regalo-a-catamarca/desde-santa-fe', label: 'Desde Santa Fe' },
  { href: '/enviar-regalo-a-catamarca/desde-tucuman', label: 'Desde Tucumán' },
  { href: '/enviar-regalo-a-catamarca/desde-mendoza', label: 'Desde Mendoza' },
  { href: '/enviar-regalo-a-catamarca/desde-salta', label: 'Desde Salta' },
  { href: '/enviar-regalo-a-catamarca/desde-jujuy', label: 'Desde Jujuy' },
  { href: '/enviar-regalo-a-catamarca/desde-santiago-del-estero', label: 'Desde Santiago del Estero' },
  { href: '/enviar-regalo-a-catamarca/desde-la-rioja', label: 'Desde La Rioja' },
  { href: '/enviar-regalo-a-catamarca/desde-entre-rios', label: 'Desde Entre Ríos' },
  { href: '/enviar-regalo-a-catamarca/desde-neuquen', label: 'Desde Neuquén' },
  { href: '/enviar-regalo-a-catamarca/desde-santa-cruz', label: 'Desde Santa Cruz' },
  { href: '/enviar-regalo-a-catamarca/desde-chubut', label: 'Desde Chubut' },
  { href: '/enviar-regalo-a-catamarca/desde-tierra-del-fuego', label: 'Desde Tierra del Fuego' },
  { href: '/enviar-regalo-a-catamarca/desde-rio-negro', label: 'Desde Río Negro' },
  { href: '/enviar-regalo-a-catamarca/desde-san-juan', label: 'Desde San Juan' },
  { href: '/enviar-regalo-a-catamarca/desde-san-luis', label: 'Desde San Luis' },
  { href: '/enviar-regalo-a-catamarca/desde-chaco', label: 'Desde Chaco' },
  { href: '/enviar-regalo-a-catamarca/desde-corrientes', label: 'Desde Corrientes' },
  { href: '/enviar-regalo-a-catamarca/desde-misiones', label: 'Desde Misiones' },
];

/* Países sin pedidos confirmados todavía (textos en origins-exterior.ts). No
   van en originLinks, que se muestra como "Nos compran desde". */
export const countryLinks = [
  { href: '/enviar-regalo-a-catamarca/desde-espana', label: 'Desde España' },
  { href: '/enviar-regalo-a-catamarca/desde-estados-unidos', label: 'Desde Estados Unidos' },
  { href: '/enviar-regalo-a-catamarca/desde-chile', label: 'Desde Chile' },
  { href: '/enviar-regalo-a-catamarca/desde-uruguay', label: 'Desde Uruguay' },
  { href: '/enviar-regalo-a-catamarca/desde-brasil', label: 'Desde Brasil' },
  { href: '/enviar-regalo-a-catamarca/desde-mexico', label: 'Desde México' },
  { href: '/enviar-regalo-a-catamarca/desde-australia', label: 'Desde Australia' },
  { href: '/enviar-regalo-a-catamarca/desde-nueva-zelanda', label: 'Desde Nueva Zelanda' },
  { href: '/enviar-regalo-a-catamarca/desde-canada', label: 'Desde Canadá' },
  { href: '/enviar-regalo-a-catamarca/desde-alemania', label: 'Desde Alemania' },
  { href: '/enviar-regalo-a-catamarca/desde-francia', label: 'Desde Francia' },
  { href: '/enviar-regalo-a-catamarca/desde-reino-unido', label: 'Desde Reino Unido' },
];

export const localityLinks = [
  { href: '/enviar-regalo-a-catamarca/desde-belen', label: 'Desde Belén' },
  { href: '/enviar-regalo-a-catamarca/desde-andalgala', label: 'Desde Andalgalá' },
  { href: '/enviar-regalo-a-catamarca/desde-tinogasta', label: 'Desde Tinogasta' },
  { href: '/enviar-regalo-a-catamarca/desde-santa-maria', label: 'Desde Santa María' },
  { href: '/enviar-regalo-a-catamarca/desde-recreo', label: 'Desde Recreo' },
  { href: '/enviar-regalo-a-catamarca/desde-fiambala', label: 'Desde Fiambalá' },
];

/* Fichas de producto. Vive acá por lo mismo: el Footer enlaza todas con su
   nombre SEO como anchor text y product-pages.ts toma de acá las URL. */
export const productLinks = [
  { id: 'desayuno-caja-madera', href: '/desayunos/caja-de-madera', label: 'Desayuno sorpresa en caja de madera' },
  { id: 'desayuno-caja-carton', href: '/desayunos/caja-de-carton', label: 'Desayuno sorpresa en caja de cartón' },
  { id: 'ramo-comun', href: '/ramos/ramo-comun', label: 'Ramo común de golosinas' },
  { id: 'ramo-futbolero', href: '/ramos/ramo-futbolero', label: 'Ramo futbolero de golosinas' },
  { id: 'ramo-chocolates', href: '/ramos/ramo-de-chocolates', label: 'Ramo de chocolates' },
  { id: 'ramo-oso', href: '/ramos/ramo-con-oso', label: 'Ramo con oso de peluche' },
  { id: 'ramo-peluche', href: '/ramos/ramo-de-peluche', label: 'Ramo de peluche con conejito' },
  { id: 'ramo-egresados', href: '/ramos/ramo-para-egresados', label: 'Ramo para egresados' },
  { id: 'ramo-transparente-celeste', href: '/ramos/ramo-transparente-celeste', label: 'Ramo de golosinas transparente celeste' },
  { id: 'ramo-transparente-rosa', href: '/ramos/ramo-transparente-rosa', label: 'Ramo de golosinas transparente rosa' },
  { id: 'ramo-transparente-amarillo', href: '/ramos/ramo-transparente-amarillo', label: 'Ramo de golosinas transparente amarillo' },
  { id: 'ramo-fucsia', href: '/ramos/ramo-fucsia', label: 'Ramo de golosinas fucsia' },
  { id: 'ramo-cono-corazones', href: '/ramos/ramo-en-cono-con-corazones', label: 'Ramo de golosinas en cono con corazones' },
  { id: 'ramo-cono-violeta', href: '/ramos/ramo-en-cono-violeta', label: 'Ramo de golosinas en cono violeta' },
  { id: 'ramo-de-cumpleanos', href: '/ramos/ramo-de-cumpleanos', label: 'Ramo de golosinas de cumpleaños' },
  { id: 'corazon-transparente', href: '/cajas/corazon-transparente', label: 'Corazón transparente con bombones' },
  { id: 'caja-ventana-corazon', href: '/cajas/caja-ventana-corazon', label: 'Caja de ventana de corazón con chocolates' },
  { id: 'caja-crema-te-amo', href: '/cajas/caja-crema-te-amo', label: 'Caja crema Te amo' },
  { id: 'caja-ventana-ferrero', href: '/cajas/caja-con-ventana-y-ferrero', label: 'Caja con ventana, Ferrero Rocher y chocolates' },
];
