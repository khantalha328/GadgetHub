'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { AlertTriangle, Home, RefreshCw } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Global Application Error Caught:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 max-w-md w-full">
        <div className="mx-auto w-16 h-16 rounded-full bg-red-50 border-4 border-red-100 flex items-center justify-center mb-6">
          <AlertTriangle className="w-8 h-8 text-red-500" />
        </div>
        
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-2">Something went wrong!</h2>
        <p className="text-sm text-slate-500 mb-8 leading-relaxed">
          We apologize for the inconvenience. An unexpected error has occurred in the application.
        </p>

        <div className="space-y-3">
          <Button 
            onClick={() => reset()} 
            className="w-full gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold h-12"
          >
            <RefreshCw className="w-4.5 h-4.5" />
            Try Again
          </Button>
          
          <Link href="/" className="block w-full">
            <Button variant="outline" className="w-full gap-2 border-slate-200 text-slate-700 hover:bg-slate-50 font-bold h-12">
              <Home className="w-4.5 h-4.5" />
              Return to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
