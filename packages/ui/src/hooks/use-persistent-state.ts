import { useEffect, useState } from "react"

function read<T>(key: string, fallback: T, isValid: (value: unknown) => value is T): T {
  if (typeof window === "undefined") return fallback
  try {
    const raw = window.localStorage.getItem(key)
    if (raw == null) return fallback
    const parsed: unknown = JSON.parse(raw)
    return isValid(parsed) ? parsed : fallback
  } catch {
    // Sin acceso a localStorage (modo privado, bloqueado) o JSON corrupto.
    return fallback
  }
}

// useState que recuerda su valor en localStorage (por navegador).
//
// `isValid` revisa lo guardado antes de usarlo: si el formato cambió entre
// versiones, o la opción guardada ya no existe, se cae al valor inicial en
// vez de dejar la pantalla en un estado imposible.
export function usePersistentState<T>(
  key: string,
  initial: T,
  isValid: (value: unknown) => value is T
) {
  const [value, setValue] = useState<T>(() => read(key, initial, isValid))

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Si no se puede guardar, el valor sigue viviendo en memoria.
    }
  }, [key, value])

  return [value, setValue] as const
}
