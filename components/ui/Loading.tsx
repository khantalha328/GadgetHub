import React from 'react';
import { cn } from '@/utils/cn';

interface LoadingProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  className?: string;
  fullScreen?: boolean;
}

export function Loading({ size = 'md', label = 'Loading...', className, fullScreen = false }: LoadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3",
        fullScreen ? "fixed inset-0 z-50 bg-white/80 backdrop-blur-sm dark:bg-slate-950/80" : "py-10 flex-grow w-full",
        className
      )}
    >
      <div
        className={cn(
          "border-4 border-slate-100 border-t-blue-600 rounded-full animate-spin dark:border-slate-800",
          {
            "w-6 h-6 border-2": size === 'sm',
            "w-10 h-10 border-3": size === 'md',
            "w-14 h-14 border-4": size === 'lg',
          }
        )}
      />
      {label && (
        <span className="text-xs font-semibold text-slate-500 tracking-wide">
          {label}
        </span>
      )}
    </div>
  );
}

export default Loading;
