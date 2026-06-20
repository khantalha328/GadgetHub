import React from 'react';
import { cn } from '@/utils/cn';

export const Card = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn(
        "rounded-xl border border-slate-200/80 bg-white overflow-hidden text-slate-900 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100",
        className
      )}
      {...props}
    />
  );
};

export const CardHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn("p-6 flex flex-col gap-1.5 border-b border-slate-100 dark:border-slate-800", className)}
      {...props}
    />
  );
};

export const CardTitle = ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => {
  return (
    <h3
      className={cn("text-sm font-bold leading-none tracking-tight text-slate-900 dark:text-white", className)}
      {...props}
    />
  );
};

export const CardDescription = ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => {
  return (
    <p
      className={cn("text-xs text-slate-500 dark:text-slate-400", className)}
      {...props}
    />
  );
};

export const CardContent = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn("p-6", className)}
      {...props}
    />
  );
};

export const CardFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn("p-6 flex items-center border-t border-slate-100 dark:border-slate-800", className)}
      {...props}
    />
  );
};
export default Card;
