# Descubre Villavicencio · Mapa turístico del Hotel Rosalinda

Mapa turístico llanero para los huéspedes del Hotel Rosalinda Campestre del Llano.
Hecho con **Vite + React + MapLibre** (mapa gratuito de OpenFreeMap, sin API key).

## Correrlo en tu computador

```bash
npm install
npm run dev
```

Abre la dirección que sale en la terminal (normalmente http://localhost:5173).
Para verlo en tu celular, conecta el celular al mismo WiFi y abre la dirección "Network" que muestra la terminal.

## Qué editar

Todo el contenido está en **`src/data/lugares.js`**:

- `HOTEL.coords`: coordenada exacta del hotel. **Las coordenadas que vienen son aproximadas**; pon las reales que ya tienen.
- `HOTEL.whatsapp`: número de WhatsApp del hotel (con indicativo, sin + ni espacios, ej. `573101234567`).
- `LUGARES`: cada lugar con su nombre, frase, categoría, coordenadas `[longitud, latitud]`, distancia, horario, precio y tip.
  - Si un lugar no tiene `km` y `min`, se calculan solos con la ruta por carretera.
  - Para usar una foto real en vez de la ilustración: guarda la imagen en `public/fotos/` y pon `foto: '/fotos/nombre.jpg'`.
  - Los textos entre corchetes como `[HORARIO]` o `[PRECIO]` son para que los reemplacen con el dato real.
- `PLANES`: los planes armados. Usa `hora: 'atardecer'` para que tome la hora real del atardecer de ese día.
- `EXPERIENCIA_HOTEL`: la experiencia del hotel que aparece en Planes (la cabalgata).

Colores y estilos: `src/styles.css` (arriba están las variables de la paleta llanera).

## Qué hace

- **Móvil** (pantallas de menos de 900 px):
  - Mapa a pantalla completa con cabecera de atardecer y filtros por categoría.
  - Carrusel de lugares: al deslizarlo, el mapa sigue a la tarjeta del centro.
  - Ficha de cada lugar con "Cómo llegar" (Google Maps / Waze) y "¿Te llevamos?" por WhatsApp.
  - Pestañas de Planes, Guardados (se guardan en el celular del turista) y Hotel.
- **Web**: panel lateral con búsqueda, lista y plan del día, y el mapa con la tarjeta del lugar seleccionado.
- **Ruta por carretera** desde el hotel, dibujada con el servidor público de OSRM. Si no responde, dibuja una línea recta.
- **Hora del atardecer** calculada para el día, con la librería `suncalc`.

## Publicar en Vercel

Sube la carpeta a GitHub y en Vercel importa el repositorio. Vercel detecta Vite solo:
- Build command: `npm run build`
- Output directory: `dist`

Para producción con muchas visitas, conviene cambiar el servidor público de rutas (OSRM) por uno propio o un servicio con API key, porque el público es solo para pruebas.
