'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { CheckCircle, Package, ArrowRight, Home } from 'lucide-react';
import { AuthGuard } from '@/components/auth/AuthGuard';

interface PageProps {
  params: Promise<{ id: string }>;
}

function OrderSuccessContent({ params }: PageProps) {
  // Await route parameter using React 19 use()
  const resolvedParams = use(params);
  const id = resolvedParams.id;

  return (
    <div className="flex-grow flex flex-col items-center justify-center p-6 min-h-[70vh] bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 animate-fade-in w-full">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-8 text-center space-y-6">
        {/* Success Icon */}
        <div className="mx-auto w-16 h-16 rounded-full bg-green-50 dark:bg-green-950/30 border-4 border-green-100 dark:border-green-900/40 flex items-center justify-center mb-4">
          <CheckCircle className="w-8 h-8 text-green-500" />
        </div>

        {/* Header text */}
        <div className="space-y-2">
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Order Successful!</h1>
          <p className="text-sm text-slate-505 dark:text-slate-400 font-medium leading-relaxed">
            Thank you for shopping with GadgetHub. Your order has been placed and is now pending processing.
          </p>
        </div>

        {/* Order ID Box */}
        <div className="bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800/80 rounded-xl p-4 my-6">
          <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">Your Order ID</p>
          <p className="text-lg font-extrabold text-slate-800 dark:text-slate-200 tracking-wider break-all">{id}</p>
        </div>

        {/* Call to Actions */}
        <div className="flex flex-col gap-3 pt-2">
          <Link href={`/orders/${id}`} className="w-full">
            <Button className="w-full gap-2 h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-sm">
              <Package className="w-4.5 h-4.5" />
              Track Your Order
            </Button>
          </Link>
          
          <Link href="/products" className="w-full">
            <Button variant="outline" className="w-full gap-2 h-12 border-slate-200 text-slate-700 hover:bg-slate-50 font-bold">
              <Home className="w-4.5 h-4.5" />
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function OrderSuccessPage({ params }: PageProps) {
  return (
    <AuthGuard>
      <OrderSuccessContent params={params} />
    </AuthGuard>
  );
}
