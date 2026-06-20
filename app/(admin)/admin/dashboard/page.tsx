'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { getOrders, getAllProductsAdmin } from '@/services/db';
import { Order, Product } from '@/types';
import { formatPrice, formatDate } from '@/utils/format';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { 
  DollarSign, 
  ShoppingBag, 
  Package, 
  AlertTriangle, 
  Eye, 
  ArrowUpRight 
} from 'lucide-react';

export default function AdminDashboardPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const [ordersData, productsData] = await Promise.all([
          getOrders(),
          getAllProductsAdmin()
        ]);
        setOrders(ordersData);
        setProducts(productsData);
      } catch (error) {
        console.error('Failed to load dashboard metrics:', error);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  // Calculate metrics
  const activeOrders = orders.filter(o => o.orderStatus !== 'cancelled');
  const totalSales = activeOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  
  const lowStockProducts = products.filter(p => p.stock <= 5);
  const totalStockItems = products.reduce((sum, p) => sum + p.stock, 0);

  const recentOrders = orders.slice(0, 5);

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'pending': return 'warning';
      case 'confirmed': return 'primary';
      case 'shipped': return 'success';
      case 'delivered': return 'success';
      case 'cancelled': return 'danger';
      default: return 'secondary';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh] text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
        <div className="flex flex-col items-center gap-2">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-xs font-bold">Gathering system metrics...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 w-full animate-fade-in transition-colors duration-200">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">Overview Dashboard</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Real-time statistics of store catalog and client purchases.</p>
      </div>

      {/* Analytics Card Grids */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Sales */}
        <Card className="p-6 flex items-center justify-between border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all duration-200">
          <div>
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Gross Sales</span>
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">{formatPrice(totalSales)}</h3>
            <span className="text-[10px] text-emerald-650 dark:text-emerald-400 font-semibold flex items-center mt-1">
              Active orders revenue
            </span>
          </div>
          <div className="p-3.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-650 dark:text-emerald-400 shadow-sm border border-emerald-100 dark:border-emerald-900/30">
            <DollarSign className="w-6 h-6" />
          </div>
        </Card>

        {/* Total Orders */}
        <Card className="p-6 flex items-center justify-between border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all duration-200">
          <div>
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Order Volume</span>
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">{orders.length}</h3>
            <span className="text-[10px] text-blue-600 dark:text-blue-450 font-semibold flex items-center mt-1">
              {orders.filter(o => o.orderStatus === 'pending').length} orders pending
            </span>
          </div>
          <div className="p-3.5 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 shadow-sm border border-blue-100 dark:border-blue-800/50">
            <ShoppingBag className="w-6 h-6" />
          </div>
        </Card>

        {/* Catalog Count */}
        <Card className="p-6 flex items-center justify-between border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all duration-200">
          <div>
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Catalog Items</span>
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">{products.length}</h3>
            <span className="text-[10px] text-indigo-650 dark:text-indigo-400 font-semibold flex items-center mt-1">
              {totalStockItems} units in inventory
            </span>
          </div>
          <div className="p-3.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/30 text-indigo-650 dark:text-indigo-400 shadow-sm border border-indigo-100 dark:border-indigo-900/30">
            <Package className="w-6 h-6" />
          </div>
        </Card>

        {/* Low Stock Alerts */}
        <Card className="p-6 flex items-center justify-between border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all duration-200">
          <div>
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Low Stock Alerts</span>
            <h3 className="text-2xl font-extrabold text-red-650 dark:text-red-400 mt-1">{lowStockProducts.length}</h3>
            <span className="text-[10px] text-red-500 dark:text-red-400 font-semibold flex items-center mt-1">
              Items with &lt;= 5 units
            </span>
          </div>
          <div className={`p-3.5 rounded-lg border ${lowStockProducts.length > 0 ? 'bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 border-red-100 dark:border-red-900/30 animate-pulse' : 'bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border-slate-100 dark:border-slate-700'}`}>
            <AlertTriangle className="w-6 h-6" />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Recent Orders Table */}
        <Card className="lg:col-span-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden transition-colors duration-200">
          <CardHeader className="flex flex-row items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800">
            <CardTitle className="text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Recent Purchases</CardTitle>
            <Link href="/admin/orders">
              <Button variant="ghost" size="sm" className="gap-1.5 text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold uppercase tracking-wider transition-all">
                View All
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            {recentOrders.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400 dark:text-slate-500 font-medium">No orders placed yet.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-850/50 text-slate-500 dark:text-slate-400 font-bold border-b border-slate-200 dark:border-slate-800">
                      <th className="px-6 py-4 uppercase tracking-wider">Order ID</th>
                      <th className="px-6 py-4 uppercase tracking-wider">Customer</th>
                      <th className="px-6 py-4 uppercase tracking-wider text-center">Amount</th>
                      <th className="px-6 py-4 uppercase tracking-wider text-center">Status</th>
                      <th className="px-6 py-4 uppercase tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order.id} className="border-b border-slate-100 dark:border-slate-800 last:border-none hover:bg-slate-50/50 dark:hover:bg-slate-850/30 transition-colors">
                        <td className="px-6 py-3.5 font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                          {order.id}
                        </td>
                        <td className="px-6 py-3.5">
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-800 dark:text-slate-200">{order.customerName}</span>
                            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium mt-0.5">{order.customerEmail}</span>
                          </div>
                        </td>
                        <td className="px-6 py-3.5 text-center text-slate-900 dark:text-slate-100 font-extrabold">
                          {formatPrice(order.totalAmount)}
                        </td>
                        <td className="px-6 py-3.5 text-center">
                          <Badge variant={getStatusVariant(order.orderStatus)}>
                            {order.orderStatus}
                          </Badge>
                        </td>
                        <td className="px-6 py-3.5 text-right">
                          <Link href={`/orders/${order.id}`}>
                            <button className="p-2 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer border-transparent bg-transparent">
                              <Eye className="w-4 h-4" />
                            </button>
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Right Side: Low Stock Warnings */}
        <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm transition-colors duration-200">
          <CardHeader className="p-5 border-b border-slate-100 dark:border-slate-800">
            <CardTitle className="text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Low Stock Items</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 p-5">
            {lowStockProducts.length === 0 ? (
              <p className="text-xs text-slate-400 dark:text-slate-500 text-center py-6 font-medium">All items are sufficiently stocked.</p>
            ) : (
              lowStockProducts.map((prod) => (
                <div key={prod.id} className="flex justify-between items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3 last:border-none last:pb-0">
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">{prod.name}</span>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold capitalize mt-0.5">Category: {prod.category}</span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs font-bold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/20 px-2 py-0.5 rounded border border-red-100 dark:border-red-900/30">
                      {prod.stock} left
                    </span>
                    <Link href="/admin/products">
                      <Button size="sm" variant="outline" className="h-7 text-[10px] px-2.5 font-bold border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300">
                        Restock
                      </Button>
                    </Link>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
