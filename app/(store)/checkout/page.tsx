'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';
import { createOrder } from '@/services/db';
import { AuthGuard } from '@/components/auth/AuthGuard';
import { formatPrice } from '@/utils/format';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { OrderItem } from '@/types';
import { CreditCard, Truck, ArrowLeft, CheckCircle } from 'lucide-react';
import Link from 'next/link';

function CheckoutFormContent() {
  const router = useRouter();
  const { user } = useAuth();
  const { cartItems, cartTotal, clearCart } = useCart();
  
  // Local form state
  const [fullName, setFullName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card' | 'bank_transfer' | 'easypaisa_jazzcash'>('cod');
  
  // Loading and error states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Auto-populate address fields from localStorage if available
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('gh_last_shipping_address');
      if (stored) {
        try {
          const addr = JSON.parse(stored);
          setStreet(addr.street || '');
          setCity(addr.city || '');
          setState(addr.state || '');
          setZipCode(addr.zipCode || '');
          setPhone(addr.phone || '');
        } catch (e) {
          console.error('Failed to parse cached shipping address', e);
        }
      }
    }
  }, []);

  // Shipping cost calculation
  const shippingCost = cartTotal >= 500 ? 0 : 25;
  const finalTotal = cartTotal + shippingCost;

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (cartItems.length === 0) {
      setError('Your shopping cart is empty.');
      return;
    }

    if (!fullName || !email || !street || !city || !state || !zipCode || !phone) {
      setError('Please fill in all shipping details.');
      return;
    }

    setIsSubmitting(true);

    try {
      const shippingAddress = {
        street,
        city,
        state,
        zipCode,
        phone,
      };

      // Cache address locally for future checkouts
      if (typeof window !== 'undefined') {
        localStorage.setItem('gh_last_shipping_address', JSON.stringify(shippingAddress));
      }

      const items: OrderItem[] = cartItems.map(item => {
        const hasDiscount = !!(item.product.discountPrice && item.product.discountPrice > 0 && item.product.discountPrice < item.product.price);
        const itemPrice = hasDiscount ? item.product.discountPrice : item.product.price;
        return {
          productId: item.product.id,
          name: item.product.name,
          price: itemPrice,
          quantity: item.quantity,
          imageUrl: item.product.imageUrl || '',
        };
      });

      const orderData = {
        userId: user?.uid || 'anonymous',
        customerName: fullName,
        customerEmail: email,
        phone,
        address: street,
        city,
        items,
        totalAmount: finalTotal,
        paymentMethod: paymentMethod,
      };

      // Create Order in DB
      const newOrder = await createOrder(orderData);

      // Clear Cart
      clearCart();

      // Redirect to Order Success page
      router.push(`/order-success/${newOrder.id}`);
    } catch (err: any) {
      setError(err.message || 'Failed to place the order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-md text-center py-20 px-4 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">Checkout is Unavailable</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
          Your cart must contain at least one product to initiate checkout.
        </p>
        <Link href="/products" className="mt-8 inline-block">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white border-transparent">Back to Shop</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 flex-grow bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-150 w-full animate-fade-in">
      {/* Back to Cart link */}
      <Link href="/cart" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-blue-600 mb-8 transition-colors uppercase tracking-wider">
        <ArrowLeft className="w-3.5 h-3.5" />
        Return to Shopping Cart
      </Link>

      <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-8 tracking-tight animate-fade-in">Checkout</h1>

      {error && (
        <div className="p-4 mb-6 rounded-xl border border-red-250 bg-red-50 text-sm text-red-650 font-bold">
          {error}
        </div>
      )}

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Columns: Forms */}
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping Form */}
          <Card className="border-slate-200 bg-white shadow-sm dark:border-slate-805 dark:bg-slate-900">
            <CardHeader>
              <CardTitle className="text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Truck className="w-4 h-4 text-blue-600" />
                Shipping Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  placeholder="John Doe"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <Input
                label="Street Address"
                placeholder="123 Technology Lane, Apt 4B"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                required
              />
              
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="City"
                  placeholder="San Francisco"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                />
                <Input
                  label="State / Province"
                  placeholder="CA"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Postal / Zip Code"
                  placeholder="94107"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  required
                />
                <Input
                  label="Phone Number"
                  placeholder="+1 (555) 0199"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
            </CardContent>
          </Card>

          {/* Payment Method */}
          <Card className="border-slate-200 bg-white shadow-sm dark:border-slate-805 dark:bg-slate-900">
            <CardHeader>
              <CardTitle className="text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-indigo-650 dark:text-indigo-400" />
                Payment Method
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3.5">
              {/* COD option */}
              <label className={`flex items-start gap-4 p-4 rounded-xl border transition-all cursor-pointer ${
                paymentMethod === 'cod' 
                  ? 'border-blue-600 bg-blue-50/20 text-slate-900 shadow-sm dark:border-blue-500 dark:bg-blue-900/10 dark:text-white' 
                  : 'border-slate-200 bg-white text-slate-500 hover:text-slate-800 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400 dark:hover:text-slate-200'
              }`}>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="mt-1 accent-blue-600"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">Cash on Delivery (COD)</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">Pay in cash when your mobiles and gadgets are delivered to your doorstep.</p>
                </div>
              </label>

              {/* Mock Card payment */}
              <label className={`flex items-start gap-4 p-4 rounded-xl border transition-all cursor-pointer ${
                paymentMethod === 'card' 
                  ? 'border-blue-600 bg-blue-50/20 text-slate-900 shadow-sm dark:border-blue-500 dark:bg-blue-900/10 dark:text-white' 
                  : 'border-slate-200 bg-white text-slate-500 hover:text-slate-800 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400 dark:hover:text-slate-200'
              }`}>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'card'}
                  onChange={() => setPaymentMethod('card')}
                  className="mt-1 accent-blue-600"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">Simulate Credit/Debit Card</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">Simulates a successful credit card payment with instant dispatch. Safe for testing.</p>
                </div>
              </label>

              {/* Bank Transfer Simulation */}
              <label className={`flex items-start gap-4 p-4 rounded-xl border transition-all cursor-pointer ${
                paymentMethod === 'bank_transfer' 
                  ? 'border-blue-600 bg-blue-50/20 text-slate-900 shadow-sm dark:border-blue-500 dark:bg-blue-900/10 dark:text-white' 
                  : 'border-slate-200 bg-white text-slate-500 hover:text-slate-800 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400 dark:hover:text-slate-200'
              }`}>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'bank_transfer'}
                  onChange={() => setPaymentMethod('bank_transfer')}
                  className="mt-1 accent-blue-600"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">Bank Transfer Simulation</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">Simulates direct bank transfer payment process for testing purposes.</p>
                </div>
              </label>

              {/* EasyPaisa/JazzCash Simulation */}
              <label className={`flex items-start gap-4 p-4 rounded-xl border transition-all cursor-pointer ${
                paymentMethod === 'easypaisa_jazzcash' 
                  ? 'border-blue-600 bg-blue-50/20 text-slate-900 shadow-sm dark:border-blue-500 dark:bg-blue-900/10 dark:text-white' 
                  : 'border-slate-200 bg-white text-slate-500 hover:text-slate-800 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400 dark:hover:text-slate-200'
              }`}>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'easypaisa_jazzcash'}
                  onChange={() => setPaymentMethod('easypaisa_jazzcash')}
                  className="mt-1 accent-blue-600"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">EasyPaisa / JazzCash Simulation</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">Simulates mobile wallet payments like EasyPaisa or JazzCash for testing.</p>
                </div>
              </label>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Checkout Summary info */}
        <div className="space-y-6">
          <Card className="border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <CardHeader>
              <CardTitle className="text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Summary Review</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              {/* Itemized list */}
              <div className="space-y-4 max-h-[220px] overflow-y-auto pr-1 border-b border-slate-100 dark:border-slate-800 pb-6 mb-6">
                {cartItems.map((item) => {
                  const hasDiscount = !!(item.product.discountPrice && item.product.discountPrice > 0 && item.product.discountPrice < item.product.price);
                  const itemPrice = hasDiscount ? item.product.discountPrice : item.product.price;
                  return (
                    <div key={item.product.id} className="flex justify-between items-center gap-3">
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-200 line-clamp-1 leading-snug">{item.product.name}</span>
                        <span className="text-[10px] text-slate-400 dark:text-slate-505 font-semibold">Qty: {item.quantity} × {formatPrice(itemPrice)}</span>
                      </div>
                      <span className="text-xs font-bold text-slate-900 dark:text-slate-100 shrink-0">
                        {formatPrice(itemPrice * item.quantity)}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Totals */}
              <div className="space-y-3.5 text-xs mb-6 border-b border-slate-100 dark:border-slate-800 pb-6">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-bold">Subtotal</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-505 font-bold">Express Shipping</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    {shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-baseline mb-6">
                <span className="text-sm font-bold text-slate-900 dark:text-slate-100">Order Total</span>
                <span className="text-lg font-extrabold text-slate-950 dark:text-white">
                  {formatPrice(finalTotal)}
                </span>
              </div>

              <Button
                type="submit"
                loading={isSubmitting}
                className="w-full h-12 text-sm gap-2 bg-blue-600 hover:bg-blue-700 text-white border-transparent shadow"
              >
                <CheckCircle className="w-4.5 h-4.5" />
                Place Order
              </Button>
            </CardContent>
          </Card>
        </div>
      </form>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <AuthGuard>
      <CheckoutFormContent />
    </AuthGuard>
  );
}
