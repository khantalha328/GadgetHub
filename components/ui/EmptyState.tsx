import React from 'react';
import Link from 'next/link';
import { LucideIcon } from 'lucide-react';
import { Button } from './Button';
import { cn } from '@/utils/cn';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionHref?: string;
  actionText?: string;
  className?: string;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionHref,
  actionText,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center p-10 rounded-xl border border-dashed border-slate-200 bg-slate-50/40 max-w-lg mx-auto my-10 gap-4.5 dark:border-slate-800 dark:bg-slate-900/40",
        className
      )}
    >
      <div className="p-4 rounded-full bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500">
        <Icon className="w-9 h-9" />
      </div>
      
      <div className="space-y-1.5">
        <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">{title}</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs leading-relaxed">{description}</p>
      </div>

      {actionHref && actionText && (
        <Link href={actionHref} className="mt-2.5">
          <Button className="h-10 text-xs font-semibold px-5">
            {actionText}
          </Button>
        </Link>
      )}
    </div>
  );
}

export default EmptyState;
