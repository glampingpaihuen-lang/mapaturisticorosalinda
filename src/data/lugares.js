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
  subtitulo: 'Tu punto de partida',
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
];

export const LUGARES = [
  {
    id: 'tiuma',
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
    nombre: 'Bioparque Los Ocarros',
    frase: 'Fauna de la Orinoquia',
    categoria: 'naturaleza',
    icono: 'ave',
    arte: 'garza',
    coords: [-73.608288, 4.186711], // ubicación real (Google Maps)
    fotoPortada: '/bioparque los ocarros/los ocarros.jpeg', // foto grande arriba en la ficha del lugar
    fotoPin: '/bioparque los ocarros/los-ocarros-pin.jpg', // foto en la bolita del mapa (versión pequeña de 'los ocarros.jpeg')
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

export const lugarPorId = (id) => LUGARES.find((l) => l.id === id);
