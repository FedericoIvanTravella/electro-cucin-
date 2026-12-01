import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import TestimoniosCarrusel from '../components/TestimoniosCarrusel'
import Revelar from '../components/Revelar'
import PortadaPromos from '../components/PortadaPromos'
import PortadaTarjetas from '../components/PortadaTarjetas'
import { GrillaSkeleton } from '../components/SkeletonProducto'
import { useAuth } from '../context/AuthContext'
import { useTema } from '../context/TemaContext'
import { useFavoritos } from '../context/FavoritosContext'
import { api } from '../lib/api'
import { diasParaNavidad, elegirTarjetas } from '../lib/portada'

const BASE = import.meta.env.BASE_URL || '/'

// Producto del slide "Destacado" (batidora planetaria, tiene foto recortada).
const ID_DESTACADO = 7

function leerVistos() {
  try {
    const vistos = JSON.parse(localStorage.getItem('ec_vistos') || '[]')
    return Array.isArray(vistos) ? vistos : []
  } catch {
    return []
  }
}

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
  const { favoritos } = useFavoritos()
  const [destacados, setDestacados] = useState([])
  const [catalogo, setCatalogo] = useState(null)
  const [recientes] = useState(leerVistos)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    const controlador = new AbortController()
    api('/productos/populares', { signal: controlador.signal })
      .then((data) => {
        setDestacados((data.productos || []).slice(0, 4))
        setCargando(false)
      })
      .catch(() => {
        if (controlador.signal.aborted) return
        setDestacados([])
        setCargando(false)
      })
    api('/productos', { signal: controlador.signal })
      .then((data) => setCatalogo(data.productos || []))
      .catch(() => {
        if (!controlador.signal.aborted) setCatalogo([])
      })
    return () => controlador.abort()
  }, [])

  const productoDestacado = catalogo?.find((p) => p.id === ID_DESTACADO)
  const tarjetas = elegirTarjetas({
    productos: catalogo || [],
    recientes,
    favoritos,
    excluir: [ID_DESTACADO]
  })
  const esNavidad = tema === 'navideño' || diasParaNavidad() <= 90

  return (
    <div className="home">
      <h1 className="sr-only">Electro Cuciné: electrodomésticos para tu cocina</h1>
      <PortadaPromos navidad={esNavidad} destacado={productoDestacado} />
      <PortadaTarjetas tarjetas={tarjetas} cargando={catalogo === null} usuario={usuario} />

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
    </div>
  )
}
