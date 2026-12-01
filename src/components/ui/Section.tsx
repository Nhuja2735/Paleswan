import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

/** The original global `.section`: 5rem vertical padding. */
export function Section({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return <section className={cn('py-20', className)} {...props} />
}
