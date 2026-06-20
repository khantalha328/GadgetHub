'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { getOrders } from '@/services/db';
import { Order } from '@/types';
import { AuthGuard } from '@/components/auth/AuthGuard';
import { formatPrice, formatDate } from '@/utils/format';
import { Badge } from '@/components/ui/Badge';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Package, Eye, ArrowRight } from 'lucide-react';

function OrdersListContent() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUserOrders() {
      if (!user) return;
      try {
        const data = await getOrders(user.uid);
        setOrders(data);
      } catch (error) {
        console.error('Failed to load user orders:', error);
      } finally {
        setLoading(false);
      }
    }
    loadUserOrders();
  }, [user]);

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'pending': return 'warning';
      case 'processing': return 'primary';
      case 'shipped': return 'success';
      case 'delivered': return 'success';
      case 'cancelled': return 'danger';
      default: return 'secondary';
    }
  };

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-[50vh] text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-950">
        <div className="flex flex-col items-center gap-2">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-xs font-bold">Loading order history...</span>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center text-center p-12 min-h-[50vh] bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
        <div className="p-4 rounded-full bg-white border border-slate-200 text-slate-400 mb-6 shadow-sm dark:bg-slate-900 dark:border-slate-800">
          <Package className="w-10 h-10" />
        </div>
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">No Orders Found</h3>
        <p className="text-xs text-slate-505 mt-1.5 max-w-xs leading-relaxed dark:text-slate-400">
          You haven't placed any orders with this account yet. Let's find some gadgets!
        </p>
        <Link href="/products" className="mt-8">
          <Button className="gap-2 bg-blue-600 hover:bg-blue-700 text-white border-transparent shadow-sm">
            Shop Storefront
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 flex-grow bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-150 w-full animate-fade-in">
      <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-8 tracking-tight">Order History</h1>

      <div className="space-y-6 animate-fade-in">
        {orders.map((order) => (
          <Card key={order.id} className="border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 dark:border-slate-800 dark:bg-slate-900">
            <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4 bg-slate-50/50 dark:bg-slate-850/30 p-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Order ID</span>
                  <span className="text-xs font-extrabold text-blue-605 dark:text-blue-400 uppercase tracking-wider">{order.id}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Date Placed</span>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{formatDate(order.createdAt)}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Total</span>
                  <span className="text-xs font-extrabold text-slate-900 dark:text-slate-100">{formatPrice(order.totalAmount)}</span>
                </div>
              </div>
              
              <Badge variant={getStatusVariant(order.orderStatus)}>
                {order.orderStatus}
              </Badge>
            </CardHeader>
            <CardContent className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              {/* Items Summary (images) */}
              <div className="flex items-center gap-3 overflow-x-auto max-w-full pb-2 sm:pb-0">
                {order.items.map((item, idx) => (
                  <div 
                    key={idx}
                    className="w-14 h-14 shrink-0 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center p-1.5 relative dark:bg-slate-800 dark:border-slate-700"
                    title={`${item.name} x${item.quantity}`}
                  >
                    <img
                      loading="lazy"
                      src={item.imageUrl || '/images/products/placeholder.jpg'}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://placehold.co/100x100/f8fafc/94a3b8?text=G';
                      }}
                    />
                    {item.quantity > 1 && (
                      <span className="absolute -top-1.5 -right-1.5 h-5 w-5 bg-slate-200 text-slate-700 text-[10px] font-extrabold flex items-center justify-center rounded-full border border-white shadow-sm dark:bg-slate-750 dark:text-slate-200 dark:border-slate-800">
                        {item.quantity}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <Link href={`/orders/${order.id}`}>
                <Button variant="outline" size="sm" className="gap-1.5 w-full sm:w-auto border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-xs uppercase tracking-wider">
                  <Eye className="w-3.5 h-3.5" />
                  Track Order
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default function OrdersPage() {
  return (
    <AuthGuard>
      <OrdersListContent />
    </AuthGuard>
  );
}
