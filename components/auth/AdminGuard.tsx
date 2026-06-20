'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login?redirect=/admin/dashboard');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-900">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm text-slate-550 font-bold uppercase tracking-wider">Verifying credentials...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Prevents flashing of content
  }

  if (user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-900 px-4">
        <div className="max-w-md w-full bg-white p-8 rounded-xl border border-slate-200 shadow-md text-center space-y-6 animate-fade-in">
          <div className="mx-auto w-16 h-16 bg-red-50 text-red-605 rounded-full flex items-center justify-center border border-red-100 shadow-sm">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h1 className="text-xl font-extrabold text-slate-900 uppercase tracking-tight animate-pulse">Access Denied</h1>
            <p className="text-xs text-slate-500 leading-relaxed">
              Your account privilege (<code className="text-red-600 font-extrabold bg-red-50 px-1.5 py-0.5 rounded border border-red-100/50">{user.role}</code>) does not have permission to view the administrative panel. Please sign in with an administrator account or return to the shop.
            </p>
          </div>
          <div className="pt-2 flex flex-col gap-2.5">
            <Link href="/login?redirect=/admin/dashboard" className="w-full">
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white border-transparent shadow h-11 text-xs font-bold uppercase tracking-wider">
                Sign In as Administrator
              </Button>
            </Link>
            <Link href="/" className="w-full">
              <Button variant="outline" className="w-full border-slate-200 text-slate-700 hover:bg-slate-50 h-11 text-xs font-bold uppercase tracking-wider">
                Return to Storefront
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
