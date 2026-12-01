import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ahorroPorcentaje, cuota, dinero, imagenProducto } from '../lib/format'

const BASE = import.meta.env.BASE_URL || '/'
const INTERVALO = 6000

// Fotos del catálogo recortadas sin fondo (public/productos/hero).
const recorte = (nombre) => `${BASE}productos/hero/${nombre}.webp`

function Fotos({ nombres }) {
  return (
    <div className="portada__fotos" aria-hidden="true">
      {nombres.map((n) => (
        <img key={n} src={recorte(n)} alt="" className={`portada__foto portada__foto--${n}`} />
      ))}
    </div>
  )
}

function armarSlides({ navidad, destacado }) {
  const slides = []

  if (navidad) {
    slides.push({
      id: 'navidad',
      contenido: (
        <>
          <div className="portada__texto">
            <p className="portada__etiqueta">Especial Navidad</p>
            <h2 className="portada__titulo portada__titulo--gigante">25% OFF</h2>
            <p className="portada__bajada">
              en todo el catálogo con el cupón <strong>NAVIDAD25</strong>
            </p>
            <Link to="/productos" className="boton boton--grande portada__boton">Ver productos</Link>
          </div>
          <Fotos nombres={['olla', 'pava']} />
        </>
      )
    })
  }

  slides.push({
    id: 'envio',
    contenido: (
      <>
        <div className="portada__texto">
          <p className="portada__etiqueta">12 cuotas sin interés</p>
          <h2 className="portada__titulo">Envío sin cargo a todo el país</h2>
          <p className="portada__bajada">
            En compras superiores a $150.000. Cuotas con tarjetas bancarias seleccionadas.
          </p>
          <Link to="/productos" className="boton boton--grande portada__boton">Ver productos</Link>
        </div>
        <Fotos nombres={['horno', 'microondas']} />
      </>
    )
  })

  if (destacado && Number(destacado.stock) > 0) {
    const ahorro = ahorroPorcentaje(destacado.precio, destacado.precio_tachado)
    const conRecorte = destacado.imagen === '7.jpg'
    slides.push({
      id: 'destacado',
      contenido: (
        <>
          <div className="portada__texto">
            <p className="portada__etiqueta">Destacado{ahorro > 0 && ` · ${ahorro}% OFF`}</p>
            <h2 className="portada__titulo">{destacado.nombre}</h2>
            <p className="portada__precio">
              {ahorro > 0 && <s>{dinero(destacado.precio_tachado)}</s>}
              <strong>{dinero(destacado.precio)}</strong>
            </p>
            <p className="portada__bajada">12 cuotas sin interés de {dinero(cuota(destacado.precio))}</p>
            <Link to={`/producto/${destacado.id}`} className="boton boton--grande portada__boton">
              Ver producto
            </Link>
          </div>
          {conRecorte ? (
            <Fotos nombres={['batidora']} />
          ) : (
            <div className="portada__fotos">
              <img src={imagenProducto(destacado)} alt="" className="portada__foto portada__foto--marco" />
            </div>
          )}
        </>
      )
    })
  }

  return slides
}

export default function PortadaPromos({ navidad, destacado }) {
  const slides = armarSlides({ navidad, destacado })
  const total = slides.length
  const [indice, setIndice] = useState(0)
  // Con "reducir movimiento" activado arranca en pausa.
  const [pausado, setPausado] = useState(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  )
  const [encima, setEncima] = useState(false)
  const [conFoco, setConFoco] = useState(false)
  const toque = useRef(null)
  const actual = indice % total

  const mover = (paso) => setIndice((actual + paso + total) % total)

  useEffect(() => {
    if (pausado || encima || conFoco || total < 2) return
    const espera = setTimeout(() => setIndice((actual + 1) % total), INTERVALO)
    return () => clearTimeout(espera)
  }, [actual, pausado, encima, conFoco, total])

  return (
    <section
      className={`portada portada--${slides[actual].id}`}
      aria-roledescription="carrusel"
      aria-label="Promociones"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setEncima(true)}
      onPointerLeave={() => setEncima(false)}
      onFocus={(e) => setConFoco(e.target.matches(':focus-visible'))}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setConFoco(false)}
      onTouchStart={(e) => { toque.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        if (toque.current === null) return
        const recorrido = e.changedTouches[0].clientX - toque.current
        toque.current = null
        if (Math.abs(recorrido) > 50) mover(recorrido < 0 ? 1 : -1)
      }}
    >
      <div className="portada__ventana">
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            className={`portada__slide ${i === actual ? 'portada__slide--activo' : ''}`}
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${i + 1} de ${total}`}
            inert={i !== actual}
          >
            {slide.contenido}
          </div>
        ))}
      </div>

      <button type="button" className="portada__flecha portada__flecha--izq" onClick={() => mover(-1)} aria-label="Promoción anterior">
        ‹
      </button>
      <button type="button" className="portada__flecha portada__flecha--der" onClick={() => mover(1)} aria-label="Promoción siguiente">
        ›
      </button>

      <div className="portada__controles">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            className={`portada__punto ${i === actual ? 'portada__punto--activo' : ''}`}
            onClick={() => setIndice(i)}
            aria-label={`Ir a la promoción ${i + 1}`}
            aria-current={i === actual}
          />
        ))}
        <button
          type="button"
          className="portada__pausa"
          onClick={() => setPausado((p) => !p)}
          aria-label={pausado ? 'Reanudar el carrusel' : 'Pausar el carrusel'}
        >
          {pausado ? '▶' : '❚❚'}
        </button>
      </div>
    </section>
  )
}
