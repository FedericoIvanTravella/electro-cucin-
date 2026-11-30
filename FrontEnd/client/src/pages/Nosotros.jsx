import { Link } from 'react-router-dom'
import Revelar from '../components/Revelar'
import { useTitulo } from '../lib/useTitulo'

const BASE = import.meta.env.BASE_URL || '/'

const pilares = [
  {
    icono: 'fi-rr-search',
    titulo: 'Elegimos producto por producto',
    texto:
      'Probamos y comparamos cada electrodoméstico antes de sumarlo al catálogo. Si no resuelve un problema real de la cocina, no lo vendemos.'
  },
  {
    icono: 'fi-rr-tags',
    titulo: 'Precios claros',
    texto:
      'Mostramos el precio final, las cuotas y el ahorro real. Sin letra chica ni cargos que aparecen recién al pagar.'
  },
  {
    icono: 'fi-rr-shipping-fast',
    titulo: 'Envíos cuidados',
    texto:
      'Embalamos cada pedido para que llegue impecable y coordinamos la entrega en todo el país con seguimiento.'
  },
  {
    icono: 'fi-rr-shield-check',
    titulo: 'Posventa que responde',
    texto:
      'Garantía oficial de 2 años y un equipo que contesta consultas, cambios y devoluciones sin vueltas.'
  }
]

const gestion = [
  {
    icono: 'fi-rr-boxes',
    titulo: 'Catálogo y stock',
    texto:
      'Cada producto se carga con su ficha, fotos, categoría y precio. El stock se actualiza a medida que entran y salen unidades, y el catálogo oculta lo que no está disponible.'
  },
  {
    icono: 'fi-rr-shopping-bag',
    titulo: 'Pedidos',
    texto:
      'Cuando confirmás la compra, el pedido queda registrado con su número y su detalle. Desde ese momento se puede seguir el estado y consultar el historial en “Mis compras”.'
  },
  {
    icono: 'fi-rr-users-alt',
    titulo: 'Clientes y cuentas',
    texto:
      'Las cuentas guardan tus datos de envío, favoritos y compras. El beneficio para mayores de 65 años se aplica solo con la fecha de nacimiento registrada.'
  },
  {
    icono: 'fi-rr-shield-check',
    titulo: 'Administración',
    texto:
      'Un panel de superusuario concentra la carga de productos, el control de stock y la revisión de pedidos. Cada cambio queda en un solo lugar y se refleja al instante en la tienda.'
  }
]

export default function Nosotros() {
  useTitulo('Nosotros | Electro Cuciné')

  return (
    <div className="seccion nosotros">
      <Revelar as="header" className="nosotros__intro">
        <p className="hero__etiqueta nosotros__etiqueta">Quiénes somos</p>
        <h1>Una tienda pensada para cocinas reales</h1>
        <p className="seccion__bajada">
          Electro Cuciné nació para que equipar la cocina sea simple: buenos productos, precios
          honestos y una atención que no te deja solo después de la compra.
        </p>
      </Revelar>

      <Revelar as="section" className="nosotros__historia card">
        <div className="nosotros__historia-texto">
          <h2>De la cocina de casa a tu casa</h2>
          <p>
            Empezamos como un pequeño emprendimiento familiar, probando batidoras, hornos y
            cafeteras para recomendar solo lo que de verdad funcionaba. Esa costumbre quedó: cada
            producto del catálogo pasó por nuestras manos antes de estar publicado.
          </p>
          <p>
            Hoy somos una tienda de electrodomésticos de cocina con envíos a todo el país. Seguimos
            con la misma idea: que comprar sea claro, que el producto llegue bien y que, si algo no
            sale como esperabas, haya alguien del otro lado para resolverlo.
          </p>
          <div className="nosotros__datos">
            <div>
              <strong>+100</strong>
              <span>productos seleccionados</span>
            </div>
            <div>
              <strong>2 años</strong>
              <span>de garantía oficial</span>
            </div>
            <div>
              <strong>4.8/5</strong>
              <span>valoración de clientes</span>
            </div>
          </div>
        </div>
        <div className="nosotros__historia-media">
          <img src={`${BASE}productos/38.jpg`} alt="Cafetera eléctrica de Electro Cuciné" loading="lazy" />
        </div>
      </Revelar>

      <Revelar as="section" className="seccion">
        <div className="seccion__cabecera">
          <div>
            <h2>Lo que nos importa</h2>
            <p className="seccion__bajada">Cuatro reglas simples que ordenan cada decisión.</p>
          </div>
        </div>
        <div className="nosotros__pilares">
          {pilares.map((p, i) => (
            <Revelar key={p.titulo} delay={i * 80} className="revelar--item">
              <article className="card nosotros__pilar">
                <span className="nosotros__icono" aria-hidden="true">
                  <i className={`fi ${p.icono}`} />
                </span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </article>
            </Revelar>
          ))}
        </div>
      </Revelar>

      <Revelar as="section" className="seccion">
        <div className="seccion__cabecera">
          <div>
            <h2>Cómo se administra la tienda</h2>
            <p className="seccion__bajada">
              Todo lo que ves en el sitio sale de un mismo panel: catálogo, stock, pedidos y cuentas.
            </p>
          </div>
        </div>
        <div className="nosotros__gestion">
          {gestion.map((g, i) => (
            <Revelar key={g.titulo} delay={i * 70} className="revelar--item">
              <article className="nosotros__gestion-item">
                <span className="nosotros__gestion-icono" aria-hidden="true">
                  <i className={`fi ${g.icono}`} />
                </span>
                <div>
                  <h3>{g.titulo}</h3>
                  <p>{g.texto}</p>
                </div>
              </article>
            </Revelar>
          ))}
        </div>
      </Revelar>

      <Revelar as="section" className="nosotros__cta">
        <div>
          <h2>¿Listo para equipar tu cocina?</h2>
          <p>Mirá el catálogo completo o escribinos si necesitás una mano para elegir.</p>
        </div>
        <div className="nosotros__cta-acciones">
          <Link to="/productos" className="boton boton--primario boton--grande">
            Ver productos
          </Link>
          <Link to="/ayuda" className="boton boton--fantasma boton--grande">
            Hablar con nosotros
          </Link>
        </div>
      </Revelar>
    </div>
  )
}
