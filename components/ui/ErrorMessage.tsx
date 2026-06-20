import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from './Button';
import { cn } from '@/utils/cn';

interface ErrorMessageProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorMessage({
  title = 'Something went wrong',
  message = 'An unexpected error occurred. Please try again later.',
  onRetry,
  className,
}: ErrorMessageProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center p-6 text-center rounded-xl border border-red-150 bg-red-50/50 max-w-md mx-auto my-6 gap-3.5 dark:border-red-900/30 dark:bg-red-950/20",
        className
      )}
    >
      <div className="p-3 rounded-full bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400">
        <AlertTriangle className="w-6 h-6" />
      </div>
      
      <div className="space-y-1">
        <h4 className="text-sm font-bold text-red-950 dark:text-red-400">{title}</h4>
        <p className="text-xs text-red-750 dark:text-red-300 leading-relaxed max-w-xs">{message}</p>
      </div>

      {onRetry && (
        <Button
          onClick={onRetry}
          variant="outline"
          size="sm"
          className="gap-1.5 mt-2 border-red-200 text-red-700 hover:bg-red-50 hover:text-red-800"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Try Again
        </Button>
      )}
    </div>
  );
}

export default ErrorMessage;
