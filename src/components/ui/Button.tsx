import React from 'react'
import { cn } from '../../lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'ghost' | 'outline'
  size?: 'default' | 'sm' | 'lg' | 'icon'
}

export function Button({
  className,
  variant = 'default',
  size = 'default',
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
        variant === 'default' && 'bg-primary text-primary-foreground hover:bg-primary/90',
        variant === 'ghost' && 'hover:bg-secondary text-foreground',
        variant === 'outline' && 'border border-border bg-background hover:bg-secondary text-foreground',
        size === 'default' && 'h-10 px-4 py-2 rounded-md text-sm',
        size === 'sm' && 'h-9 px-3 rounded-md text-sm',
        size === 'lg' && 'h-11 px-8 rounded-md text-sm',
        size === 'icon' && 'h-10 w-10 rounded-md',
        className
      )}
      {...props}
    />
  )
}
