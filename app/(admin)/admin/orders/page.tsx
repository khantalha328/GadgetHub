'use client';

import React, { useState, useEffect } from 'react';
import { getOrders, updateOrderStatus } from '@/services/db';
import { Order, OrderStatus } from '@/types';
import { formatPrice, formatDate } from '@/utils/format';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { Select } from '@/components/ui/Select';
import { Edit3, Sliders } from 'lucide-react';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Status filter state
  const [statusFilter, setStatusFilter] = useState<string>('all');
  
  // Detail/Edit Dialog Modal states
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newStatus, setNewStatus] = useState<OrderStatus>('pending');
  const [isUpdating, setIsUpdating] = useState(false);

  async function loadOrders() {
    setLoading(true);
    try {
      const data = await getOrders();
      setOrders(data);
    } catch (error) {
      console.error('Failed to load orders for admin:', error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrders();
  }, []);

  // Filter orders
  useEffect(() => {
    if (statusFilter === 'all') {
      setFilteredOrders(orders);
    } else {
      setFilteredOrders(orders.filter(o => o.orderStatus === statusFilter));
    }
  }, [orders, statusFilter]);

  const openStatusDialog = (order: Order) => {
    setSelectedOrder(order);
    setNewStatus(order.orderStatus);
    setIsDialogOpen(true);
  };

  const handleUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder) return;

    setIsUpdating(true);
    try {
      await updateOrderStatus(selectedOrder.id, newStatus);
      setIsDialogOpen(false);
      await loadOrders();
    } catch (error) {
      console.error('Failed to update order status:', error);
    } finally {
      setIsUpdating(false);
    }
  };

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

  return (
    <div className="space-y-8 pb-12 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 w-full animate-fade-in transition-colors duration-200">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">Order Fulfillment</h1>
          <p className="text-xs text-slate-550 dark:text-slate-400 mt-1">Track customer orders, manage shipments, and update invoice records.</p>
        </div>
      </div>

      {/* Filter Options Bar */}
      <div className="flex gap-2 pb-1 overflow-x-auto scrollbar-none">
        {['all', 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map((status) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap border capitalize cursor-pointer transition-all ${
              statusFilter === status
                ? 'bg-blue-600 text-white shadow shadow-blue-600/10 border-transparent dark:bg-blue-600 dark:shadow-blue-900/30'
                : 'bg-white text-slate-600 dark:bg-slate-900 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-850'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Orders Table Grid */}
      <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden transition-colors duration-200">
        <CardHeader className="border-b border-slate-100 dark:border-slate-800 p-5">
          <CardTitle className="text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-blue-600 dark:text-blue-450" />
            Registry Listings
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-20 text-slate-500 dark:text-slate-400">
              <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mr-3"></div>
              <span className="text-xs font-bold">Loading order registry...</span>
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="p-12 text-center text-xs text-slate-400 dark:text-slate-500 font-medium">No matching orders found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-850/50 text-slate-500 dark:text-slate-400 font-bold border-b border-slate-200 dark:border-slate-800">
                    <th className="px-6 py-4 uppercase tracking-wider">Order ID</th>
                    <th className="px-6 py-4 uppercase tracking-wider">Date Placed</th>
                    <th className="px-6 py-4 uppercase tracking-wider">Customer Info</th>
                    <th className="px-6 py-4 uppercase tracking-wider text-center">Amount</th>
                    <th className="px-6 py-4 uppercase tracking-wider text-center">Fulfillment</th>
                    <th className="px-6 py-4 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="border-b border-slate-100 dark:border-slate-800 last:border-none hover:bg-slate-50/50 dark:hover:bg-slate-850/30 transition-colors">
                      <td className="px-6 py-3.5 font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                        {order.id}
                      </td>
                      <td className="px-6 py-3.5 text-slate-600 dark:text-slate-400 font-medium">
                        {formatDate(order.createdAt)}
                      </td>
                      <td className="px-6 py-3.5">
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-800 dark:text-slate-200">{order.customerName}</span>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold mt-0.5">{order.customerEmail}</span>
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
                        <button
                          onClick={() => openStatusDialog(order)}
                          className="p-1.5 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950/30 rounded-lg transition-colors cursor-pointer inline-flex gap-1 items-center font-bold text-[11px] border border-slate-200 dark:border-slate-800 bg-transparent"
                          title="Fulfill / Details"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Manage</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Fulfillment Dialog Modal */}
      <Dialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        title={`Manage Order Fulfillment: ${selectedOrder?.id}`}
        className="max-w-2xl text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl"
      >
        {selectedOrder && (
          <form onSubmit={handleUpdateStatus} className="space-y-6">
            
            {/* Status Change Selection */}
            <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-6 flex-wrap transition-colors duration-200">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Update Order Tracking Status:</span>
                <Badge variant={getStatusVariant(selectedOrder.orderStatus)}>{selectedOrder.orderStatus}</Badge>
              </div>
              <div className="w-48 shrink-0">
                <Select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as OrderStatus)}
                  options={[
                    { value: 'pending', label: 'Pending Payment/Review' },
                    { value: 'confirmed', label: 'Confirmed / Packing' },
                    { value: 'shipped', label: 'Shipped / Dispatched' },
                    { value: 'delivered', label: 'Delivered Order' },
                    { value: 'cancelled', label: 'Cancel Order' },
                  ]}
                />
              </div>
            </div>

            {/* Recipient Details & Items breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-3">Shipping Address</h4>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 space-y-1 transition-colors duration-200">
                  <p className="font-bold text-slate-900 dark:text-slate-100 text-sm mb-1">{selectedOrder.customerName}</p>
                  <p>{selectedOrder.address}</p>
                  <p>{selectedOrder.city}</p>
                  <p className="pt-2 font-bold text-slate-500 dark:text-slate-400">Phone: {selectedOrder.phone}</p>
                </div>
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-3">Order Invoice Details</h4>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 space-y-2 transition-colors duration-200">
                  <div className="flex justify-between">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">Payment Method:</span>
                    <span className="font-bold uppercase text-slate-800 dark:text-slate-200">{selectedOrder.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Simulated Card'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">Payment Status:</span>
                    <Badge variant={selectedOrder.paymentMethod === 'card' ? 'success' : 'warning'}>
                      {selectedOrder.paymentMethod === 'card' ? 'paid' : 'pending'}
                    </Badge>
                  </div>
                  <div className="border-t border-slate-200 dark:border-slate-800 pt-2 flex justify-between font-bold text-sm text-slate-900 dark:text-slate-100">
                    <span>Total Amount:</span>
                    <span>{formatPrice(selectedOrder.totalAmount)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Items list */}
            <div>
              <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-3">Invoice Items ({selectedOrder.items.length})</h4>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden max-h-[180px] overflow-y-auto pr-1 transition-colors duration-200">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 font-bold border-b border-slate-200 dark:border-slate-800">
                      <th className="px-4 py-2.5 uppercase tracking-wider">Item</th>
                      <th className="px-4 py-2.5 uppercase tracking-wider text-center">Qty</th>
                      <th className="px-4 py-2.5 uppercase tracking-wider text-right">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedOrder.items.map((item, idx) => (
                      <tr key={idx} className="border-b border-slate-100 dark:border-slate-800 last:border-none">
                        <td className="px-4 py-2.5 font-bold text-slate-800 dark:text-slate-200">{item.name}</td>
                        <td className="px-4 py-2.5 text-center text-slate-700 dark:text-slate-300 font-extrabold">{item.quantity}</td>
                        <td className="px-4 py-2.5 text-right text-slate-900 dark:text-slate-100 font-extrabold">{formatPrice(item.price * item.quantity)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex gap-3 justify-end border-t border-slate-200 dark:border-slate-800 pt-4 mt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsDialogOpen(false)}
                className="h-10 text-xs px-4 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold"
              >
                Close
              </Button>
              <Button
                type="submit"
                loading={isUpdating}
                className="h-10 text-xs px-5 bg-blue-600 hover:bg-blue-700 text-white border-transparent"
              >
                Update Fulfillment Status
              </Button>
            </div>
          </form>
        )}
      </Dialog>
    </div>
  );
}
