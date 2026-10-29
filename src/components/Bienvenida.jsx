import { useEffect, useState } from 'react';
import { IMAGEN_FONDO } from './FondoCabecera.jsx';

// Pantalla de bienvenida: el Hotel Rosalinda presenta el mapa.
// Sale cada vez que se abre o recarga la página: muestra una carga animada
// y se va sola al terminar, o antes si la tocan.
const DURACION = 4200; // milisegundos que dura la carga
const FOTO_VERTICAL = '/fondo vertical .jpeg'; // foto de fondo en celular (está en /public)
const TITULO = 'VILLAVICENCIO';

// Mensajes que van cambiando mientras "carga"
const MENSAJES = [
  'Ensillando los caballos…',
  'Buscando el mejor atardecer…',
  'Trazando rutas desde el hotel…',
  '¡Bienvenido al Llano!',
];

// Garzas volando en el cielo
function Garzas() {
  return (
    <svg className="bienvenida__garzas" viewBox="0 0 220 60" aria-hidden="true">
      <g fill="none" stroke="#1E1418" strokeWidth="2.2" strokeLinecap="round">
        <path className="garza garza--1" d="M10 30 q8 -8 16 0 q8 -8 16 0" />
        <path className="garza garza--2" d="M60 18 q6 -6 12 0 q6 -6 12 0" />
        <path className="garza garza--3" d="M100 38 q7 -7 14 0 q7 -7 14 0" />
      </g>
    </svg>
  );
}

export default function Bienvenida() {
  const [visible, setVisible] = useState(true);
  const [saliendo, setSaliendo] = useState(false);
  const [mensaje, setMensaje] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const paso = (DURACION - 400) / MENSAJES.length;
    const cambios = MENSAJES.map((_, i) => setTimeout(() => setMensaje(i), i * paso));
    const t1 = setTimeout(() => setSaliendo(true), DURACION);
    const t2 = setTimeout(() => setVisible(false), DURACION + 700);
    return () => {
      cambios.forEach(clearTimeout);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [visible]);

  if (!visible) return null;

  const cerrar = () => {
    setSaliendo(true);
    setTimeout(() => setVisible(false), 600);
  };

  return (
    <div
      className={`bienvenida ${saliendo ? 'bienvenida--saliendo' : ''}`}
      onClick={cerrar}
      role="dialog"
      aria-label="Bienvenida del Hotel Rosalinda"
      style={{ '--duracion': `${DURACION - 400}ms` }}
    >
      <picture>
        {/* En celular (pantalla vertical) usa la foto vertical; en computador, la horizontal */}
        <source media="(orientation: portrait)" srcSet={encodeURI(FOTO_VERTICAL)} />
        <img className="bienvenida__foto bienvenida__foto--vertical" src={encodeURI(IMAGEN_FONDO)} alt="" aria-hidden="true" />
      </picture>
      <div className="bienvenida__sombra" />
      <div className="bienvenida__brillo" aria-hidden="true" />
      <Garzas />

      <div className="bienvenida__contenido">
        <span className="bienvenida__logo">
          <span className="bienvenida__halo" aria-hidden="true" />
          <img src="/marca/logo-claro.png" alt="Hotel Rosalinda Campestre del Llano" />
        </span>
        <p className="bienvenida__presenta">Hotel Rosalinda te presenta</p>
        <span className="script bienvenida__script">Descubre</span>
        <h1 className="titulo-anton bienvenida__titulo" aria-label={TITULO}>
          {TITULO.split('').map((letra, i) => (
            <span key={i} className="bienvenida__letra" style={{ animationDelay: `${0.6 + i * 0.05}s` }} aria-hidden="true">
              {letra}
            </span>
          ))}
        </h1>
        <p className="bienvenida__sub">Tu guía del Llano, a minutos del hotel</p>

        <div className="carga" role="progressbar" aria-label="Cargando el mapa">
          <p className="carga__mensaje" key={mensaje}>
            {MENSAJES[mensaje]}
          </p>
          <div className="carga__barra">
            <span className="carga__relleno">
              <span className="carga__sol" />
            </span>
          </div>
        </div>
      </div>

      <button
        className="bienvenida__entrar"
        onClick={(e) => {
          e.stopPropagation();
          cerrar();
        }}
      >
        Entrar al mapa
      </button>
    </div>
  );
}
