import React from 'react';
import { cn } from '@/utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
}

export const Badge = ({ className, variant = 'primary', ...props }: BadgeProps) => {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide border",
        {
          "bg-blue-50 text-blue-750 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800": variant === 'primary',
          "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-350 dark:border-slate-700": variant === 'secondary',
          "bg-emerald-50 text-emerald-750 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800": variant === 'success',
          "bg-amber-50 text-amber-750 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800": variant === 'warning',
          "bg-red-50 text-red-750 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800": variant === 'danger',
        },
        className
      )}
      {...props}
    />
  );
};
export default Badge;
