import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { cn } from '@/lib/cn'

/**
 * - primary: the original `.btn .btn-primary`
 * - secondary: `.btn .btn-secondary`
 * - inverse: `.btn .btn-primary` inside the red Team CTA, where a module rule turned it white
 */
export type ButtonVariant = 'primary' | 'secondary' | 'inverse'
/** `block` = the contact form's full-width submit button (`.submitBtn`). */
export type ButtonSize = 'default' | 'block'

interface StyleProps {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

type RouterLinkProps = StyleProps & Omit<LinkProps, 'className'>
type AnchorProps = StyleProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className'> & { href: string }
type NativeButtonProps = StyleProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'>

export type ButtonProps = RouterLinkProps | AnchorProps | NativeButtonProps

const base = 'inline-flex cursor-pointer items-center justify-center rounded font-sans font-medium transition-all duration-200'

const variants: Record<ButtonVariant, string> = {
  primary: 'border-none bg-brand text-white hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-brand',
  secondary: 'border border-brand bg-transparent text-brand hover:bg-brand-light',
  inverse:
    'border-none bg-white text-brand hover:-translate-y-0.5 hover:bg-accent hover:text-brand-hover hover:shadow-brand',
}

const sizes: Record<ButtonSize, string> = {
  default: 'px-6 py-3',
  block: 'w-full p-4 text-lg disabled:cursor-not-allowed disabled:opacity-70',
}

function buttonClasses({ variant = 'primary', size = 'default', className }: StyleProps = {}): string {
  return cn(base, variants[variant], sizes[size], className)
}

/** Renders a router <Link> when given `to`, a plain <a> when given `href`, otherwise a <button>. */
export function Button(props: ButtonProps) {
  if ('to' in props && props.to !== undefined) {
    const { variant, size, className, ...rest } = props
    return <Link className={buttonClasses({ variant, size, className })} {...rest} />
  }
  if ('href' in props && props.href !== undefined) {
    const { variant, size, className, ...rest } = props
    return <a className={buttonClasses({ variant, size, className })} {...rest} />
  }
  const { variant, size, className, type = 'button', ...rest } = props as NativeButtonProps
  return <button type={type} className={buttonClasses({ variant, size, className })} {...rest} />
}
