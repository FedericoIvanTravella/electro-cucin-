import { Link } from 'react-router-dom'
import { ahorroPorcentaje, dinero, fotoRecargada, imagenProducto } from '../lib/format'

function TarjetaProducto({ rotulo, producto }) {
  const ahorro = ahorroPorcentaje(producto.precio, producto.precio_tachado)
  const foto = imagenProducto(producto)
  return (
    <Link to={`/producto/${producto.id}`} className="tarjeta">
      <span className="tarjeta__rotulo">{rotulo}</span>
      <span className="tarjeta__foto">
        {foto ? (
          <img src={foto} alt="" className={fotoRecargada(producto) ? 'foto-serenada' : ''} />
        ) : (
          <i className="fi fi-rr-pot" aria-hidden="true" />
        )}
      </span>
      <span className="tarjeta__nombre">{producto.nombre}</span>
      <s className="tarjeta__antes">{ahorro > 0 ? dinero(producto.precio_tachado) : ''}</s>
      <span className="tarjeta__precio">
        {dinero(producto.precio)}
        {ahorro > 0 && <span className="tarjeta__ahorro">{ahorro}% OFF</span>}
      </span>
    </Link>
  )
}

function TarjetaBeneficio({ usuario }) {
  const activo = usuario?.descuento?.activo
  return (
    <div className="tarjeta tarjeta--beneficio">
      <span className="tarjeta__rotulo">{activo ? `¡Hola, ${usuario.nombre}!` : '¿Tenés 65 o más?'}</span>
      <p className="tarjeta__porcentaje">
        <strong>{activo ? usuario.descuento.porcentaje : 30}%</strong>
        {activo ? 'ya aplicado a tu carrito' : 'de descuento'}
      </p>
      <Link to={usuario ? '/productos' : '/registro'} className="boton tarjeta__boton">
        {activo ? 'Comprar ahora' : usuario ? 'Ver productos' : 'Quiero mi beneficio'}
      </Link>
    </div>
  )
}

export default function PortadaTarjetas({ tarjetas, cargando, usuario }) {
  return (
    <section className="tarjetas" aria-label="Recomendados para vos">
      <ul className="tarjetas__fila">
        {cargando
          ? Array.from({ length: 4 }, (_, i) => (
              <li key={i} className="tarjeta tarjeta--esqueleto" aria-hidden="true" />
            ))
          : tarjetas.map((t) => (
              <li key={t.producto.id}>
                <TarjetaProducto {...t} />
              </li>
            ))}
        <li>
          <TarjetaBeneficio usuario={usuario} />
        </li>
      </ul>
    </section>
  )
}
