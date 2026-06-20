import React from 'react';
import { cn } from '@/utils/cn';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={loading || props.disabled}
        className={cn(
          "inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] cursor-pointer border",
          {
            // Variants
            "bg-blue-600 hover:bg-blue-700 text-white shadow-sm border-transparent focus:ring-blue-600": variant === 'primary',
            "bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200 focus:ring-slate-400 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 dark:border-slate-700 dark:focus:ring-offset-slate-900": variant === 'secondary',
            "border-slate-250 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 focus:ring-slate-400 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white dark:focus:ring-offset-slate-900": variant === 'outline',
            "border-transparent bg-transparent hover:bg-slate-100 text-slate-650 hover:text-slate-800 focus:ring-slate-400 dark:hover:bg-slate-800/60 dark:text-slate-400 dark:hover:text-slate-200": variant === 'ghost',
            "bg-red-650 hover:bg-red-750 text-white border-transparent focus:ring-red-600": variant === 'danger',
            
            // Sizes
            "h-9 px-4 text-xs": size === 'sm',
            "h-11 px-5 text-sm": size === 'md',
            "h-12 px-6.5 text-sm": size === 'lg',
          },
          className
        )}
        {...props}
      >
        {loading && (
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        )}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
export default Button;
