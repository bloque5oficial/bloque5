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
  descripcion: string;
  destacado?: boolean;   // aparece en la home
};

const TALLAS = ['S', 'M', 'L', 'XL'];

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
    descripcion: 'Camiseta blanca con el mensaje "Ready For Departure", para los que siempre están listos para despegar.',
    destacado: true,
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
    descripcion: 'Camiseta blanca "Holding Hands": la aviación también se comparte.',
    destacado: true,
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
    descripcion: 'Sudadera granate con el emblema de Bloque 5.',
    destacado: true,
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
    descripcion: 'Sudadera verde con el emblema de Bloque 5.',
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
    descripcion: 'Sudadera azul con el emblema de Bloque 5.',
    destacado: true,
  },
];

export const precioTexto = (euros: number) =>
  euros.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });

// Datos mínimos que necesita el carrito en el navegador
export const catalogoCarrito = () =>
  Object.fromEntries(PRODUCTOS.map(p => [p.id, {
    name: p.nombre, price: Math.round(p.precio * 100), image: p.imagenes[0], sizes: p.tallas, url: `/producto/${p.slug}`,
  }]));
