// Datos de la portada de Inicio: temporada navideña y selección de tarjetas.

export function diasParaNavidad(hoy = new Date()) {
  const dia = new Date(hoy)
  dia.setHours(0, 0, 0, 0)
  const navidad = new Date(dia.getFullYear(), 11, 25)
  if (dia > navidad) navidad.setFullYear(navidad.getFullYear() + 1)
  return Math.round((navidad - dia) / 86400000)
}

const descuento = (p) => (p.precio_tachado > p.precio ? 1 - p.precio / p.precio_tachado : 0)

// Elige hasta `maximo` productos sin repetir. Cada rótulo sale de un dato real:
// lo que la persona miró, sus favoritos, las ventas y las ofertas.
export function elegirTarjetas({ productos, recientes = [], favoritos = [], excluir = [], maximo = 4 }) {
  const disponibles = productos.filter((p) => Number(p.stock) > 0)
  const porId = new Map(disponibles.map((p) => [p.id, p]))
  const usados = new Set(excluir)
  const libre = (p) => Boolean(p) && !usados.has(p.id)
  const tarjetas = []

  const sumar = (rotulo, producto) => {
    if (tarjetas.length >= maximo || !libre(producto)) return
    usados.add(producto.id)
    tarjetas.push({ rotulo, producto })
  }

  const visto = recientes.map((r) => porId.get(r.id)).find(libre)
  sumar('Visto recientemente', visto)

  sumar('Tu favorito', [...favoritos].reverse().map((id) => porId.get(id)).find(libre))

  const porVentas = disponibles
    .filter((p) => Number(p.unidades_vendidas) > 0)
    .sort((a, b) => b.unidades_vendidas - a.unidades_vendidas)

  if (visto) {
    const parecidos = disponibles.filter((p) => p.categoria === visto.categoria && libre(p))
    sumar('Porque te interesa', parecidos.find((p) => descuento(p) > 0) || parecidos[0])
  }

  sumar('Más vendido', porVentas.find(libre))

  // Completar con ofertas, primero de categorías que todavía no aparecen.
  const ofertas = disponibles.filter((p) => descuento(p) > 0).sort((a, b) => descuento(b) - descuento(a))
  const categorias = new Set(tarjetas.map((t) => t.producto.categoria))
  for (const p of ofertas) {
    if (categorias.has(p.categoria) || !libre(p)) continue
    categorias.add(p.categoria)
    sumar(`Oferta en ${p.categoria}`, p)
  }
  ofertas.forEach((p) => sumar(`Oferta en ${p.categoria}`, p))
  disponibles.forEach((p) => sumar('Para tu cocina', p))

  return tarjetas
}
