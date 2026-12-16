import { cajas, desayunos, ramos } from './products';
import { productLinks } from './site';
import type { ProductPageData } from '@/components/ProductDetail';

/* Un slug por producto, con nombre SEO y relacionados de la misma categoría. */

const hrefById: Record<string, string> = Object.fromEntries(
  productLinks.map((link) => [link.id, link.href])
);

/* Se usa como anchor text de los enlaces internos: describe el producto. */
const seoNameById: Record<string, string> = Object.fromEntries(
  productLinks.map((link) => [link.id, link.label])
);

const ramoById = (id: string) => ramos.find((r) => r.id === id)!;

function relatedIn(list: typeof desayunos, currentId: string) {
  return list
    .filter((p) => p.id !== currentId)
    .map((p) => ({ name: seoNameById[p.id], price: p.price, href: hrefById[p.id] }));
}

export const productPages: Record<string, ProductPageData> = {
  'caja-de-madera': {
    product: desayunos[0],
    seoName: seoNameById['desayuno-caja-madera'],
    categoryName: 'Desayunos sorpresa',
    categoryPath: '/desayunos-sorpresa-catamarca',
    urlPath: hrefById['desayuno-caja-madera'],
    related: relatedIn(desayunos, 'desayuno-caja-madera'),
    forWhom:
      'Para quien quiere que el regalo dure más que la mañana: la madera se queda y muchas familias la vuelven a usar para guardar cosas. Por algo es la que más pedimos.',
    occasions:
      'Un cumpleaños, un aniversario, un agradecimiento o un regalo espontáneo, y también fechas como el Día de la Madre o Navidad.',
  },
  'caja-de-carton': {
    product: desayunos[1],
    seoName: seoNameById['desayuno-caja-carton'],
    categoryName: 'Desayunos sorpresa',
    categoryPath: '/desayunos-sorpresa-catamarca',
    urlPath: hrefById['desayuno-caja-carton'],
    related: relatedIn(desayunos, 'desayuno-caja-carton'),
    forWhom:
      'Para quien quiere la misma sorpresa que la caja de madera, con presentación de cartón premium: café, delicias, taza personalizada y la nota a mano.',
    occasions:
      'Un saludo de cumpleaños, un “gracias” o un “te extraño” cuando no podés estar ahí, y cualquier fecha en la que quieras llegar a su puerta a la mañana.',
  },
  'ramo-comun': {
    product: ramoById('ramo-comun'),
    seoName: seoNameById['ramo-comun'],
    categoryName: 'Ramos de golosinas',
    categoryPath: '/ramos-de-golosinas-catamarca',
    urlPath: hrefById['ramo-comun'],
    related: relatedIn(ramos, 'ramo-comun'),
    forWhom:
      'Para los que disfrutan de todo un poco: trae golosinas de todo tipo y es el ramo que más enviamos a las familias, porque se comparte.',
    occasions:
      'Un cumpleaños, un festejo en familia o un mimo sin motivo. Va solo o sumado a cualquier desayuno.',
  },
  'ramo-futbolero': {
    product: ramoById('ramo-futbolero'),
    seoName: seoNameById['ramo-futbolero'],
    categoryName: 'Ramos de golosinas',
    categoryPath: '/ramos-de-golosinas-catamarca',
    urlPath: hrefById['ramo-futbolero'],
    related: relatedIn(ramos, 'ramo-futbolero'),
    forWhom:
      'Para los hinchas que no se pierden un partido. Lo armamos por pedido con los colores del club, los escudos y la camiseta adentro: nos decís el equipo y lo dejamos a tu manera.',
    occasions:
      'El cumpleaños de tu viejo, de tu hermano o de ese amigo con el que ves los partidos a la distancia, o el día en que su equipo juega una final.',
  },
  'ramo-de-chocolates': {
    product: ramoById('ramo-chocolates'),
    seoName: seoNameById['ramo-chocolates'],
    categoryName: 'Ramos de golosinas',
    categoryPath: '/ramos-de-golosinas-catamarca',
    urlPath: hrefById['ramo-chocolates'],
    related: relatedIn(ramos, 'ramo-chocolates'),
    forWhom:
      'Para quien prefiere el chocolate antes que cualquier otra golosina y para cuando buscás un gesto elegante: es todo chocolate, con envuelto fino y moño.',
    occasions:
      'Un aniversario, un agradecimiento o una fecha en la que querés quedar bien de verdad. Va solo o sumado a un desayuno.',
  },
  'ramo-con-oso': {
    product: ramoById('ramo-oso'),
    seoName: seoNameById['ramo-oso'],
    categoryName: 'Ramos de golosinas',
    categoryPath: '/ramos-de-golosinas-catamarca',
    urlPath: hrefById['ramo-oso'],
    related: relatedIn(ramos, 'ramo-oso'),
    forWhom:
      'Es el que más se regala para novios y para chicas: combina golosinas con un oso de peluche que queda de recuerdo cuando las golosinas ya se terminaron.',
    occasions:
      'Un aniversario, un cumpleaños o una reconciliación, y esos días en que la distancia pesa y querés que tenga algo tuyo cerca.',
  },
  'ramo-de-peluche': {
    product: ramoById('ramo-peluche'),
    seoName: seoNameById['ramo-peluche'],
    categoryName: 'Ramos de golosinas',
    categoryPath: '/ramos-de-golosinas-catamarca',
    urlPath: hrefById['ramo-peluche'],
    related: relatedIn(ramos, 'ramo-peluche'),
    forWhom:
      'Para quien prefiere un conejito u otro peluche en vez del clásico oso: las golosinas se comen y el peluche queda de recuerdo.',
    occasions:
      'Un cumpleaños, un saludo de felicidades o un mimo sin motivo. Va solo o sumado a un desayuno.',
  },
  'ramo-para-egresados': {
    product: ramoById('ramo-egresados'),
    seoName: seoNameById['ramo-egresados'],
    categoryName: 'Ramos de golosinas',
    categoryPath: '/ramos-de-golosinas-catamarca',
    urlPath: hrefById['ramo-egresados'],
    related: relatedIn(ramos, 'ramo-egresados'),
    forWhom:
      'Para el egresado o la egresada del secundario, del terciario o de la facu: golosinas para festejar y una tarjeta que dice lo que ya sabés, que lo logró.',
    occasions:
      'El acto de colación, la entrega de diplomas, el último día de clases o la cena de egresados. También para mandárselo desde lejos si no llegás al acto.',
  },
  'ramo-transparente-celeste': {
    product: ramoById('ramo-transparente-celeste'),
    seoName: seoNameById['ramo-transparente-celeste'],
    categoryName: 'Ramos de golosinas',
    categoryPath: '/ramos-de-golosinas-catamarca',
    urlPath: hrefById['ramo-transparente-celeste'],
    related: relatedIn(ramos, 'ramo-transparente-celeste'),
    forWhom:
      'Para quien le gusta un regalo prolijo y luminoso: el papel transparente deja ver todas las golosinas, y la tarjeta lleva tus palabras.',
    occasions:
      'Un “te extraño”, un cumpleaños o un saludo desde lejos. Va solo o sumado a un desayuno.',
  },
  'ramo-transparente-rosa': {
    product: ramoById('ramo-transparente-rosa'),
    seoName: seoNameById['ramo-transparente-rosa'],
    categoryName: 'Ramos de golosinas',
    categoryPath: '/ramos-de-golosinas-catamarca',
    urlPath: hrefById['ramo-transparente-rosa'],
    related: relatedIn(ramos, 'ramo-transparente-rosa'),
    forWhom:
      'Para tu pareja, tu mamá o tu amiga: el rosa transparente deja ver todo lo que trae, con moño y tarjeta.',
    occasions:
      'Un aniversario, un cumpleaños o un mimo sin motivo. Va solo o sumado a un desayuno.',
  },
  'ramo-transparente-amarillo': {
    product: ramoById('ramo-transparente-amarillo'),
    seoName: seoNameById['ramo-transparente-amarillo'],
    categoryName: 'Ramos de golosinas',
    categoryPath: '/ramos-de-golosinas-catamarca',
    urlPath: hrefById['ramo-transparente-amarillo'],
    related: relatedIn(ramos, 'ramo-transparente-amarillo'),
    forWhom:
      'Para alegrarle el día a alguien: el amarillo transparente con moño rojo se ve desde lejos.',
    occasions:
      'Un cumpleaños, un agradecimiento o una felicitación. Va solo o sumado a un desayuno.',
  },
  'ramo-fucsia': {
    product: ramoById('ramo-fucsia'),
    seoName: seoNameById['ramo-fucsia'],
    categoryName: 'Ramos de golosinas',
    categoryPath: '/ramos-de-golosinas-catamarca',
    urlPath: hrefById['ramo-fucsia'],
    related: relatedIn(ramos, 'ramo-fucsia'),
    forWhom:
      'Para quien ama los colores fuertes: golosinas en papel fucsia, con moño y tarjeta.',
    occasions:
      'Un cumpleaños, un aniversario o un mimo sin motivo. Va solo o sumado a un desayuno.',
  },
  'ramo-de-cumpleanos': {
    product: ramoById('ramo-de-cumpleanos'),
    seoName: seoNameById['ramo-de-cumpleanos'],
    categoryName: 'Ramos de golosinas',
    categoryPath: '/ramos-de-golosinas-catamarca',
    urlPath: hrefById['ramo-de-cumpleanos'],
    related: relatedIn(ramos, 'ramo-de-cumpleanos'),
    forWhom:
      'Para el cumpleañero o la cumpleañera: golosinas para festejar y la tarjeta de Feliz Cumpleaños.',
    occasions:
      'Su cumpleaños, también cuando no podés estar: lo pedís desde donde estés y lo llevamos a su puerta.',
  },
  'ramo-en-cono-con-corazones': {
    product: ramoById('ramo-cono-corazones'),
    seoName: seoNameById['ramo-cono-corazones'],
    categoryName: 'Ramos de golosinas',
    categoryPath: '/ramos-de-golosinas-catamarca',
    urlPath: hrefById['ramo-cono-corazones'],
    related: relatedIn(ramos, 'ramo-cono-corazones'),
    forWhom:
      'Para tu pareja o para alguien que querés mucho: el cono con corazones y el globo dicen lo que sentís antes de que lea la tarjeta.',
    occasions:
      'Un aniversario, San Valentín, un cumpleaños o un “te quiero” sin fecha. Va solo o sumado a un desayuno.',
  },
  'ramo-en-cono-violeta': {
    product: ramoById('ramo-cono-violeta'),
    seoName: seoNameById['ramo-cono-violeta'],
    categoryName: 'Ramos de golosinas',
    categoryPath: '/ramos-de-golosinas-catamarca',
    urlPath: hrefById['ramo-cono-violeta'],
    related: relatedIn(ramos, 'ramo-cono-violeta'),
    forWhom:
      'Para quien ama el violeta: golosinas en un cono con corazones, globo y una tarjeta con tus palabras.',
    occasions:
      'Un cumpleaños, un aniversario o un mimo sin motivo. Va solo o sumado a un desayuno.',
  },
  /* Cajas: no tienen landing propia, así que la categoría es la página de regalos. */
  'corazon-transparente': {
    product: cajas[0],
    seoName: seoNameById['corazon-transparente'],
    categoryName: 'Regalos',
    categoryPath: '/regalos-en-catamarca',
    urlPath: hrefById['corazon-transparente'],
    related: relatedIn(cajas, 'corazon-transparente'),
    forWhom:
      'Para quien es más de chocolate que de flores: un detalle chico y lindo de ver, que se regala entero o se comparte.',
    occasions:
      'Un aniversario, San Valentín, un “te amo” sin fecha o un perdón. También sirve para saludar desde lejos.',
  },
  'caja-ventana-corazon': {
    product: cajas[1],
    seoName: seoNameById['caja-ventana-corazon'],
    categoryName: 'Regalos',
    categoryPath: '/regalos-en-catamarca',
    urlPath: hrefById['caja-ventana-corazon'],
    related: relatedIn(cajas, 'caja-ventana-corazon'),
    forWhom:
      'Para tu pareja o para alguien especial: se abre como un regalo y la tarjeta lleva tus palabras.',
    occasions:
      'Un aniversario, San Valentín, un cumpleaños o un mimo para decirle lo que sentís.',
  },
  'caja-crema-te-amo': {
    product: cajas[2],
    seoName: seoNameById['caja-crema-te-amo'],
    categoryName: 'Regalos',
    categoryPath: '/regalos-en-catamarca',
    urlPath: hrefById['caja-crema-te-amo'],
    related: relatedIn(cajas, 'caja-crema-te-amo'),
    forWhom:
      'Para quien busca una presentación elegante y un mensaje claro desde antes de abrirla: “Te amo” en letras doradas.',
    occasions: 'Un aniversario, San Valentín o cualquier día en que quieras decirle “te amo”.',
  },
  'caja-con-ventana-y-ferrero': {
    product: cajas[3],
    seoName: seoNameById['caja-ventana-ferrero'],
    categoryName: 'Regalos',
    categoryPath: '/regalos-en-catamarca',
    urlPath: hrefById['caja-ventana-ferrero'],
    related: relatedIn(cajas, 'caja-ventana-ferrero'),
    forWhom:
      'Para quien ama los chocolates: se ve todo lo que trae antes de abrirla, y la tarjeta lleva tus palabras.',
    occasions: 'Un cumpleaños, un agradecimiento, un aniversario o un mimo sin motivo.',
  },
};

/* Ficha de cada producto por id, para enlazar desde home, catálogo y landings. */
export const productPageById: Record<string, ProductPageData> = Object.fromEntries(
  Object.values(productPages).map((page) => [page.product.id, page])
);
