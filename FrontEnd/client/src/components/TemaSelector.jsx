import { TEMAS, useTema } from '../context/TemaContext'

// Selector de apariencia siempre a la vista.
// - escritorio: control segmentado sol / luna / árbol
// - ciclo: botón compacto que rota los tres temas (mobile)
// - etiquetado: mismo control con texto, para el menú desplegable
export default function TemaSelector({ variante = 'escritorio' }) {
  const { tema, elegirTema, cicloTema } = useTema()
  const actual = TEMAS.find((t) => t.id === tema) || TEMAS[0]

  if (variante === 'ciclo') {
    return (
      <button
        type="button"
        className="accion-icono control-tema--ciclo"
        onClick={cicloTema}
        aria-label={`Cambiar apariencia (ahora: ${actual.etiqueta})`}
        title={`Apariencia: ${actual.etiqueta}. Tocá para cambiar`}
      >
        <i className={`fi ${actual.icono}`} aria-hidden="true" />
      </button>
    )
  }

  const etiquetado = variante === 'etiquetado'

  return (
    <div
      className={`tema-selector ${etiquetado ? 'tema-selector--etiquetado' : 'control-tema--escritorio'}`}
      role="group"
      aria-label="Apariencia de la tienda"
    >
      {TEMAS.map((t) => {
        const activo = tema === t.id
        return (
          <button
            key={t.id}
            type="button"
            className={`tema-selector__boton ${activo ? 'activo' : ''}`}
            onClick={() => elegirTema(t.id)}
            aria-pressed={activo}
            aria-label={`Apariencia ${t.etiqueta}`}
            title={t.etiqueta}
          >
            <i className={`fi ${t.icono}`} aria-hidden="true" />
            {etiquetado && <span>{t.etiqueta}</span>}
          </button>
        )
      })}
    </div>
  )
}
