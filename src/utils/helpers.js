import SunCalc from 'suncalc';
import { HOTEL } from '../data/lugares.js';

// Hora del atardecer de hoy en el hotel, ej. "5:47 p. m."
export function horaAtardecer(fecha = new Date()) {
  const [lng, lat] = HOTEL.coords;
  const { sunset } = SunCalc.getTimes(fecha, lat, lng);
  return sunset.toLocaleTimeString('es-CO', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'America/Bogota',
  });
}

export const formatoKm = (km) =>
  km == null ? '' : `${km.toLocaleString('es-CO', { maximumFractionDigits: 1 })} km`;

export const formatoMin = (min) => (min == null ? '' : `${Math.round(min)} min`);

export function distanciaTexto(lugar, ruta) {
  const km = lugar.km ?? ruta?.km;
  const min = lugar.min ?? ruta?.min;
  if (km == null && min == null) return 'Calculando…';
  return [formatoKm(km), formatoMin(min)].filter(Boolean).join(' · ');
}

export const linkGoogleMaps = ([lng, lat]) => {
  const [olng, olat] = HOTEL.coords;
  return `https://www.google.com/maps/dir/?api=1&origin=${olat},${olng}&destination=${lat},${lng}&travelmode=driving`;
};

export const linkWaze = ([lng, lat]) => `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`;

export const linkWhatsapp = (mensaje) =>
  `https://wa.me/${HOTEL.whatsapp}?text=${encodeURIComponent(mensaje)}`;

// Ruta real por carretera usando el servidor público de OSRM.
// Si falla, devuelve una línea recta para que el mapa siga funcionando.
const cacheRutas = new Map();
export async function obtenerRuta(destino) {
  const clave = destino.join(',');
  if (cacheRutas.has(clave)) return cacheRutas.get(clave);
  const [olng, olat] = HOTEL.coords;
  const [dlng, dlat] = destino;
  const recta = { geometry: { type: 'LineString', coordinates: [HOTEL.coords, destino] }, km: null, min: null };
  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${olng},${olat};${dlng},${dlat}?overview=full&geometries=geojson`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('OSRM');
    const json = await res.json();
    const r = json.routes?.[0];
    if (!r) throw new Error('Sin ruta');
    const ruta = { geometry: r.geometry, km: r.distance / 1000, min: r.duration / 60 };
    cacheRutas.set(clave, ruta);
    return ruta;
  } catch {
    return recta;
  }
}

// Lugares guardados (favoritos) en el navegador del turista
export function leerGuardados() {
  try {
    return JSON.parse(localStorage.getItem('guardados') || '[]');
  } catch {
    return [];
  }
}
export function escribirGuardados(ids) {
  try {
    localStorage.setItem('guardados', JSON.stringify(ids));
  } catch {
    /* sin almacenamiento disponible */
  }
}
