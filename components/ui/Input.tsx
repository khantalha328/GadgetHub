import React from 'react';
import { cn } from '@/utils/cn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', label, error, ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            {label}
          </label>
        )}
        <input
          ref={ref}
          type={type}
          className={cn(
            "w-full h-11 px-4 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm transition-all duration-200 focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100 dark:focus:bg-slate-900 dark:placeholder-slate-500",
            error && "border-red-400/80 focus:border-red-500 focus:ring-red-500/15 dark:border-red-900/50 dark:focus:border-red-500",
            className
          )}
          {...props}
        />
        {error && (
          <span className="text-xs text-red-505 font-medium">{error}</span>
        )}
      </div>
    );
  }
);
Input.displayName = 'Input';
export default Input;
