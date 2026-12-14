// Acceso a localStorage que no truena en SSR, modo privado o almacenamiento
// bloqueado.
export function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

export function safeSet(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Modo privado o almacenamiento bloqueado: el valor vive solo en memoria.
  }
}
