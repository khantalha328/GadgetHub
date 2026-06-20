'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { getOrderById } from '@/services/db';
import { Order, OrderStatus } from '@/types';
import { AuthGuard } from '@/components/auth/AuthGuard';
import { formatPrice, formatDate } from '@/utils/format';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, Clock, CheckCircle, Package, Truck, Home } from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
}

function OrderDetailContent({ params }: PageProps) {
  // Await route parameter using React 19 use()
  const resolvedParams = use(params);
  const id = resolvedParams.id;

  const { user } = useAuth();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOrder() {
      try {
        const data = await getOrderById(id);
        // Verify order exists and belongs to current user (unless admin, who can track any order)
        if (data && (data.userId === user?.uid || user?.role === 'admin')) {
          setOrder(data);
        }
      } catch (error) {
        console.error('Error loading order tracking:', error);
      } finally {
        setLoading(false);
      }
    }
    loadOrder();
  }, [id, user]);

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-[55vh] text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-950">
        <div className="flex flex-col items-center gap-2">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-xs font-bold">Loading order file...</span>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center text-center p-12 min-h-[50vh] bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">Order Not Found</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 max-w-xs leading-relaxed">
          The order ID does not exist or you do not have permission to view it.
        </p>
        <Link href="/orders" className="mt-6">
          <Button variant="outline" className="gap-2 border-slate-200 text-slate-700 hover:bg-slate-50">
            <ArrowLeft className="w-4 h-4" />
            Back to Orders
          </Button>
        </Link>
      </div>
    );
  }

  // Define steps for visual tracking timeline
  const steps: { label: string; status: OrderStatus; icon: any }[] = [
    { label: 'Pending', status: 'pending', icon: Clock },
    { label: 'Confirmed', status: 'confirmed', icon: Package },
    { label: 'Shipped', status: 'shipped', icon: Truck },
    { label: 'Delivered', status: 'delivered', icon: Home },
  ];

  const getStatusIndex = (status: OrderStatus) => {
    if (status === 'cancelled') return -1;
    const index = steps.findIndex(s => s.status === status);
    return index !== -1 ? index : 0;
  };

  const currentStatusIndex = getStatusIndex(order.orderStatus);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 flex-grow bg-slate-50 dark:bg-slate-955 text-slate-900 dark:text-slate-150 w-full animate-fade-in">
      {/* Back Button */}
      <Link 
        href={user?.role === 'admin' ? '/admin/orders' : '/orders'} 
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-405 hover:text-blue-600 mb-8 transition-colors uppercase tracking-wider"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        {user?.role === 'admin' ? 'Back to Administrative Fulfillment' : 'Back to Order History'}
      </Link>

      {/* Header Summary */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Tracking Order</span>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">{order.id}</h1>
          <span className="text-xs text-slate-500 mt-1 block">Placed on {formatDate(order.createdAt)}</span>
        </div>
        <div className="flex items-center gap-3">
          {order.orderStatus === 'cancelled' ? (
            <Badge variant="danger" className="py-1 px-3 text-xs">Cancelled</Badge>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Status:</span>
              <Badge variant={order.orderStatus === 'delivered' ? 'success' : 'warning'} className="py-1 px-3 text-xs">
                {order.orderStatus}
              </Badge>
            </div>
          )}
        </div>
      </div>

      {/* Fulfillment Status Tracker Timeline (Only if not cancelled) */}
      {order.orderStatus !== 'cancelled' && (
        <Card className="border-slate-200 bg-white p-6 mb-8 shadow-sm">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-8">Fulfillment Progress</h3>
          <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-4 md:px-8">
            
            {/* Desktop Connective Line */}
            <div className="hidden md:block absolute top-[18px] left-[10%] right-[10%] h-0.5 bg-slate-100 dark:bg-slate-800 -z-0">
              <div 
                className="h-full bg-gradient-to-r from-blue-600 to-indigo-650 transition-all duration-500"
                style={{ width: `${(currentStatusIndex / (steps.length - 1)) * 100}%` }}
              />
            </div>

            {/* Steps map */}
            {steps.map((step, idx) => {
              const StepIcon = step.icon;
              const isCompleted = idx < currentStatusIndex;
              const isActive = idx === currentStatusIndex;

              return (
                <div 
                  key={step.label}
                  className="flex flex-row md:flex-col items-center gap-4 md:gap-2.5 z-10 w-full md:w-auto md:text-center animate-fade-in"
                >
                  {/* Step bubble */}
                  <div 
                    className={`w-9.5 h-9.5 rounded-full flex items-center justify-center border transition-all duration-300 ${
                      isCompleted 
                        ? 'bg-blue-600 border-none text-white shadow shadow-blue-600/20'
                        : isActive 
                          ? 'border-blue-600 bg-white dark:bg-slate-900 text-blue-600 shadow shadow-blue-600/10 ring-4 ring-blue-500/10'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle className="w-5.5 h-5.5" />
                    ) : (
                      <StepIcon className="w-4.5 h-4.5" />
                    )}
                  </div>
                  
                  {/* Step label info */}
                  <div className="flex flex-col">
                    <span className={`text-xs font-bold ${
                      isCompleted || isActive ? 'text-slate-800 dark:text-slate-150 font-bold' : 'text-slate-500 dark:text-slate-405'
                    }`}>
                      {step.label}
                    </span>
                    {isActive && (
                      <span className="text-[9px] text-blue-600 font-extrabold mt-0.5 animate-pulse">In Progress</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* Info Split Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {/* Shipping Address */}
        <Card className="border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <CardHeader>
            <CardTitle className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Delivery Address</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-sm text-slate-650 dark:text-slate-300">
            <p className="font-bold text-slate-900 dark:text-white">{order.customerName}</p>
            <p>{order.address}</p>
            <p>{order.city}</p>
            <p className="pt-2 text-xs text-slate-400 dark:text-slate-500 font-medium">Contact Phone: {order.phone}</p>
          </CardContent>
        </Card>

        {/* Payment Summary */}
        <Card className="border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <CardHeader>
            <CardTitle className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Payment Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3.5 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-slate-500 dark:text-slate-400 font-bold">Method:</span>
              <span className="font-extrabold text-slate-800 dark:text-slate-200 uppercase text-xs tracking-wider">
                {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Simulated Card'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500 dark:text-slate-400 font-bold">Status:</span>
              <Badge variant={order.paymentMethod === 'card' ? 'success' : 'warning'}>
                {order.paymentMethod === 'card' ? 'Paid' : 'Pending Payment'}
              </Badge>
            </div>
            <div className="border-t border-slate-100 dark:border-slate-800 pt-3.5 flex justify-between items-center">
              <span className="text-slate-500 dark:text-slate-400 font-bold">Total Cost:</span>
              <span className="text-base font-extrabold text-slate-950 dark:text-white">{formatPrice(order.totalAmount)}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Invoice Items details */}
      <Card className="border-slate-200 bg-white overflow-hidden shadow-sm dark:border-slate-805 dark:bg-slate-900">
        <CardHeader className="border-b border-slate-100 dark:border-slate-800">
          <CardTitle className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Ordered Items</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-850/50 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                <th className="px-6 py-4 text-xs uppercase tracking-wider">Product Name</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-center">Price</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-center">Quantity</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item, idx) => (
                <tr key={idx} className="border-b border-slate-100 dark:border-slate-800/80 last:border-none hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <div className="w-10 h-10 shrink-0 rounded bg-slate-50 border border-slate-100 flex items-center justify-center p-1 dark:bg-slate-800 dark:border-slate-700">
                      <img
                        loading="lazy"
                        src={item.imageUrl || '/images/products/placeholder.jpg'}
                        alt={item.name}
                        className="max-h-full max-w-full object-contain"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://placehold.co/100x100/f8fafc/94a3b8?text=G';
                        }}
                      />
                    </div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 line-clamp-1 leading-snug">{item.name}</span>
                  </td>
                  <td className="px-6 py-4 text-center text-slate-655 dark:text-slate-300 font-bold">
                    {formatPrice(item.price)}
                  </td>
                  <td className="px-6 py-4 text-center text-slate-800 dark:text-slate-100 font-extrabold">
                    {item.quantity}
                  </td>
                  <td className="px-6 py-4 text-right text-slate-900 dark:text-slate-100 font-extrabold">
                    {formatPrice(item.price * item.quantity)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}

export default function OrderDetailPage({ params }: PageProps) {
  return (
    <AuthGuard>
      <OrderDetailContent params={params} />
    </AuthGuard>
  );
}
