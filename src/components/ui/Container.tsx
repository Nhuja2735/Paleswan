import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

/** The original global `.container`: full width, max 1200px, centred, 1.5rem side padding. */
export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('mx-auto w-full max-w-site px-6', className)} {...props} />
}
