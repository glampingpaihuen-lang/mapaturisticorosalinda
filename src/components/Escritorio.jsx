import { useState } from 'react';
import Icono from './Icono.jsx';
import { ArteLugar, Tejido } from './Ilustraciones.jsx';
import FondoCabecera from './FondoCabecera.jsx';
import { LineaPlan, TarjetaExperiencia } from './Vistas.jsx';
import { CATEGORIAS, PLANES, LUGARES } from '../data/lugares.js';
import { distanciaTexto, formatoKm, formatoMin, linkGoogleMaps, linkWhatsapp } from '../utils/helpers.js';

const NOMBRE_CATEGORIA = Object.fromEntries(CATEGORIAS.map((c) => [c.id, c.nombre]));

export function PanelEscritorio({
  lugares,
  categoria,
  onCategoria,
  busqueda,
  onBusqueda,
  seleccionado,
  onSeleccionar,
  onVerLugar,
  atardecer,
}) {
  const [modo, setModo] = useState('lugares');
  const plan = PLANES[0];

  return (
    <aside className="panel">
      <div className="panel__cabecera">
        <FondoCabecera className="panel__cielo" alto={230} curva={false} />
        <span className="logo-badge panel__logo">
          <img src="/logo-rosalinda.png" alt="Hotel Rosalinda Campestre del Llano" />
        </span>
        <div className="panel__titulo">
          <span className="script">Descubre</span>
          <h1 className="titulo-anton">VILLAVICENCIO</h1>
        </div>
      </div>
      <Tejido />

      <div className="panel__cuerpo">
        {modo === 'plan' ? (
          <>
            <button className="enlace enlace--claro" onClick={() => setModo('lugares')}>
              <Icono nombre="atras" size={16} grosor={2.4} /> Volver a los lugares
            </button>
            <h2 className="titulo-anton panel__subtitulo">{plan.titulo}</h2>
            <LineaPlan plan={plan} atardecer={atardecer} onAbrirLugar={onVerLugar} oscuro />
            <TarjetaExperiencia />
          </>
        ) : (
          <>
            <p className="panel__intro">La puerta al Llano, a minutos de tu hotel</p>
            <label className="busqueda busqueda--panel">
              <Icono nombre="buscar" size={20} color="#5B5A4C" grosor={2.2} />
              <input
                type="search"
                value={busqueda}
                onChange={(e) => onBusqueda(e.target.value)}
                placeholder="Busca un lugar, plan o comida"
                aria-label="Buscar un lugar"
              />
            </label>

            <div className="chips-panel">
              {CATEGORIAS.map((c) => (
                <button
                  key={c.id}
                  className={`chip-panel ${categoria === c.id ? 'chip-panel--activo' : ''}`}
                  aria-pressed={categoria === c.id}
                  onClick={() => onCategoria(c.id)}
                >
                  {c.id === 'todo' ? `Todo · ${LUGARES.length}` : c.nombre}
                </button>
              ))}
            </div>

            <button className="plan-hoy" onClick={() => setModo('plan')}>
              <span className="plan-hoy__icono">
                <Icono nombre="ruta" size={22} color="#FFFFFF" />
              </span>
              <span className="plan-hoy__texto">
                <small>Plan para hoy</small>
                <strong>
                  {plan.titulo} · {plan.paradas.length} paradas
                </strong>
              </span>
              <Icono nombre="flecha" size={20} color="#FFFFFF" grosor={2.4} />
            </button>

            <div className="sobretitulo sobretitulo--dorado panel__lista-titulo">
              {lugares.length} lugares · en carro desde el hotel
            </div>
            <div className="lista-panel">
              {lugares.map((l) => (
                <button
                  key={l.id}
                  className={`fila-lugar ${l.id === seleccionado ? 'fila-lugar--activa' : ''}`}
                  aria-current={l.id === seleccionado ? 'true' : undefined}
                  onClick={() => onSeleccionar(l.id)}
                  onDoubleClick={() => onVerLugar(l.id)}
                >
                  <span className="fila-lugar__icono">
                    <Icono nombre={l.icono} size={24} color={l.id === seleccionado ? '#FFFFFF' : '#F2B33D'} />
                  </span>
                  <span className="fila-lugar__texto">
                    <strong>{l.nombre}</strong>
                    <small>{l.frase}</small>
                  </span>
                  <span className="fila-lugar__tiempo">
                    {l.min != null ? formatoMin(l.min) : '…'}
                    <small>{formatoKm(l.km)}</small>
                  </span>
                </button>
              ))}
              {lugares.length === 0 && <p className="vacio vacio--claro">No encontramos lugares con esa búsqueda.</p>}
            </div>
          </>
        )}
      </div>
    </aside>
  );
}

export function TarjetaSeleccion({ lugar, onCerrar, onVerMas }) {
  return (
    <div className="seleccion" role="region" aria-label={`Lugar seleccionado: ${lugar.nombre}`}>
      <div className="seleccion__arte">
        <ArteLugar tipo={lugar.arte} foto={lugar.foto} alt={lugar.nombre} className="seleccion__img" />
        <button className="seleccion__cerrar" aria-label="Cerrar" onClick={onCerrar}>
          <Icono nombre="cerrar" size={16} color="#FFFFFF" grosor={2.6} />
        </button>
      </div>
      <div className="seleccion__cuerpo">
        <span className="etiqueta">{NOMBRE_CATEGORIA[lugar.categoria]}</span>
        <h2 className="titulo-anton seleccion__titulo">{lugar.nombre}</h2>
        <p className="seleccion__frase">{lugar.frase}</p>
        <span className="distancia">
          <Icono nombre="carro" size={16} grosor={2.2} />
          {distanciaTexto(lugar)} desde el hotel
        </span>
        <div className="seleccion__acciones">
          <a className="boton-primario boton-primario--chico" href={linkGoogleMaps(lugar.coords)} target="_blank" rel="noreferrer">
            <Icono nombre="navegar" size={18} color="#FFFFFF" grosor={2.2} />
            Cómo llegar
          </a>
          <button className="boton-contorno-oscuro" onClick={onVerMas}>
            Ver más
          </button>
        </div>
      </div>
    </div>
  );
}

export function ChipAtardecer({ hora }) {
  return (
    <div className="chip-flotante">
      <Icono nombre="sol" size={18} color="#C8501A" grosor={2.2} />
      Atardecer hoy · {hora}
    </div>
  );
}

export function BotonWhatsappFlotante() {
  return (
    <a
      className="boton-whatsapp boton-whatsapp--flotante"
      href={linkWhatsapp('Hola, quiero transporte desde el hotel.')}
      target="_blank"
      rel="noreferrer"
    >
      <Icono nombre="whatsapp" size={20} color="#0B2E17" grosor={2.2} />
      ¿Te llevamos? Escríbenos
    </a>
  );
}
