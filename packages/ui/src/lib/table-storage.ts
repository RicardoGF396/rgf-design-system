// Clave de localStorage para el estado recordado de una tabla (sus filtros).
export function tableStorageKey(table: string, field: string): string {
  return `rgf-ds:table:${table}:${field}`
}
