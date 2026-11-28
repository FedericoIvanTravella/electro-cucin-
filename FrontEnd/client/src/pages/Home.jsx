import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import TestimoniosCarrusel from '../components/TestimoniosCarrusel'
import Revelar from '../components/Revelar'
import { GrillaSkeleton } from '../components/SkeletonProducto'
import { useAuth } from '../context/AuthContext'
import { useTema } from '../context/TemaContext'
import { api } from '../lib/api'
import { dinero, imagenProducto, ahorroPorcentaje, fotoRecargada } from '../lib/format'

const BASE = import.meta.env.BASE_URL || '/'

const beneficios = [
  { icono: 'fi-rr-shipping-fast', titulo: 'Envío sin cargo', texto: 'En compras superiores a $150.000 en todo el país.' },
  { icono: 'fi-rr-shield-check', titulo: '2 años de garantía', texto: 'Todos los electrodomésticos con servicio técnico oficial.' },
  { icono: 'fi-rr-credit-card', titulo: '12 cuotas sin interés', texto: 'Con tarjetas bancarias seleccionadas.' },
  { icono: 'fi-rr-person-walking-with-cane', titulo: '30% para mayores', texto: 'Si tenés 65 años o más, iniciá sesión y el descuento se aplica solo.' }
]

const categorias = [
  { nombre: 'Cocción', icono: 'fi-rr-pot', texto: 'Hornos, freidoras y anafes', foto: `${BASE}productos/1.jpg` },
  { nombre: 'Preparación', icono: 'fi-rr-blender', texto: 'Batidoras, licuadoras y procesadoras', foto: `${BASE}productos/8.webp` },
  { nombre: 'Cafetería', icono: 'fi-rr-mug-hot', texto: 'Cafeteras, pavas y tostadoras', foto: `${BASE}productos/38.jpg` },
  { nombre: 'Limpieza', icono: 'fi-rr-spray-can-sparkles', texto: 'Lavavajillas y extractores', foto: `${BASE}productos/71.jpg` }
]

export default function Home() {
  const { usuario } = useAuth()
  const { tema } = useTema()
  const esNavidad = tema === 'navideño'
  const [destacados, setDestacados] = useState([])
  const [recientes, setRecientes] = useState([])
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    const controlador = new AbortController()
    api('/productos/populares', { signal: controlador.signal })
      .then((data) => {
        setDestacados((data.productos || []).slice(0, 4))
      })
      .catch(() => {
        if (controlador.signal.aborted) return
        setDestacados([])
      })
    try {
      const vistos = JSON.parse(localStorage.getItem('ec_vistos') || '[]')
      if (Array.isArray(vistos)) setRecientes(vistos)
    } catch {
      setRecientes([])
    }
    setCargando(false)
    return () => controlador.abort()
  }, [])

  const masBarato = destacados.length
    ? destacados.reduce((min, p) => (p.precio < min.precio ? p : min), destacados[0])
    : null

  // Collage editorial: hasta tres productos reales con foto, tomados de los más vendidos.
  const fotosHero = destacados.filter((p) => imagenProducto(p)).slice(0, 3)
  const productoHero = fotosHero[0] || null

  return (
    <div className="home">
      <section className="hero">
        <div className="hero__texto">
          <p className="hero__etiqueta">{esNavidad ? 'Especial Navidad 2026' : 'Cocina con tecnología'}</p>
          <h1>
            {esNavidad ? 'Regalos que ' : 'Electrodomésticos que '}<span>enamoran tu cocina</span>
          </h1>
          <p className="hero__bajada">
            {esNavidad
              ? 'Surprendé con la pava eléctrica, la cafetera o la freidora de aire que ya miran desde hace meses. Con NAVIDAD25, 25% OFF en todo.'
              : 'Batidoras, hornos, cafeteras y más. Elegí tus productos, revisá el carrito y pagá en minutos.'}
          </p>
          <div className="hero__acciones">
            <Link to="/productos" className="boton boton--primario boton--grande">
              Ver productos
            </Link>
            {!usuario && (
              <Link to="/registro" className="boton boton--fantasma boton--grande">
                Crear mi cuenta
              </Link>
            )}
          </div>
          {usuario?.descuento?.activo && (
            <p className="hero__descuento">
              ¡Hola {usuario.nombre}! Tenés aplicado el {usuario.descuento.porcentaje}% de descuento
              para mayores de 65 años.
            </p>
          )}
          <ul className="hero__datos">
            {destacados.length > 0 && masBarato && (
              <li>
                <strong>{dinero(masBarato.precio)}</strong>
                <span>desde {masBarato.nombre.toLowerCase()}</span>
              </li>
            )}
            <li>
              <strong>+100</strong>
              <span>productos para tu cocina</span>
            </li>
            <li>
              <strong>4.8/5</strong>
              <span>valoración de clientes</span>
            </li>
          </ul>
        </div>
        <div className="hero__arte">
          {productoHero ? (
            <div className="hero__collage">
              {fotosHero.map((producto, i) => (
                <Link
                  key={producto.id}
                  to={`/producto/${producto.id}`}
                  className={`hero__foto ${
                    i === 0
                      ? 'hero__foto--principal'
                      : `hero__foto--secundaria hero__foto--secundaria--${i === 1 ? 'a' : 'b'}`
                  }`}
                >
                  <img
                    src={imagenProducto(producto)}
                    alt={producto.nombre}
                    className={fotoRecargada(producto) ? 'foto-serenada' : ''}
                  />
                  {i === 0 ? (
                    <>
                      <span className="hero__foto-etiqueta">{producto.categoria}</span>
                      {ahorroPorcentaje(producto.precio, producto.precio_tachado) > 0 && (
                        <span className="hero__foto-oferta">
                          <i className="fi fi-rr-badge-percent" aria-hidden="true" />{' '}
                          {ahorroPorcentaje(producto.precio, producto.precio_tachado)}% OFF
                        </span>
                      )}
                      <span className="hero__foto-precio">
                        <small>{producto.nombre}</small>
                        <strong>{dinero(producto.precio)}</strong>
                      </span>
                    </>
                  ) : (
                    <span className="hero__foto-mini">{producto.nombre}</span>
                  )}
                </Link>
              ))}
            </div>
          ) : (
            <div className="hero__plato" aria-hidden="true">
              <span><i className="fi fi-rr-pot" /></span>
              <span><i className="fi fi-rr-blender" /></span>
              <span><i className="fi fi-rr-mug-hot" /></span>
              <span><i className="fi fi-rr-utensils" /></span>
            </div>
          )}
        </div>
      </section>

      <section className="beneficios-seccion">
        <h2 className="sr-only">Beneficios de comprar en Electro Cuciné</h2>
        <div className="beneficios">
          {beneficios.map((b, i) => (
            <Revelar key={b.titulo} delay={i * 90}>
              <article className="beneficio">
                <span className="beneficio__icono" aria-hidden="true">
                  <i className={`fi ${b.icono}`} />
                </span>
                <h3>{b.titulo}</h3>
                <p>{b.texto}</p>
              </article>
            </Revelar>
          ))}
        </div>
      </section>

      <Revelar as="section" className="seccion">
        <div className="seccion__cabecera">
          <div>
            <h2>Explorá por categoría</h2>
            <p className="seccion__bajada">Encontrá rápido lo que necesitás para tu cocina.</p>
          </div>
        </div>
        <div className="categorias-strip">
          {categorias.map((c, i) => (
            <Revelar key={c.nombre} delay={i * 80} className="revelar--item">
              <Link
                to={`/productos?categoria=${encodeURIComponent(c.nombre)}`}
                className="card categoria-card"
              >
                <img src={c.foto} alt="" className="categoria-card__foto" loading="lazy" />
                <span className="categoria-card__contenido">
                  <span className="categoria-card__icono" aria-hidden="true">
                    <i className={`fi ${c.icono}`} />
                  </span>
                  <h3 className="categoria-card__titulo">{c.nombre}</h3>
                  <p className="categoria-card__texto">{c.texto}</p>
                  <span className="categoria-card__link">
                    Ver productos <i className="fi fi-rr-arrow-right" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </Revelar>
          ))}
        </div>
      </Revelar>

      <Revelar as="section" className="seccion">
        <div className="seccion__cabecera">
          <div>
            <h2>Destacados de la semana</h2>
            <p className="seccion__bajada">Los más vendidos por nuestros clientes, listos para tu cocina.</p>
          </div>
          <Link to="/productos" className="boton boton--fantasma">
            Ver catálogo completo
          </Link>
        </div>

        {cargando ? (
          <GrillaSkeleton cantidad={4} />
        ) : (
          <div className="grilla-productos">
            {destacados.map((p, i) => (
              <Revelar key={p.id} delay={i * 90} className="revelar--item">
                <ProductCard producto={p} destacado topRank={p.unidades_vendidas || 0} />
              </Revelar>
            ))}
          </div>
        )}
      </Revelar>

      {recientes.length > 0 && (
        <Revelar as="section" className="seccion">
          <div className="seccion__cabecera">
            <div>
              <h2>Vistos recientemente</h2>
              <p className="seccion__bajada">Lo que te llamó la atención, guardado para cuando vuelvas.</p>
            </div>
          </div>
          <div className="grilla-productos">
            {recientes.slice(0, 4).map((p, i) => (
              <Revelar key={p.id} delay={i * 80} className="revelar--item">
                <ProductCard producto={p} />
              </Revelar>
            ))}
          </div>
        </Revelar>
      )}

      <Revelar as="section" className="seccion">
        <div className="seccion__cabecera">
          <div>
            <h2>Lo que dicen nuestros clientes</h2>
            <p className="seccion__bajada">Miles de cocinas argentinas ya confían en Electro Cuciné.</p>
          </div>
          <span className="chip chip--seguro"><i className="fi fi-sr-star" aria-hidden="true" /> 4.8 / 5 promedio</span>
        </div>
        <TestimoniosCarrusel />
      </Revelar>

      <Revelar as="section" className="descuento">
        <span className="descuento__numero" aria-hidden="true">30%</span>
        <div className="descuento__texto">
          <h2>Beneficio para mayores de 65 años</h2>
          <p>
            Registrate con tu fecha de nacimiento y, si tenés 65 años o más, el sistema aplica
            automáticamente un <strong>30% de descuento</strong> en todo tu carrito.
          </p>
        </div>
        <Link to={usuario ? '/productos' : '/registro'} className="boton boton--primario boton--grande">
          {usuario ? 'Comprar ahora' : 'Quiero mi beneficio'}
        </Link>
      </Revelar>

    </div>
  )
}
