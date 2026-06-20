'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface DialogProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function Dialog({ isOpen, onClose, title, children, className }: DialogProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Content Container */}
      <div 
        className={cn(
          "relative w-full max-w-lg rounded-xl border border-slate-205 dark:border-slate-800 bg-white dark:bg-slate-900/95 text-slate-900 dark:text-slate-100 shadow-2xl p-6 overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200 transition-colors duration-200",
          className
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200/60 dark:border-slate-800/60">
          {title ? (
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white tracking-wide">{title}</h3>
          ) : (
            <div></div>
          )}
          <button 
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-500 cursor-pointer bg-transparent border-transparent"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
 
        {/* Content */}
        <div className="max-h-[75vh] overflow-y-auto pr-1 select-none">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}

export default Dialog;
