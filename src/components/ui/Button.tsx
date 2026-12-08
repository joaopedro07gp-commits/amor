import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', disabled, children, ...props }, ref) => {
    const base = 'font-romance rounded-full transition-all duration-300 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap';
    const variants: Record<string, string> = {
      primary: 'px-8 py-4 bg-romance-red text-white font-bold text-lg shadow-[0_0_20px_rgba(220,38,38,0.5)] hover:bg-romance-redDark',
      outline:
        'px-8 py-4 bg-transparent text-white border border-romance-red/40 font-semibold text-lg hover:bg-romance-red/10',
      ghost: 'px-6 py-3 text-romance-red font-semibold hover:bg-romance-red/10',
    };
    const sizes: Record<string, string> = {
      sm: 'px-5 py-2.5 text-sm',
      md: 'px-8 py-4 text-lg',
      lg: 'px-12 py-5 text-xl',
    };
    return (
      <button ref={ref} className={cn(base, variants[variant], sizes[size], className)} disabled={disabled} {...props}>
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
