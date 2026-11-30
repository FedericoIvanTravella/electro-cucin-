/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const TemaContext = createContext(null)
const CLAVE = 'ec_tema'
export const TEMAS = [
  { id: 'claro', etiqueta: 'Claro', icono: 'fi-rr-sun' },
  { id: 'oscuro', etiqueta: 'Oscuro', icono: 'fi-rr-moon' },
  { id: 'navideño', etiqueta: 'Navidad', icono: 'fi-rr-tree' }
]
const IDS = TEMAS.map((t) => t.id)

export function TemaProvider({ children }) {
  const [tema, setTema] = useState(() => {
    const guardado = localStorage.getItem(CLAVE)
    return IDS.includes(guardado) ? guardado : 'claro'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-tema', tema)
    localStorage.setItem(CLAVE, tema)
  }, [tema])

  const elegirTema = useCallback((nuevo) => {
    if (IDS.includes(nuevo)) setTema(nuevo)
  }, [])

  // Ciclo claro → oscuro → navideño → claro (para el botón compacto en mobile).
  const cicloTema = useCallback(() => {
    setTema((actual) => {
      const indice = IDS.indexOf(actual)
      return IDS[(indice + 1) % IDS.length]
    })
  }, [])

  const alternar = useCallback(
    () => setTema((t) => (t === 'oscuro' ? 'claro' : 'oscuro')),
    []
  )

  const alternarNavideño = useCallback(
    () => setTema((t) => (t === 'navideño' ? 'claro' : 'navideño')),
    []
  )

  return (
    <TemaContext.Provider value={{ tema, elegirTema, cicloTema, alternar, alternarNavideño }}>
      {children}
    </TemaContext.Provider>
  )
}

export function useTema() {
  return useContext(TemaContext)
}
