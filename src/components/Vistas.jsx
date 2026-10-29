import { useState } from 'react';
import Icono from './Icono.jsx';
import { ArteLugar, Tejido, CieloAtardecer } from './Ilustraciones.jsx';
import { PLANES, EXPERIENCIA_HOTEL, HOTEL, lugarPorId } from '../data/lugares.js';
import { distanciaTexto, linkWhatsapp } from '../utils/helpers.js';

const [HORA_FONDO_CLARO, HORA_FONDO_ATARDECER] = ['#E5EFD9', '#2B1830'];

export function LineaPlan({ plan, atardecer, onAbrirLugar, oscuro = false }) {
  return (
    <ol className={`linea ${oscuro ? 'linea--oscura' : ''}`}>
      {plan.paradas.map((p, i) => {
        const lugar = p.lugar ? lugarPorId(p.lugar) : null;
        const esAtardecer = p.hora === 'atardecer';
        const [hora, ampm] = (esAtardecer ? atardecer : p.hora).split(/\s(?=[ap]\.)/);
        const contenido = (
          <>
            <span className="linea__icono" style={{ background: esAtardecer ? '#F2B33D' : HORA_FONDO_CLARO }}>
              <Icono nombre={lugar?.icono || p.icono} size={18} color={esAtardecer ? HORA_FONDO_ATARDECER : '#1F4D2B'} grosor={2.2} />
            </span>
            <span>
              <strong>{esAtardecer && lugar ? `Atardecer en ${lugar.nombre}` : lugar?.nombre || p.titulo}</strong>
              <small>{lugar ? `${lugar.frase}${lugar.min ? ` · ${lugar.min} min` : ''}` : p.frase}</small>
            </span>
          </>
        );
        return (
          <li key={i} className={`linea__paso ${esAtardecer ? 'linea__paso--atardecer' : ''}`}>
            <span className="linea__hora">
              <b>{hora}</b>
              <small>{ampm}</small>
            </span>
            <span className="linea__punto" />
            {lugar ? (
              <button className="linea__tarjeta" onClick={() => onAbrirLugar(lugar.id)}>
                {contenido}
              </button>
            ) : (
              <div className="linea__tarjeta">{contenido}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function TarjetaExperiencia() {
  return (
    <div className="experiencia">
      <span className="experiencia__icono">
        <Icono nombre="herradura" size={26} color="#F2B33D" />
      </span>
      <div className="experiencia__texto">
        <div className="sobretitulo sobretitulo--dorado">{EXPERIENCIA_HOTEL.etiqueta}</div>
        <div className="titulo-anton experiencia__titulo">{EXPERIENCIA_HOTEL.titulo}</div>
        <a className="boton-whatsapp" href={linkWhatsapp(EXPERIENCIA_HOTEL.mensajeWhatsapp)} target="_blank" rel="noreferrer">
          <Icono nombre="whatsapp" size={18} color="#0B2E17" grosor={2.2} />
          Reservar por WhatsApp
        </a>
      </div>
    </div>
  );
}

export function VistaPlanes({ atardecer, onAbrirLugar, onVerMapa }) {
  const [planId, setPlanId] = useState(PLANES[0].id);
  const plan = PLANES.find((p) => p.id === planId);
  return (
    <section className="vista">
      <header className="vista__cabecera">
        <div className="vista__fila">
          <div>
            <span className="script">Planes</span>
            <h1 className="titulo-anton vista__titulo">{plan.titulo}</h1>
          </div>
          <button className="boton-contorno" onClick={onVerMapa}>
            <Icono nombre="mapa" size={17} color="#F2B33D" grosor={2.2} />
            Ver mapa
          </button>
        </div>
        <p className="vista__sub">Rutas listas para salir desde el hotel</p>
      </header>
      <Tejido />
      <div className="vista__cuerpo">
        <div className="selector" role="tablist">
          {PLANES.map((p) => (
            <button
              key={p.id}
              role="tab"
              aria-selected={p.id === planId}
              className={`selector__item ${p.id === planId ? 'selector__item--activo' : ''}`}
              onClick={() => setPlanId(p.id)}
            >
              {p.nombre}
            </button>
          ))}
        </div>
        <LineaPlan plan={plan} atardecer={atardecer} onAbrirLugar={onAbrirLugar} />
        <TarjetaExperiencia />
      </div>
    </section>
  );
}

export function VistaGuardados({ lugares, onAbrirLugar }) {
  return (
    <section className="vista">
      <header className="vista__cabecera vista__cabecera--corta">
        <span className="script">Tus</span>
        <h1 className="titulo-anton vista__titulo">GUARDADOS</h1>
      </header>
      <Tejido />
      <div className="vista__cuerpo">
        {lugares.length === 0 ? (
          <div className="vacio vacio--grande">
            <Icono nombre="corazon" size={36} color="#C8501A" />
            <p>Toca el corazón en un lugar para guardarlo aquí.</p>
          </div>
        ) : (
          <div className="lista-guardados">
            {lugares.map((l) => (
              <button key={l.id} className="fila-lugar fila-lugar--clara" onClick={() => onAbrirLugar(l.id)}>
                <ArteLugar tipo={l.arte} foto={l.foto} alt="" className="fila-lugar__arte" />
                <span className="fila-lugar__texto">
                  <strong>{l.nombre}</strong>
                  <small>{l.frase}</small>
                </span>
                <span className="fila-lugar__dist">{distanciaTexto(l)}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function VistaHotel() {
  return (
    <section className="vista vista--hotel">
      <div className="hotel-hero">
        <CieloAtardecer className="hotel-hero__cielo" alto={300} curva={false} />
        <span className="logo-badge logo-badge--grande">
          <img src="/logo-rosalinda.png" alt="Hotel Rosalinda Campestre del Llano" />
        </span>
      </div>
      <div className="vista__cuerpo">
        <h1 className="titulo-anton hotel__titulo">{HOTEL.nombre}</h1>
        <p className="hotel__texto">Tu casa en el Llano. Escríbenos para reservar, pedir transporte o armar tu plan.</p>
        <div className="hotel__acciones">
          <a className="boton-whatsapp boton-whatsapp--grande" href={linkWhatsapp('Hola, quiero información del hotel.')} target="_blank" rel="noreferrer">
            <Icono nombre="whatsapp" size={20} color="#0B2E17" grosor={2.2} />
            Escribir por WhatsApp
          </a>
          <a
            className="boton-contorno-oscuro"
            href={`https://www.google.com/maps/dir/?api=1&destination=${HOTEL.coords[1]},${HOTEL.coords[0]}`}
            target="_blank"
            rel="noreferrer"
          >
            <Icono nombre="navegar" size={18} grosor={2.2} />
            Cómo llegar al hotel
          </a>
        </div>
        <TarjetaExperiencia />
      </div>
    </section>
  );
}
