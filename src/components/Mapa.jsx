import { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { HOTEL, LUGARES } from '../data/lugares.js';
import { iconoSvg } from './Icono.jsx';

// Mapa base gratuito (el mismo proveedor que ya usan). Lo recoloreamos al cargar.
const ESTILO = 'https://tiles.openfreemap.org/styles/positron';

// Paleta llanera para el mapa base
const COLORES = {
  fondo: '#EEE5CF',
  agua: '#9FCAD6',
  rio: '#8FC1CF',
  verde: '#D6DDB2',
  urbano: '#E6DBC2',
  edificio: '#DDD0B3',
  via: '#FFFFFF',
  borde: '#D6C7A3',
  texto: '#5E5440',
  halo: '#F7F1E3',
};

function pintarLlanero(mapa) {
  const capas = mapa.getStyle()?.layers || [];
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
      else if (/park|wood|forest|grass|landcover|scrub|farm|meadow|wetland|nature/.test(id)) pintar('fill-color', COLORES.verde);
      else if (/building/.test(id)) pintar('fill-color', COLORES.edificio);
      else if (/residential|landuse|urban|industrial|commercial/.test(id)) pintar('fill-color', COLORES.urbano);
    } else if (capa.type === 'line') {
      if (/water|river|stream|canal/.test(id)) pintar('line-color', COLORES.rio);
      else if (/casing|outline/.test(id)) pintar('line-color', COLORES.borde);
      else if (/road|highway|street|motorway|trunk|primary|secondary|tertiary|minor|bridge|tunnel|path|track/.test(id)) pintar('line-color', COLORES.via);
      else if (/boundary|admin/.test(id)) pintar('line-color', '#CBB98F');
    } else if (capa.type === 'symbol') {
      if (/poi/.test(id)) {
        try {
          mapa.setLayoutProperty(capa.id, 'visibility', 'none');
        } catch {
          /* nada */
        }
        continue;
      }
      pintar('text-color', COLORES.texto);
      pintar('text-halo-color', COLORES.halo);
    }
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
  el.className = 'pin';
  el.setAttribute('aria-label', lugar.nombre);
  el.innerHTML = `
    <span class="pin__circulo">${lugar.fotoPin ? `<img src="${encodeURI(lugar.fotoPin)}" alt="" />` : iconoSvg(lugar.icono, { size: 18, grosor: 2.2 })}</span>
    <span class="pin__etiqueta">${lugar.nombre}</span>`;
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

export default function Mapa({ lugares, seleccionado, onSeleccionar, ruta, padding, mapaRef }) {
  const contenedor = useRef(null);
  const mapa = useRef(null);
  const marcadores = useRef(new Map());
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
        id: 'ruta-halo',
        type: 'line',
        source: 'ruta',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': '#FFFFFF', 'line-width': 10, 'line-opacity': 0.85 },
      });
      m.addLayer({
        id: 'ruta',
        type: 'line',
        source: 'ruta',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': '#C8501A', 'line-width': 5, 'line-dasharray': [0, 2] },
      });
      setListo(true);
    });

    const pinHotel = crearPinHotel();
    new maplibregl.Marker({ element: pinHotel, anchor: 'center' }).setLngLat(HOTEL.coords).addTo(m);
    pinHotel.style.zIndex = '3';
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
  }, [lugares]);

  // Resaltar el pin seleccionado
  useEffect(() => {
    for (const [id, marcador] of marcadores.current) {
      const el = marcador.getElement();
      const activo = id === seleccionado;
      el.classList.toggle('pin--activo', activo);
      el.style.zIndex = activo ? '5' : '';
    }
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
