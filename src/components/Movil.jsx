import { useEffect, useRef, useState } from 'react';
import Icono from './Icono.jsx';
import { ArteLugar } from './Ilustraciones.jsx';
import FondoCabecera from './FondoCabecera.jsx';
import { CATEGORIAS, LUGARES } from '../data/lugares.js';
import { distanciaTexto } from '../utils/helpers.js';
import { irAlHotel, irAMiUbicacion } from './Mapa.jsx';

const NOMBRE_CATEGORIA = Object.fromEntries(CATEGORIAS.map((c) => [c.id, c.nombre]));

export function CabeceraMovil({ atardecer }) {
  return (
    <header className="cab-movil">
      <FondoCabecera className="cab-movil__cielo" alto={212} />
      <div className="cab-movil__fila">
        <span className="firma">
          <span className="firma__icono">
            <img src="/marca/logo-icono.png" alt="" />
          </span>
          por Hotel Rosalinda
        </span>
        <span className="chip-vidrio">
          <Icono nombre="sol" size={16} color="#FFC86B" />
          Atardecer {atardecer}
        </span>
      </div>
      <div className="cab-movil__titulo">
        <span className="script">Descubre</span>
        <h1 className="titulo-anton">VILLAVICENCIO</h1>
      </div>
    </header>
  );
}

export function BarraCategorias({ categoria, onCategoria, busqueda, onBusqueda, total }) {
  const [buscando, setBuscando] = useState(false);
  const input = useRef(null);
  useEffect(() => {
    if (buscando) input.current?.focus();
  }, [buscando]);

  if (buscando) {
    return (
      <div className="barra-cat">
        <label className="busqueda">
          <Icono nombre="buscar" size={20} color="#5B5A4C" />
          <input
            ref={input}
            type="search"
            value={busqueda}
            onChange={(e) => onBusqueda(e.target.value)}
            placeholder="Busca un lugar"
            aria-label="Buscar un lugar"
          />
        </label>
        <button
          className="boton-redondo"
          aria-label="Cerrar búsqueda"
          onClick={() => {
            onBusqueda('');
            setBuscando(false);
          }}
        >
          <Icono nombre="cerrar" size={18} />
        </button>
      </div>
    );
  }

  return (
    <div className="barra-cat" role="toolbar" aria-label="Categorías">
      <button className="boton-redondo" aria-label="Buscar un lugar" onClick={() => setBuscando(true)}>
        <Icono nombre="buscar" size={20} grosor={2.2} />
      </button>
      {CATEGORIAS.filter((c) => c.id === 'todo' || LUGARES.some((l) => l.categoria === c.id)).map((c) => (
        <button
          key={c.id}
          className={`chip ${categoria === c.id ? 'chip--activo' : ''}`}
          aria-pressed={categoria === c.id}
          onClick={() => onCategoria(c.id)}
        >
          {c.id === 'todo' ? (
            <>
              Todo <span className="chip__numero">{total}</span>
            </>
          ) : (
            <>
              <Icono nombre={c.icono} size={17} grosor={2.2} />
              {c.nombre}
            </>
          )}
        </button>
      ))}
    </div>
  );
}

export function ControlesMapa({ mapaRef, escritorio = false }) {
  return (
    <div className={`controles ${escritorio ? 'controles--escritorio' : ''}`}>
      {escritorio && (
        <>
          <button className="boton-redondo" aria-label="Acercar" onClick={() => mapaRef.current?.zoomIn()}>
            <Icono nombre="mas" size={20} grosor={2.4} />
          </button>
          <button className="boton-redondo" aria-label="Alejar" onClick={() => mapaRef.current?.zoomOut()}>
            <Icono nombre="menos" size={20} grosor={2.4} />
          </button>
        </>
      )}
      <button className="boton-redondo boton-redondo--oscuro" aria-label="Centrar en el hotel" onClick={() => irAlHotel(mapaRef.current)}>
        <Icono nombre="hotel" size={20} color="#F2B33D" />
      </button>
      <button className="boton-redondo" aria-label="Mi ubicación" onClick={() => irAMiUbicacion(mapaRef.current)}>
        <Icono nombre="ubicacion" size={20} />
      </button>
    </div>
  );
}

function TarjetaCarrusel({ lugar, activa, onAbrir }) {
  // Tarjeta fina: foto de fondo, nombre en letra elegante y una sola línea de datos
  const distancia = distanciaTexto(lugar);
  return (
    <button
      className={`tarjeta tarjeta--foto ${activa ? 'tarjeta--activa' : ''}`}
      onClick={() => onAbrir(lugar.id)}
      data-id={lugar.id}
      aria-label={`${lugar.nombre}, ${lugar.frase}, ${distancia}`}
    >
      <ArteLugar
        tipo={lugar.arte}
        foto={lugar.fotoPortada ? encodeURI(lugar.fotoPortada) : lugar.foto}
        alt=""
        className="tarjeta__fondo"
      />
      <span className="tarjeta__velo" aria-hidden="true" />
      <span className="tarjeta__texto">
        <span className="tarjeta__titulo">{lugar.nombre}</span>
        <span className="tarjeta__meta">
          {NOMBRE_CATEGORIA[lugar.categoria]}
          <span className="tarjeta__punto" aria-hidden="true">·</span>
          {distancia}
        </span>
      </span>
    </button>
  );
}

export function HojaLugares({ lugares, seleccionado, onSeleccionar, onAbrir, total }) {
  const carrusel = useRef(null);
  const programado = useRef(false);
  const espera = useRef(null);

  // Si tocan un pin, el carrusel va hasta esa tarjeta
  useEffect(() => {
    if (!seleccionado || !carrusel.current) return;
    const el = carrusel.current.querySelector(`[data-id="${seleccionado}"]`);
    if (!el) return;
    programado.current = true;
    carrusel.current.scrollTo({ left: el.offsetLeft - 16, behavior: 'smooth' });
  }, [seleccionado]);

  // Si deslizan el carrusel, el mapa sigue a la tarjeta del centro
  const alDeslizar = () => {
    clearTimeout(espera.current);
    espera.current = setTimeout(() => {
      if (programado.current) {
        programado.current = false;
        return;
      }
      const c = carrusel.current;
      const tarjetas = [...c.querySelectorAll('[data-id]')];
      const centro = c.scrollLeft + c.clientWidth / 2;
      const cercana = tarjetas.reduce((a, b) =>
        Math.abs(b.offsetLeft + b.offsetWidth / 2 - centro) < Math.abs(a.offsetLeft + a.offsetWidth / 2 - centro) ? b : a
      );
      if (cercana && cercana.dataset.id !== seleccionado) onSeleccionar(cercana.dataset.id);
    }, 180);
  };

  return (
    <section className="hoja" aria-label="Lugares cerca del hotel">
      <div className="hoja__agarre" />
      <div className="hoja__cabecera">
        <div>
          <div className="sobretitulo hoja__eyebrow">Cerca del hotel</div>
          <h2 className="hoja__titulo">
            {lugares.length === total ? (
              <>
                {total} lugares para vivir <em>el Llano</em>
              </>
            ) : (
              `${lugares.length} de ${total} lugares`
            )}
          </h2>
        </div>
      </div>
      {lugares.length === 0 ? (
        <p className="vacio">No encontramos lugares con esa búsqueda.</p>
      ) : (
        <div className="carrusel" ref={carrusel} onScroll={alDeslizar}>
          {lugares.map((l) => (
            <TarjetaCarrusel key={l.id} lugar={l} activa={l.id === seleccionado} onAbrir={onAbrir} />
          ))}
        </div>
      )}
    </section>
  );
}

const PESTANAS = [
  { id: 'mapa', nombre: 'Mapa', icono: 'mapa' },
  { id: 'planes', nombre: 'Planes', icono: 'ruta' },
  { id: 'guardados', nombre: 'Guardados', icono: 'corazon' },
  { id: 'hotel', nombre: 'Hotel', icono: 'hotel' },
];

export function BarraNavegacion({ vista, onVista }) {
  return (
    <nav className="nav" aria-label="Principal">
      {PESTANAS.map((p) => (
        <button
          key={p.id}
          className={`nav__item ${vista === p.id ? 'nav__item--activo' : ''}`}
          aria-current={vista === p.id ? 'page' : undefined}
          onClick={() => onVista(p.id)}
        >
          <Icono nombre={p.icono} size={22} />
          {p.nombre}
        </button>
      ))}
    </nav>
  );
}
