import * as React from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
  size?: 'default' | 'sm' | 'lg' | 'icon'
}

const variantClasses = {
  default: 'bg-primary text-white hover:bg-primary-dark',
  destructive: 'bg-error text-white hover:bg-error/90',
  outline: 'border border-primary text-primary hover:bg-primary/10',
  secondary: 'bg-secondary text-secondary-dark hover:bg-secondary/80',
  ghost: 'hover:bg-background-secondary hover:text-text-accent',
  link: 'text-primary underline-offset-4 hover:underline',
}

const sizeClasses = {
  default: 'px-4 py-2',
  sm: 'px-3 py-1.5 text-sm',
  lg: 'px-6 py-3 text-lg',
  icon: 'p-2',
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    return (
      <button
        className={cn(
          'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
)
Button.displayName = 'Button'

export { Button }