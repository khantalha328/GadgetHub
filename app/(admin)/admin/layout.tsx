'use client';

import React from 'react';
import { AdminGuard } from '@/components/auth/AdminGuard';
import { AdminSidebar } from '@/components/layout/AdminSidebar';
import Link from 'next/link';
import { useTheme } from '@/components/ui/ThemeProvider';
import { Sun, Moon } from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme, toggleTheme } = useTheme();

  return (
    <AdminGuard>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col transition-colors duration-200">
        {/* Top Header */}
        <header className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 h-16 flex items-center justify-between px-6 transition-colors duration-200">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-lg font-bold tracking-tight bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-blue-400 dark:to-indigo-500 bg-clip-text text-transparent">
              GadgetHub
            </Link>
            <span className="h-5 w-[1px] bg-slate-200 dark:bg-slate-800" />
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 tracking-wider uppercase">Management Studio</span>
          </div>
          <div className="flex items-center gap-6">
            {/* Theme Toggle pill */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="relative flex items-center w-14 h-7 rounded-full transition-colors duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
              style={{ backgroundColor: theme === 'dark' ? '#3b82f6' : '#e2e8f0' }}
            >
              {/* Sliding thumb */}
              <span
                className="absolute flex items-center justify-center w-5 h-5 rounded-full bg-white shadow-md transition-all duration-300"
                style={{ left: theme === 'dark' ? '1.625rem' : '0.25rem' }}
              >
                {theme === 'dark'
                  ? <Moon className="w-3 h-3 text-blue-600" />
                  : <Sun className="w-3 h-3 text-amber-500" />}
              </span>
            </button>

            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">Live System Sync</span>
            </div>
          </div>
        </header>

        {/* Lower Wrapper */}
        <div className="flex flex-1">
          <AdminSidebar />
          <main className="flex-1 p-8 overflow-y-auto max-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
            {children}
          </main>
        </div>
      </div>
    </AdminGuard>
  );
}
