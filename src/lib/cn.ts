/** Joins class names, skipping falsy values. Doesn't resolve Tailwind conflicts, so don't pass utilities that fight each other. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}
