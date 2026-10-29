import { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { HOTEL, LUGARES } from '../data/lugares.js';
import { iconoSvg } from './Icono.jsx';
import { renderToStaticMarkup } from 'react-dom/server';
import { ArteLugar } from './Ilustraciones.jsx';

// Mapa base gratuito (el mismo proveedor que ya usan). Lo recoloreamos al cargar.
const ESTILO = 'https://tiles.openfreemap.org/styles/positron';

// Estilos del mapa. Para cambiar de estilo, cambia la letra de ESTILO_MAPA ('A', 'B' o 'G').
const ESTILO_MAPA = 'G';

const ESTILOS = {
  // A — Crema y salvia: elegante y sobrio
  A: {
    fondo: '#F3EEE3', agua: '#A9C4CF', rio: '#98B7C4', verde: '#CCD5BC', bosque: '#BCC8A8',
    urbano: '#EAE3D4', edificio: '#DED5C2', via: '#FFFFFF', borde: '#DCD2BF',
    viaPrincipal: '#FCF7EC', bordePrincipal: '#C7B796', limite: '#C9BDA6',
    texto: '#3B3832', textoAgua: '#5F7F8C', halo: '#F7F3EA',
    sombra: '#7E6E58', luz: '#FFFDF7', acento: '#8F7F66', relieve: 0.32,
  },
  // B — Atardecer suave: arena dorada, verde oliva, ríos verde azulado y vías crema
  B: {
    fondo: '#F2E6CC', agua: '#93BFBA', rio: '#82B1AC', verde: '#CFCB9F', bosque: '#BDBC8C',
    urbano: '#EBDDC1', edificio: '#E0CDAA', via: '#FFF9EC', borde: '#DAC69C',
    viaPrincipal: '#FFF3DA', bordePrincipal: '#C9A468', limite: '#CDB385',
    texto: '#4A3A28', textoAgua: '#4C7B77', halo: '#F8EFDC',
    sombra: '#7A5A3A', luz: '#FFF7E8', acento: '#8E6C47', relieve: 0.38,
  },
  // G — Como Google Maps (relieve): verde claro, ríos azul cielo, ciudad gris, vías principales gris azulado
  G: {
    fondo: '#D4EACD', agua: '#A9D0F5', rio: '#8EC2F0', verde: '#C6E3BD', bosque: '#BBDDB1',
    urbano: '#E3E5E8', edificio: '#D6D9DE', via: '#BFC5CC', borde: '#AEB4BC',
    viaPrincipal: '#9AA4B2', bordePrincipal: '#8893A2', limite: '#B5BBC3',
    texto: '#3C4043', textoAgua: '#3D78B4', halo: '#FFFFFF',
    sombra: '#5D7A5B', luz: '#FFFFFF', acento: '#6C8A69', relieve: 0, // sin relieve de montañas
  },
};
const COLORES = ESTILOS[ESTILO_MAPA];

// Relieve de la cordillera (modelo de elevación gratuito, sin cuenta)
const RELIEVE = {
  type: 'raster-dem',
  tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
  encoding: 'terrarium',
  tileSize: 256,
  maxzoom: 14,
  attribution: 'Relieve: Mapzen / AWS Terrain Tiles',
};

function pintarLlanero(mapa) {
  const capas = mapa.getStyle()?.layers || [];
  let primeraLinea = null;
  for (const capa of capas) {
    const id = capa.id.toLowerCase();
    const pintar = (prop, valor) => {
      try {
        mapa.setPaintProperty(capa.id, prop, valor);
      } catch {
        /* esa capa no tiene esa propiedad */
      }
    };
    if (capa.type === 'background') pintar('background-color', COLORES.fondo);
    else if (capa.type === 'fill') {
      if (/water|ocean|lake|river/.test(id)) pintar('fill-color', COLORES.agua);
      else if (/wood|forest/.test(id)) pintar('fill-color', COLORES.bosque);
      else if (/park|grass|landcover|scrub|farm|meadow|wetland|nature/.test(id)) pintar('fill-color', COLORES.verde);
      else if (/building/.test(id)) pintar('fill-color', COLORES.edificio);
      else if (/residential|landuse|urban|industrial|commercial/.test(id)) pintar('fill-color', COLORES.urbano);
    } else if (capa.type === 'line') {
      if (!primeraLinea && !/water|river|stream|canal/.test(id)) primeraLinea = capa.id;
      const principal = /motorway|trunk|primary|major/.test(id);
      if (/water|river|stream|canal/.test(id)) pintar('line-color', COLORES.rio);
      else if (/casing|outline/.test(id)) pintar('line-color', principal ? COLORES.bordePrincipal : COLORES.borde);
      else if (/road|highway|street|motorway|trunk|primary|secondary|tertiary|minor|bridge|tunnel|path|track/.test(id))
        pintar('line-color', principal ? COLORES.viaPrincipal : COLORES.via);
      else if (/boundary|admin/.test(id)) pintar('line-color', COLORES.limite);
    } else if (capa.type === 'symbol') {
      if (/poi/.test(id)) {
        try {
          mapa.setLayoutProperty(capa.id, 'visibility', 'none');
        } catch {
          /* nada */
        }
        continue;
      }
      const agua = /water|ocean|lake|river/.test(id);
      pintar('text-color', agua ? COLORES.textoAgua : COLORES.texto);
      pintar('text-halo-color', COLORES.halo);
      pintar('text-halo-width', 1.4);
    }
  }

  // Relieve suave en tonos tierra, debajo de las vías y los nombres (solo si el estilo lo usa)
  if (!COLORES.relieve) return;
  try {
    if (!mapa.getSource('relieve')) mapa.addSource('relieve', RELIEVE);
    if (!mapa.getLayer('relieve')) {
      mapa.addLayer(
        {
          id: 'relieve',
          type: 'hillshade',
          source: 'relieve',
          paint: {
            'hillshade-exaggeration': COLORES.relieve,
            'hillshade-shadow-color': COLORES.sombra,
            'hillshade-highlight-color': COLORES.luz,
            'hillshade-accent-color': COLORES.acento,
            'hillshade-illumination-direction': 315,
          },
        },
        primeraLinea || undefined
      );
    }
  } catch {
    /* si el relieve no carga, el mapa sigue funcionando sin él */
  }
}

// Foto del hotel en el pin del mapa (está en /public)
const FOTO_HOTEL = '/hotel-rosalinda-pin.jpg'; // versión pequeña y nítida de 'hotel rosalinda.jpeg'

function crearPinHotel() {
  const el = document.createElement('div');
  el.className = 'pin-hotel';
  el.innerHTML = `
    <span class="pin-hotel__pulso"></span>
    <span class="pin-hotel__circulo"><img src="${encodeURI(FOTO_HOTEL)}" alt="${HOTEL.nombre}" /></span>
    <span class="pin-hotel__insignia">${iconoSvg('hotel', { size: 16, color: '#FFFFFF', grosor: 2.2 })}</span>
    <span class="pin-hotel__etiqueta"><strong>${HOTEL.nombre.toUpperCase()}</strong><em>${HOTEL.subtitulo}</em></span>`;
  return el;
}

function crearPinLugar(lugar, alClic) {
  const el = document.createElement('button');
  el.type = 'button';
  el.setAttribute('aria-label', lugar.nombre);
  // Todos los lugares con el mismo estilo del pin del hotel:
  // bolita grande (foto, o la ilustración si aún no tiene foto), bolita verde con ícono y nombre al lado
  const contenido = lugar.fotoPin
    ? `<img src="${encodeURI(lugar.fotoPin)}" alt="" />`
    : renderToStaticMarkup(<ArteLugar tipo={lugar.arte} alt="" className="pin-foto__arte" />);
  el.className = 'pin-hotel pin-foto';
  el.innerHTML = `
    <span class="pin-hotel__circulo">${contenido}</span>
    <span class="pin-hotel__insignia">${iconoSvg(lugar.icono, { size: 16, color: '#FFFFFF', grosor: 2.2 })}</span>
    <span class="pin-hotel__etiqueta"><strong>${lugar.nombre.toUpperCase()}</strong><em>${lugar.frase}</em></span>`;
  el.addEventListener('click', (e) => {
    e.stopPropagation();
    alClic(lugar.id);
  });
  return el;
}

function limitesDe(puntos) {
  return puntos.reduce((b, p) => b.extend(p), new maplibregl.LngLatBounds(puntos[0], puntos[0]));
}

// Si la pantalla es baja (celular con barras del navegador), reduce el margen
// para que siempre quede espacio para el mapa y el encuadre no falle.
function paddingSeguro(m, p) {
  const { clientWidth: ancho, clientHeight: alto } = m.getContainer();
  const r = { ...p };
  const libreV = Math.max(alto - 90, 0);
  if (r.top + r.bottom > libreV) {
    const f = libreV / (r.top + r.bottom);
    r.top = Math.floor(r.top * f);
    r.bottom = Math.floor(r.bottom * f);
  }
  const libreH = Math.max(ancho - 90, 0);
  if (r.left + r.right > libreH) {
    const f = libreH / (r.left + r.right);
    r.left = Math.floor(r.left * f);
    r.right = Math.floor(r.right * f);
  }
  return r;
}

// El nombre va siempre a la derecha del pin (como el del hotel).
// Si choca con el nombre de otro pin, se corre un poco hacia arriba o hacia abajo
// para que los dos se lean. Orden: lugar seleccionado, luego el hotel, luego el resto.
const choca = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

function acomodarEtiquetas(elementos) {
  const alto = document.documentElement.clientHeight;
  const aceptadas = [];
  for (const el of elementos) {
    const etiqueta = el.querySelector('.pin-hotel__etiqueta');
    if (!etiqueta) continue;
    etiqueta.classList.remove('etiqueta-oculta');
    etiqueta.classList.add('lado-der');
    etiqueta.style.setProperty('--dy', '0px');
    const base = etiqueta.getBoundingClientRect();
    const mover = (dy) => ({ left: base.left, right: base.right, top: base.top + dy, bottom: base.bottom + dy });
    let dy = 0;
    for (let intento = 0; intento < 6; intento++) {
      const r = mover(dy);
      const otra = aceptadas.find((o) => choca(r, o));
      if (!otra) break;
      // correr hacia el lado que menos haya que moverse (sin salirse de la pantalla)
      const abajo = otra.bottom + 4 - r.top;
      const arriba = otra.top - 4 - r.bottom;
      const puedeArriba = base.top + dy + arriba > 60;
      dy += Math.abs(arriba) < abajo && puedeArriba ? arriba : abajo;
      if (base.bottom + dy > alto - 10) break;
    }
    etiqueta.style.setProperty('--dy', `${dy}px`);
    aceptadas.push(mover(dy));
  }
}

export default function Mapa({ lugares, seleccionado, onSeleccionar, ruta, padding, mapaRef }) {
  const contenedor = useRef(null);
  const mapa = useRef(null);
  const marcadores = useRef(new Map());
  const pinHotelRef = useRef(null);
  const seleccionRef = useRef(seleccionado);
  seleccionRef.current = seleccionado;
  const acomodar = useRef(() => {});
  const alClic = useRef(onSeleccionar);
  const [listo, setListo] = useState(false);
  alClic.current = onSeleccionar;

  // Crear el mapa una sola vez
  useEffect(() => {
    const m = new maplibregl.Map({
      container: contenedor.current,
      style: ESTILO,
      // Vista inicial: el hotel y todos los lugares
      center: HOTEL.coords,
      zoom: 11,
      attributionControl: false,
      dragRotate: false,
      pitchWithRotate: false,
    });
    m.touchZoomRotate.disableRotation();
    // Encuadre inicial de una vez (sin esperar a que cargue el estilo del mapa)
    m.fitBounds(limitesDe([HOTEL.coords, ...LUGARES.map((l) => l.coords)]), { padding: paddingSeguro(m, padding), duration: 0 });
    m.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');

    m.on('load', () => {
      pintarLlanero(m);
      m.fitBounds(limitesDe([HOTEL.coords, ...LUGARES.map((l) => l.coords)]), { padding: paddingSeguro(m, padding), duration: 0 });
      m.addSource('ruta', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
      m.addLayer({
        id: 'ruta-sombra',
        type: 'line',
        source: 'ruta',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': 'rgba(40, 30, 20, 0.18)',
          'line-width': ['interpolate', ['linear'], ['zoom'], 9, 5, 15, 9],
          'line-blur': 3,
          'line-translate': [0, 1.5],
        },
      });
      // Caminito: línea blanca fina con trazos cortos encima
      m.addLayer({
        id: 'ruta-halo',
        type: 'line',
        source: 'ruta',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': '#FFFFFF', 'line-width': ['interpolate', ['linear'], ['zoom'], 9, 3.5, 15, 6.5] },
      });
      m.addLayer({
        id: 'ruta',
        type: 'line',
        source: 'ruta',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': '#D2602B',
          'line-width': ['interpolate', ['linear'], ['zoom'], 9, 1.6, 15, 3],
          'line-dasharray': [1.6, 1.8],
        },
      });
      setListo(true);
    });

    const pinHotel = crearPinHotel();
    new maplibregl.Marker({ element: pinHotel, anchor: 'center' }).setLngLat(HOTEL.coords).addTo(m);
    pinHotel.style.zIndex = '6';
    pinHotelRef.current = pinHotel;

    // Reacomodar los nombres cada vez que el mapa se mueve o hace zoom
    let pendiente = false;
    acomodar.current = () => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(() => {
        pendiente = false;
        const sel = seleccionRef.current;
        const lista = [];
        const marc = marcadores.current;
        if (sel && marc.get(sel)) lista.push(marc.get(sel).getElement());
        lista.push(pinHotel);
        for (const [id, mk] of marc) if (id !== sel) lista.push(mk.getElement());
        acomodarEtiquetas(lista);
      });
    };
    m.on('move', () => acomodar.current());
    m.on('resize', () => acomodar.current());
    m.on('click', () => alClic.current?.(null));

    mapa.current = m;
    if (mapaRef) mapaRef.current = m;
    return () => {
      m.remove();
      marcadores.current.clear();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Pines de los lugares visibles según la categoría
  useEffect(() => {
    const m = mapa.current;
    if (!m) return;
    const visibles = new Set(lugares.map((l) => l.id));
    for (const [id, marcador] of marcadores.current) {
      if (!visibles.has(id)) {
        marcador.remove();
        marcadores.current.delete(id);
      }
    }
    for (const lugar of lugares) {
      if (marcadores.current.has(lugar.id)) continue;
      const el = crearPinLugar(lugar, (id) => alClic.current?.(id));
      const marcador = new maplibregl.Marker({ element: el, anchor: 'center' }).setLngLat(lugar.coords).addTo(m);
      marcadores.current.set(lugar.id, marcador);
    }
    acomodar.current();
  }, [lugares]);

  // Resaltar el pin seleccionado
  useEffect(() => {
    for (const [id, marcador] of marcadores.current) {
      const el = marcador.getElement();
      const activo = id === seleccionado;
      el.classList.toggle('pin--activo', activo);
      el.style.zIndex = activo ? '7' : '';
    }
    acomodar.current();
  }, [seleccionado, lugares]);

  // Dibujar la ruta
  useEffect(() => {
    const m = mapa.current;
    if (!m || !listo) return;
    const fuente = m.getSource('ruta');
    if (!fuente) return;
    fuente.setData(
      ruta
        ? { type: 'Feature', properties: {}, geometry: ruta.geometry }
        : { type: 'FeatureCollection', features: [] }
    );
  }, [ruta, listo]);

  // Encuadrar hotel + lugar seleccionado
  useEffect(() => {
    const m = mapa.current;
    if (!m || !seleccionado) return;
    const lugar = lugares.find((l) => l.id === seleccionado);
    if (!lugar) return;
    const puntos = [HOTEL.coords, lugar.coords, ...(ruta?.geometry?.coordinates || [])];
    m.fitBounds(limitesDe(puntos), { padding: paddingSeguro(m, padding), maxZoom: 14, duration: 900 });
  }, [seleccionado, ruta, padding]); // eslint-disable-line react-hooks/exhaustive-deps

  return <div ref={contenedor} className="mapa" />;
}

// Controles que usan el mapa desde fuera
export function irAlHotel(m) {
  m?.flyTo({ center: HOTEL.coords, zoom: 13, duration: 900 });
}

let marcadorUsuario = null;
export function irAMiUbicacion(m) {
  if (!m || !navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      const p = [coords.longitude, coords.latitude];
      if (!marcadorUsuario) {
        const el = document.createElement('div');
        el.className = 'pin-usuario';
        marcadorUsuario = new maplibregl.Marker({ element: el });
      }
      marcadorUsuario.setLngLat(p).addTo(m);
      m.flyTo({ center: p, zoom: 14, duration: 900 });
    },
    () => {},
    { enableHighAccuracy: true, timeout: 8000 }
  );
}
