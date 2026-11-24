// ─────────────────────────────────────────────────────────────
//  DATOS DEL MAPA — edita aquí lugares, planes y datos del hotel
// ─────────────────────────────────────────────────────────────
//  IMPORTANTE: las coordenadas de abajo son APROXIMADAS.
//  Reemplázalas por las que ya tienen en el proyecto actual.
//  Formato: [longitud, latitud]  (primero la longitud)
//
//  Campos de cada lugar:
//    id, nombre, frase (subtítulo corto), categoria, icono, arte,
//    coords, km y min (opcionales: si no están, se calculan con la ruta),
//    foto (opcional: ruta en /public, ej. '/fotos/malocas.jpg'),
//    descripcion, actividades (lista corta), horario, precio, tip
//    fotoPin (foto en la bolita del mapa), galeria (fotos y videos: ver Galeria.jsx)
// ─────────────────────────────────────────────────────────────

export const HOTEL = {
  nombre: 'Hotel Rosalinda',
  subtitulo: 'Cabalgatas · Tu punto de partida',
  coords: [-73.53968, 4.08231], // Km 8 vía Puerto López, vereda La Llanerita (400 m de la vía principal)
  // Número de WhatsApp con indicativo, sin + ni espacios. TODO: poner el real
  whatsapp: '573000000000',
};

export const CATEGORIAS = [
  { id: 'todo', nombre: 'Todo', icono: 'mapa' },
  { id: 'naturaleza', nombre: 'Naturaleza', icono: 'hoja' },
  { id: 'cultura', nombre: 'Cultura llanera', icono: 'musica' },
  { id: 'parques', nombre: 'Parques', icono: 'agua' },
  { id: 'atardeceres', nombre: 'Atardeceres', icono: 'sol' },
  { id: 'servicios', nombre: 'Servicios', icono: 'bus' },
  { id: 'restaurantes', nombre: 'Restaurantes', icono: 'comida' },
  { id: 'compras', nombre: 'Centros comerciales', icono: 'bolsa' },
  { id: 'diversion', nombre: 'Diversión', icono: 'bandera' },
  { id: 'noche', nombre: 'Vida nocturna', icono: 'musica' },
];

export const LUGARES = [
  {
    id: 'tiuma',
    destacado: true, // lugar estrella: pin grande con foto
    nombre: 'Tiuma Park',
    frase: 'Parque temático del llano',
    categoria: 'parques',
    icono: 'agua',
    arte: 'agua',
    coords: [-73.49622, 4.05397], // ubicación real: km 15 vía Puerto López
    fotoPortada: '/Tiuma park/tiuma-portada.jpg', // foto en la tarjeta y arriba en la ficha
    fotoPin: '/Tiuma park/tiuma-pin.jpg', // foto en la bolita del mapa (de 'Entrada tropical al Parque Tiuma.png')
    // km y min se calculan solos con la ruta desde el hotel
    descripcion: 'Parque temático para pasar el día en familia, con agua, juegos y cultura del llano.',
    actividades: [
      { icono: 'agua', texto: 'Piscinas' },
      { icono: 'herradura', texto: 'Caballos' },
      { icono: 'musica', texto: 'Shows' },
      { icono: 'comida', texto: 'Comida' },
    ],
    horario: '[HORARIO]',
    precio: '[PRECIO]',
    tip: 'Lleva bloqueador y ropa de cambio.',
  },
  {
    id: 'ocarros',
    destacado: true, // lugar estrella: pin grande con foto
    nombre: 'Bioparque Los Ocarros',
    frase: 'Fauna de la Orinoquia',
    categoria: 'naturaleza',
    icono: 'ave',
    arte: 'garza',
    coords: [-73.608288, 4.186711], // ubicación real (Google Maps)
    fotoPortada: '/bioparque los ocarros/los ocarros.jpeg', // foto grande arriba en la ficha del lugar
    fotoPin: '/bioparque los ocarros/ocarros-logo-pin.jpg', // logo en la bolita del mapa (de 'portada logo.PNG')
    // Fotos y videos de la sección "Así se ve". Están en public/bioparque los ocarros/
    galeria: [
      { tipo: 'foto', src: '/bioparque los ocarros/los ocarros.jpeg', texto: 'Entrada al Bioparque' },
      { tipo: 'video', src: '/bioparque los ocarros/ocarros-video-1.mp4', poster: '/bioparque los ocarros/ocarros-video-1-portada.jpg', texto: 'Recorrido por el Bioparque' },
      { tipo: 'foto', src: '/bioparque los ocarros/puma.jpeg', texto: 'Jaguar' },
      { tipo: 'video', src: '/bioparque los ocarros/ocarros-video-2.mp4', poster: '/bioparque los ocarros/ocarros-video-2-portada.jpg' },
      { tipo: 'foto', src: '/bioparque los ocarros/persosos.jpeg' },
      { tipo: 'foto', src: '/bioparque los ocarros/imagen animal .PNG', texto: 'Nutria' },
      { tipo: 'foto', src: '/bioparque los ocarros/video 3 .PNG', texto: 'Bienparado' },
    ],
    // km y min se calculan solos con la ruta desde el hotel
    descripcion: 'Conoce de cerca los animales de la Orinoquia en un recorrido entre naturaleza.',
    actividades: [
      { icono: 'ave', texto: 'Aves' },
      { icono: 'hoja', texto: 'Senderos' },
      { icono: 'agua', texto: 'Lagos' },
      { icono: 'camara', texto: 'Fotos' },
    ],
    horario: '[HORARIO]',
    precio: '[PRECIO]',
    tip: 'Ve temprano: los animales están más activos.',
  },
  {
    id: 'piedra',
    destacado: true, // lugar estrella: pin grande con foto
    nombre: 'Piedra del Amor',
    frase: 'Mirador',
    categoria: 'atardeceres',
    icono: 'sol',
    arte: 'atardecer',
    coords: [-73.6788, 4.16991], // ubicación real: Buenavista, vía antigua a Bogotá km 7
    fotoPortada: '/mirador piedra del amor/imagen 4.PNG', // foto grande arriba en la ficha (la rana acostada)
    fotoPin: '/mirador piedra del amor/piedra-pin.jpg', // foto en la bolita del mapa (de 'imagen 4.PNG')
    // Fotos y videos de la sección "Así se ve". Están en public/mirador piedra del amor/
    galeria: [
      { tipo: 'foto', src: '/mirador piedra del amor/piedra-caballos.jpg' },
      { tipo: 'video', src: '/mirador piedra del amor/piedra-video.mp4', poster: '/mirador piedra del amor/piedra-video-portada.jpg' },
      { tipo: 'foto', src: '/mirador piedra del amor/imagen 1 .PNG' },
      { tipo: 'foto', src: '/mirador piedra del amor/imagen 4.PNG' },
    ],
    descripcion: 'Un mirador para ver caer el sol sobre el llano. El cierre perfecto del día.',
    actividades: [
      { icono: 'sol', texto: 'Atardecer' },
      { icono: 'camara', texto: 'Fotos' },
    ],
    horario: '[HORARIO]',
    precio: '[PRECIO]',
    tip: 'Llega 30 minutos antes del atardecer.',
  },
  // ─── Restaurantes ───
  {
    id: 'pachamama',
    destacado: true, // lugar estrella: pin grande con foto
    nombre: 'Pachamama Gastrobar',
    frase: 'Gastrobar campestre',
    categoria: 'restaurantes',
    icono: 'comida',
    arte: 'atardecer',
    coords: [-73.634926, 4.172007], // antigua vía Villavicencio - Restrepo
    instagram: 'https://www.instagram.com/pachamama_gastrobar/', // bolita de Instagram en la ficha
    fotoPin: '/pachamama/pachamama-pin.jpg', // logo en la bolita del mapa
    fotoPortada: '/pachamama/pachamama-portada.jpg', // foto grande arriba en la ficha
    posicionPortada: 'center 78%', // sube la foto para que el logo naranja quede arriba (más % = más arriba)
    // Fotos y videos de "Así se ve". Están en public/pachamama/
    galeria: [
      { tipo: 'foto', src: '/pachamama/pachamama-local.jpg' },
      { tipo: 'video', src: '/pachamama/pachamama-video-1.mp4', poster: '/pachamama/pachamama-video-1-portada.jpg' },
      { tipo: 'foto', src: '/pachamama/pachamama-comida.jpg' },
      { tipo: 'foto', src: '/pachamama/pachamama-brindis.jpg' },
      { tipo: 'video', src: '/pachamama/pachamama-video-2.mp4', poster: '/pachamama/pachamama-video-2-portada.jpg' },
      { tipo: 'foto', src: '/pachamama/pachamama-jardin.jpg' },
    ],
    descripcion: 'Gastrobar campestre en la antigua vía a Restrepo, con cerveza artesanal, cocina colombiana e internacional y vista a la ciudad.',
    actividades: [
      { icono: 'comida', texto: 'Comida' },
      { icono: 'musica', texto: 'Ambiente' },
      { icono: 'sol', texto: 'Vista' },
    ],
    horario: 'Mié a lun · desde 5 p. m.',
    precio: null,
    tip: 'Fines de semana abre hasta la 1 a. m.',
  },
  {
    id: 'avemaria',
    destacado: true, // lugar estrella: pin grande con foto
    nombre: 'Ave María',
    frase: 'Picadas y parrilla',
    categoria: 'restaurantes',
    icono: 'comida',
    arte: 'atardecer',
    coords: [-73.643121, 4.173567], // antigua vía Villavicencio - Restrepo
    instagram: 'https://www.instagram.com/avemaria_villavicencio/', // bolita de Instagram en la ficha
    fotoPin: '/ave maria/avemaria-pin.jpg', // logo en la bolita del mapa (de 'portada logo .PNG')
    fotoPortada: '/ave maria/avemaria-local.jpg', // foto grande arriba en la ficha
    // Fotos y videos de "Así se ve". Están en public/ave maria/
    galeria: [
      { tipo: 'foto', src: '/ave maria/avemaria-portada.jpg' },
      { tipo: 'video', src: '/ave maria/avemaria-video-1.mp4', poster: '/ave maria/avemaria-video-1-portada.jpg' },
      { tipo: 'foto', src: '/ave maria/avemaria-picada.jpg', texto: 'Picada' },
      { tipo: 'video', src: '/ave maria/avemaria-video-2.mp4', poster: '/ave maria/avemaria-video-2-portada.jpg' },
      { tipo: 'foto', src: '/ave maria/avemaria-local.jpg' },
      { tipo: 'video', src: '/ave maria/avemaria-video-3.mp4', poster: '/ave maria/avemaria-video-3-portada.jpg' },
      { tipo: 'video', src: '/ave maria/avemaria-video-4.mp4', poster: '/ave maria/avemaria-video-4-portada.jpg' },
    ],
    descripcion: 'Restaurante campestre de comida tradicional colombiana: picadas a tu gusto, carnes a la parrilla y música en vivo.',
    actividades: [
      { icono: 'comida', texto: 'Picadas' },
      { icono: 'musica', texto: 'Música en vivo' },
    ],
    horario: 'Mar a dom · desde las 4 p. m.',
    precio: null,
    tip: 'Pide la picada armada a tu gusto.',
  },
  // Kilombo (restaurante argentino): falta la ubicación exacta. Cuando la tengas, quita las // de este bloque.
  // {
  //   id: 'kilombo',
  //   nombre: 'Kilombo',
  //   frase: 'Restaurante argentino',
  //   categoria: 'restaurantes',
  //   icono: 'comida',
  //   arte: 'ciudad',
  //   coords: [-73.6290, 4.1420], // TODO: ubicación por confirmar (pásame el punto de Google Maps)
  //   descripcion: 'Cocina argentina: cortes a la parrilla y empanadas.',
  //   actividades: [{ icono: 'comida', texto: 'Parrilla' }],
  //   horario: '[HORARIO]',
  //   precio: null,
  //   tip: null,
  // },
  // ─── Centros comerciales ───
  {
    id: 'viva',
    nombre: 'Viva Villavicencio',
    frase: 'Centro comercial',
    categoria: 'compras',
    icono: 'bolsa',
    arte: 'ciudad',
    coords: [-73.6387639, 4.1247796], // Calle 7 # 45-185
    descripcion: 'Centro comercial con tiendas, Éxito, cine y plazoleta de comidas.',
    actividades: [
      { icono: 'bolsa', texto: 'Tiendas' },
      { icono: 'comida', texto: 'Comidas' },
    ],
    horario: 'Lun a sáb 10 a. m. – 9 p. m. · Dom 11 a. m. – 8 p. m.',
    precio: 'Gratis',
    tip: null,
  },
  {
    id: 'primavera',
    nombre: 'Primavera Urbana',
    frase: 'Centro comercial',
    categoria: 'compras',
    icono: 'bolsa',
    arte: 'ciudad',
    coords: [-73.64019, 4.13374], // Calle 15 # 40-01 (Av. Circunvalar)
    descripcion: 'El centro comercial más grande de la ciudad: tiendas, Cinemark, restaurantes y zonas verdes.',
    actividades: [
      { icono: 'bolsa', texto: 'Tiendas' },
      { icono: 'camara', texto: 'Cine' },
      { icono: 'comida', texto: 'Comidas' },
    ],
    horario: '10 a. m. – 8 p. m.',
    precio: 'Gratis',
    tip: null,
  },
  {
    id: 'unico',
    nombre: 'Único Outlet',
    frase: 'Centro comercial outlet',
    categoria: 'compras',
    icono: 'bolsa',
    arte: 'ciudad',
    coords: [-73.624838, 4.1287905], // Carrera 22 # 8C-67, Av. Puerto López
    descripcion: 'Centro comercial tipo outlet con marcas a buen precio, sobre la avenida Puerto López.',
    actividades: [{ icono: 'bolsa', texto: 'Outlet' }],
    horario: '10 a. m. – 8 p. m.',
    precio: 'Gratis',
    tip: null,
  },
  // ─── Diversión ───
  {
    id: 'lagunaviva',
    nombre: 'Laguna Viva Karts',
    frase: 'Kartódromo',
    categoria: 'diversion',
    icono: 'bandera',
    arte: 'agua',
    coords: [-73.506031, 4.11486], // Kartódromo Laguna Viva, vía alterna a Puerto López
    descripcion: 'Pista de karts de más de 1 km para correr con amigos o en familia.',
    actividades: [{ icono: 'bandera', texto: 'Karts' }],
    horario: '[HORARIO]',
    precio: '[PRECIO]',
    tip: null,
  },
  // ─── Vida nocturna ───
  {
    id: 'capachos',
    destacado: true, // lugar estrella: pin grande con foto
    nombre: 'Los Capachos',
    frase: 'Rumba y comida llanera',
    categoria: 'noche',
    icono: 'musica',
    arte: 'atardecer',
    coords: [-73.65674, 4.10509], // Km 4 vía Acacías
    instagram: 'https://www.instagram.com/loscapachos/', // bolita de Instagram en la ficha
    fotoPin: '/capachos/capachos-pin.jpg', // logo en la bolita del mapa (de 'IMG_5590.PNG')
    fotoPortada: '/capachos/capachos-portada.jpg', // foto grande arriba en la ficha (sacada de un video)
    // Videos de "Así se ve". Están en public/capachos/
    galeria: [
      { tipo: 'video', src: '/capachos/capachos-video-1.mp4', poster: '/capachos/capachos-video-1-portada.jpg' },
      { tipo: 'video', src: '/capachos/capachos-video-2.mp4', poster: '/capachos/capachos-video-2-portada.jpg' },
      { tipo: 'video', src: '/capachos/capachos-video-3.mp4', poster: '/capachos/capachos-video-3-portada.jpg' },
    ],
    descripcion: 'La discoteca más tradicional de Villavicencio, con más de 20 años: música, picadas y mamona.',
    actividades: [
      { icono: 'musica', texto: 'Rumba' },
      { icono: 'comida', texto: 'Picadas' },
    ],
    horario: 'En la noche',
    precio: null,
    tip: 'Ideal para cerrar la noche llanera.',
  },
];

// Planes armados. "hora: 'atardecer'" usa la hora real del atardecer de hoy.
export const PLANES = [
  {
    id: 'dia',
    nombre: 'Día completo',
    titulo: 'Un día de llano',
    paradas: [
      { hora: '9:00 a. m.', lugar: 'ocarros' },
      { hora: '12:30 p. m.', titulo: 'Almuerzo llanero', frase: '[RESTAURANTE RECOMENDADO]', icono: 'comida' },
      { hora: 'atardecer', lugar: 'piedra' },
    ],
  },
];

export const EXPERIENCIA_HOTEL = {
  etiqueta: 'Solo en el Rosalinda',
  titulo: 'Cabalgata al atardecer',
  mensajeWhatsapp: 'Hola, quiero reservar la cabalgata al atardecer.',
};

// Ficha del hotel (se abre al tocar su pin en el mapa)
export const HOTEL_FICHA = {
  id: 'hotel',
  nombre: 'Hotel Rosalinda',
  frase: 'Campestre del Llano · Cabalgatas',
  categoria: 'hotel',
  icono: 'hotel',
  arte: 'atardecer',
  coords: HOTEL.coords,
  fotoPortada: '/hotel rosalinda.jpeg',
  descripcion: 'Tu casa en el Llano. Vive una cabalgata por la sabana al atardecer, con los colores del llano.',
  actividades: [
    { icono: 'herradura', texto: 'Cabalgata' },
    { icono: 'sol', texto: 'Atardecer' },
    { icono: 'hotel', texto: 'Hospedaje' },
  ],
  horario: '[HORARIO DE CABALGATAS]',
  precio: '[PRECIO DE LA CABALGATA]',
  tip: null,
};

export const lugarPorId = (id) => (id === 'hotel' ? HOTEL_FICHA : LUGARES.find((l) => l.id === id));
