// variants: define las variantes de un componente (tamaño, estilo…) como datos.
//
//   const badgeVariants = variants("inline-flex rounded-full", {
//     variants: { tone: { neutral: "bg-muted", success: "bg-success/15" } },
//     defaultVariants: { tone: "neutral" },
//   })
//   badgeVariants({ tone: "success", className: "ml-2" })
//
// Mismo contrato que class-variance-authority: base + la clase de cada
// variante elegida (o la de `defaultVariants`) + `compoundVariants` que
// coincidan + `class`/`className`, pasado por `cn` (la última clase gana).

import { cn, type ClassValue } from "./cn"

type VariantSchema = Record<string, Record<string, ClassValue>>

// "true"/"false" como claves permiten variantes booleanas: { inset: { true: "pl-8" } }
type VariantKey<T> = T extends "true" | "false" ? boolean : T

type VariantSelection<V extends VariantSchema> = {
  [K in keyof V]?: VariantKey<keyof V[K]> | null
}

type ClassProp = { class?: ClassValue; className?: ClassValue }

type Config<V extends VariantSchema> = {
  variants?: V
  defaultVariants?: VariantSelection<V>
  compoundVariants?: (VariantSelection<V> & ClassProp)[]
}

export type VariantsFn<V extends VariantSchema> = (props?: VariantSelection<V> & ClassProp) => string

/** Props de variantes de una función creada con `variants()` / `cva()`. */
export type VariantProps<F extends (...args: never[]) => unknown> = Omit<
  NonNullable<Parameters<F>[0]>,
  "class" | "className"
>

export function variants<V extends VariantSchema>(base?: ClassValue, config: Config<V> = {}): VariantsFn<V> {
  const { variants: schema, defaultVariants = {}, compoundVariants = [] } = config

  return (props = {}) => {
    const selected: Record<string, unknown> = {}
    const parts: ClassValue[] = [base]

    if (schema) {
      for (const name in schema) {
        const given = (props as Record<string, unknown>)[name]
        // `null` desactiva la variante; solo `undefined` usa el valor por defecto.
        const value = given === undefined ? (defaultVariants as Record<string, unknown>)[name] : given
        selected[name] = value
        if (value === undefined || value === null) continue
        parts.push(schema[name][String(value)])
      }
    }

    for (const { class: cls, className, ...conditions } of compoundVariants) {
      const matches = Object.entries(conditions).every(([name, expected]) =>
        Array.isArray(expected) ? expected.includes(selected[name]) : selected[name] === expected
      )
      if (matches) parts.push(cls, className)
    }

    parts.push(props.class, props.className)
    return cn(parts)
  }
}

/** Alias con el nombre que usan shadcn/ui y class-variance-authority. */
export const cva = variants
