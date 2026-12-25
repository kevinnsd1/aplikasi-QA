import type { HTMLAttributes } from 'react'

export type BadgeVariant = 'default' | 'info' | 'success' | 'warning' | 'danger'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

const badgeStyles: Record<BadgeVariant, string> = {
  default: 'bg-slate-800 text-slate-200 ring-slate-700',
  info: 'bg-sky-500/10 text-sky-400 ring-sky-500/30',
  success: 'bg-emerald-500/10 text-emerald-400 ring-emerald-500/30',
  warning: 'bg-amber-500/10 text-amber-400 ring-amber-500/30',
  danger: 'bg-rose-500/10 text-rose-400 ring-rose-500/30',
}

export function Badge({
  variant = 'default',
  className = '',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
        badgeStyles[variant],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </span>
  )
}

