// Catálogo de Bloque 5.
// Para añadir un producto: copia un bloque, cambia los datos y pon las fotos en public/img/.
// El "id" no debe cambiar una vez publicado (lo usa el carrito guardado de los clientes).

export type Producto = {
  id: string;
  slug: string;          // URL: /producto/<slug>
  nombre: string;
  tipo: 'Camiseta' | 'Sudadera';
  color: string;
  precio: number;        // en euros
  imagenes: string[];    // la primera es la principal
  tallas: string[];
  descripcion: string;   // frase corta (tarjetas y datos estructurados)
  destacado?: boolean;   // aparece en la home
  // --- SEO y ficha de producto ---
  // Solo datos reales. Si algo no se sabe (tejido, medidas), se deja vacío y la ficha no lo muestra.
  tituloSeo: string;            // <title> de la ficha (≈ 60 caracteres)
  metaDescripcion: string;      // meta description de la ficha, sin precio ni tallas (se añaden solos)
  alts: string[];               // texto alternativo de cada imagen, en el mismo orden que "imagenes"
  textoFicha: string[];         // párrafos de descripción de la ficha
  inspiracion: string;          // de dónde sale el diseño (enlaza con la historia de la marca)
  detalles: string[];           // lo que se ve en las fotos (estampado, emblema, cuello…)
  tejido?: string;              // dato de Jorge (19-12): algodón; sin porcentaje exacto
  guiaTallas?: { talla: string; medidas: string }[]; // PENDIENTE de Jorge: medidas por talla (no inventar)
};

const TALLAS = ['S', 'M', 'L', 'XL'];

// Medidas de la sudadera (B&C #Set In WU01W, facilitadas por Jorge 2026-12-19). Ancho = mitad del pecho, de costura a costura.
const GUIA_SUDADERA = [
  { talla: 'S', medidas: 'Ancho de pecho 53 cm · Largo 71 cm' },
  { talla: 'M', medidas: 'Ancho de pecho 56,5 cm · Largo 73 cm' },
  { talla: 'L', medidas: 'Ancho de pecho 60 cm · Largo 75 cm' },
  { talla: 'XL', medidas: 'Ancho de pecho 63,5 cm · Largo 77 cm' },
];

export const PRODUCTOS: Producto[] = [
  {
    id: 'camiseta-rfd',
    slug: 'camiseta-ready-for-departure',
    nombre: "Camiseta 'Ready For Departure'",
    tipo: 'Camiseta',
    color: 'Blanca',
    precio: 19.9,
    imagenes: ['/img/camiseta1-frontal.webp', '/img/camiseta1-detras.webp'],
    tallas: TALLAS,
    tejido: 'Algodón',
    descripcion: 'Camiseta blanca con el mensaje "Ready For Departure", para los que siempre están listos para despegar.',
    destacado: true,
    tituloSeo: "Camiseta 'Ready For Departure' · Ropa de aviación · Bloque 5",
    metaDescripcion: 'Camiseta blanca de aviación con el mensaje "Ready For Departure" en el pecho y el emblema de Bloque 5 en la espalda.',
    alts: [
      'Camiseta blanca Bloque 5 con el texto "Ready For Departure" en azul en el pecho, vista frontal',
      'Espalda de la camiseta blanca "Ready For Departure" con el emblema azul de Bloque 5 bajo el cuello',
    ],
    textoFicha: [
      '"Ready For Departure" es lo que se dice cuando todo está comprobado y solo falta despegar. Esta camiseta blanca lleva esa frase en azul, a la altura del pecho, para quien vive la aviación también con los pies en tierra.',
      'Un diseño limpio y fácil de combinar: el mensaje delante y el emblema de Bloque 5 detrás, bajo el cuello. Una camiseta de aviación para el día a día, para pilotos, tripulaciones, controladores o cualquiera que mire al cielo cuando pasa un avión.',
    ],
    inspiracion: '"Ready For Departure" es lo que se dice justo antes de entrar en pista para despegar. Nos pareció la frase adecuada para nuestro primer lanzamiento. Bloque 5 nace de la aviación: de un piloto de Eurofighter y una biotecnóloga que quisieron compartir esa pasión.',
    detalles: [
      'Camiseta blanca de manga corta y cuello redondo.',
      'Texto "Ready For Departure" estampado en azul en el pecho.',
      'Emblema de Bloque 5 estampado en azul en la espalda, bajo el cuello.',
      'Pequeña etiqueta azul con el emblema en el bajo delantero.',
    ],
  },
  {
    id: 'camiseta-hh',
    slug: 'camiseta-holding-hands',
    nombre: "Camiseta 'Holding Hands'",
    tipo: 'Camiseta',
    color: 'Blanca',
    precio: 19.9,
    imagenes: ['/img/camiseta2-frontal.webp', '/img/camiseta2-detras.webp'],
    tallas: TALLAS,
    tejido: 'Algodón',
    descripcion: 'Camiseta blanca "Holding Hands": la aviación también se comparte.',
    destacado: true,
    tituloSeo: "Camiseta 'Holding Hands' · Camiseta de aviones · Bloque 5",
    metaDescripcion: 'Camiseta blanca "Holding Hands" de Bloque 5 con un Eurofighter y un F/A-18 Super Hornet volando en formación, estampados en el pecho. Ropa de aviación.',
    alts: [
      'Camiseta blanca "Holding Hands" de Bloque 5 con un Eurofighter español y un F/A-18 Super Hornet de la US Navy en formación sobre un paisaje en negro, vista frontal',
      'Espalda de la camiseta blanca "Holding Hands" con el emblema negro de Bloque 5 bajo el cuello',
    ],
    textoFicha: [
      'Un Eurofighter español y un F/A-18 Super Hornet de la US Navy volando juntos, en formación, sobre un paisaje en blanco y negro. La camiseta "Holding Hands" lleva esa imagen en el pecho: la aviación también se comparte.',
      'Es una camiseta blanca de aviones pensada para llevar a diario, con el emblema de Bloque 5 en la espalda. Para quien vuela, para quien espera en tierra y para quien simplemente disfruta viendo aviones.',
    ],
    inspiracion: '"Holding Hands" es una forma de decir que se va a aproximar juntos, en formación cerrada. Es lo que representa el proyecto de Bloque 5, nacido entre un piloto y una biotecnóloga a 500 km de distancia, y lo que muestra la imagen. Los diseños están elaborados con ayuda de la Inteligencia Artificial.',
    detalles: [
      'Camiseta blanca de manga corta y cuello redondo.',
      'Estampado en negro en el pecho de un Eurofighter español y un F/A-18 Super Hornet de la US Navy en formación.',
      'Emblema de Bloque 5 estampado en negro en la espalda, bajo el cuello.',
    ],
  },
  {
    id: 'sudadera-granate',
    slug: 'sudadera-granate',
    nombre: 'Sudadera Granate',
    tipo: 'Sudadera',
    color: 'Granate',
    precio: 29.9,
    imagenes: ['/img/sudadera1-frontal.webp', '/img/sudadera1-detras.webp'],
    tallas: TALLAS,
    tejido: 'Algodón',
    descripcion: 'Sudadera granate con el emblema de Bloque 5.',
    destacado: true,
    tituloSeo: 'Sudadera Granate con emblema de aviación · Bloque 5',
    metaDescripcion: 'Sudadera granate de cuello redondo con el emblema de Bloque 5 (avión y arco) en el pecho. Ropa de aviación.',
    alts: [
      'Sudadera granate de cuello redondo con el emblema de Bloque 5 en el pecho, vista frontal',
      'Espalda lisa de la sudadera granate de Bloque 5',
    ],
    textoFicha: [
      'Una sudadera granate sencilla, con un solo detalle: el emblema de Bloque 5 bordado en el pecho, en el mismo tono que la prenda. Un guiño a la aviación que se reconoce de cerca.',
      'Sudadera de cuello redondo y espalda lisa, para los días de hangar, de viaje o de spotter en la valla del aeropuerto.',
    ],
    inspiracion: 'El emblema de Bloque 5 es la silueta de un avión dentro de un arco. La marca nace de la aviación: de un piloto de Eurofighter y una biotecnóloga que quisieron acercar esa pasión al día a día.',
    detalles: [
      'Sudadera granate de cuello redondo, sin capucha.',
      'Emblema de Bloque 5 bordado en el pecho, tono sobre tono.',
      'Espalda lisa.',
    ],
    guiaTallas: GUIA_SUDADERA,
  },
  {
    id: 'sudadera-verde',
    slug: 'sudadera-verde',
    nombre: 'Sudadera Verde',
    tipo: 'Sudadera',
    color: 'Verde',
    precio: 29.9,
    imagenes: ['/img/sudadera2-frontal.webp', '/img/sudadera2-detras.webp'],
    tallas: TALLAS,
    tejido: 'Algodón',
    descripcion: 'Sudadera verde con el emblema de Bloque 5.',
    tituloSeo: 'Sudadera Verde con emblema de aviación · Bloque 5',
    metaDescripcion: 'Sudadera verde de cuello redondo con el emblema de Bloque 5 (avión y arco) en el pecho. Ropa de aviación para el día a día.',
    alts: [
      'Sudadera verde de cuello redondo con el emblema de Bloque 5 en el pecho, vista frontal',
      'Espalda lisa de la sudadera verde de Bloque 5',
    ],
    textoFicha: [
      'Sudadera verde con el emblema de Bloque 5 bordado en el pecho, en tono sobre tono. Un verde apagado que recuerda a los colores de la aviación militar.',
      'Cuello redondo y espalda lisa: una sudadera de aviación discreta para llevar a diario.',
    ],
    inspiracion: 'El emblema de Bloque 5 es la silueta de un avión dentro de un arco. La marca nace de la aviación: de un piloto de Eurofighter y una biotecnóloga que quisieron acercar esa pasión al día a día.',
    detalles: [
      'Sudadera verde de cuello redondo, sin capucha.',
      'Emblema de Bloque 5 bordado en el pecho, tono sobre tono.',
      'Espalda lisa.',
    ],
    guiaTallas: GUIA_SUDADERA,
  },
  {
    id: 'sudadera-azul',
    slug: 'sudadera-azul',
    nombre: 'Sudadera Azul',
    tipo: 'Sudadera',
    color: 'Azul',
    precio: 29.9,
    imagenes: ['/img/sudadera3-frontal.webp', '/img/sudadera3-detras.webp'],
    tallas: TALLAS,
    tejido: 'Algodón',
    descripcion: 'Sudadera azul con el emblema de Bloque 5.',
    destacado: true,
    tituloSeo: 'Sudadera Azul con emblema de aviación · Bloque 5',
    metaDescripcion: 'Sudadera azul de cuello redondo con el emblema de Bloque 5 (avión y arco) en el pecho. Ropa para pilotos y amantes de los aviones.',
    alts: [
      'Sudadera azul de cuello redondo con el emblema de Bloque 5 en el pecho, vista frontal',
      'Espalda lisa de la sudadera azul de Bloque 5',
    ],
    textoFicha: [
      'Sudadera azul con el emblema de Bloque 5 bordado en el pecho, en tono sobre tono. El azul de la marca y del cielo, en una prenda sencilla.',
      'Cuello redondo y espalda lisa: una sudadera de aviación para el día a día, para pilotos y para quien sueña con serlo.',
    ],
    inspiracion: 'El emblema de Bloque 5 es la silueta de un avión dentro de un arco. La marca nace de la aviación: de un piloto de Eurofighter y una biotecnóloga que quisieron acercar esa pasión al día a día.',
    detalles: [
      'Sudadera azul de cuello redondo, sin capucha.',
      'Emblema de Bloque 5 bordado en el pecho, tono sobre tono.',
      'Espalda lisa.',
    ],
    guiaTallas: GUIA_SUDADERA,
  },
];

export const precioTexto = (euros: number) =>
  euros.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });

// Datos mínimos que necesita el carrito en el navegador
export const catalogoCarrito = () =>
  Object.fromEntries(PRODUCTOS.map(p => [p.id, {
    name: p.nombre, price: Math.round(p.precio * 100), image: p.imagenes[0], sizes: p.tallas, url: `/producto/${p.slug}`,
  }]));
