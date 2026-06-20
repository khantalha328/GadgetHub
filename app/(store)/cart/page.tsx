'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/utils/format';
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, cartCount } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center text-center p-12 min-h-[50vh] bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
        <div className="p-4 rounded-full bg-white border border-slate-200 text-slate-400 mb-6 shadow-sm dark:bg-slate-900 dark:border-slate-800">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">Your Shopping Cart is Empty</h3>
        <p className="text-xs text-slate-550 mt-1.5 max-w-xs leading-relaxed dark:text-slate-400">
          Looks like you haven't added any mobiles or gadgets to your order yet.
        </p>
        <Link href="/products" className="mt-8">
          <Button className="gap-2 bg-blue-600 hover:bg-blue-700 text-white border-transparent shadow-sm">
            Browse Catalog
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 flex-grow bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-150 w-full animate-fade-in">
      <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-8 tracking-tight">Shopping Cart ({cartCount})</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Column: Cart Items list */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => {
            const hasDiscount = !!(item.product.discountPrice && item.product.discountPrice > 0 && item.product.discountPrice < item.product.price);
            const itemPrice = hasDiscount ? item.product.discountPrice : item.product.price;

            return (
              <Card key={item.product.id} className="border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <CardContent className="p-4 flex gap-4 sm:items-center">
                  {/* Item Thumbnail */}
                  <div className="w-20 h-20 shrink-0 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center p-2 dark:bg-slate-850 dark:border-slate-800">
                    <img
                      loading="lazy"
                      src={item.product.imageUrl || '/images/products/placeholder.jpg'}
                      alt={item.product.name}
                      className="max-h-full max-w-full object-contain"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://placehold.co/200x200/f8fafc/94a3b8?text=' + encodeURIComponent(item.product.name);
                      }}
                    />
                  </div>

                  {/* Item Details */}
                  <div className="flex-grow flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                        {item.product.brand}
                      </span>
                      <Link href={`/products/${item.product.id}`} className="block hover:text-blue-600 font-bold text-sm text-slate-800 dark:text-slate-100 leading-snug line-clamp-1">
                        {item.product.name}
                      </Link>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                          {formatPrice(itemPrice)}
                        </span>
                        {hasDiscount && (
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 line-through">
                            {formatPrice(item.product.price)}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Quantity Controls & Delete */}
                    <div className="flex items-center gap-6 justify-between sm:justify-end">
                      {/* Qty count */}
                      <div className="flex items-center border border-slate-200 bg-white rounded-lg h-9 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="px-2.5 text-slate-500 hover:text-slate-800 dark:hover:text-white disabled:opacity-30 h-full flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center font-bold text-xs text-slate-800 dark:text-slate-200">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          disabled={item.quantity >= item.product.stock}
                          className="px-2.5 text-slate-500 hover:text-slate-800 dark:hover:text-white disabled:opacity-30 h-full flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Total Price & Delete Button */}
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-extrabold text-slate-900 dark:text-slate-100 min-w-[65px] text-right">
                          {formatPrice(itemPrice * item.quantity)}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
                          title="Remove Item"
                        >
                          <Trash2 className="w-4.5 h-4.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Right Column: Order Summary Card */}
        <Card className="border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Order Summary</h3>
          <div className="space-y-4 text-sm mb-6 border-b border-slate-100 dark:border-slate-800 pb-6">
            <div className="flex justify-between">
              <span className="text-slate-500">Subtotal ({cartCount} items)</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">{formatPrice(cartTotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Shipping</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {cartTotal >= 500 ? 'FREE' : formatPrice(25)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-505">Estimated Taxes</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">Included</span>
            </div>
          </div>
          
          <div className="flex justify-between items-baseline mb-8">
            <span className="text-sm font-bold text-slate-900 dark:text-slate-100">Order Total</span>
            <span className="text-xl font-extrabold text-slate-950 dark:text-white">
              {formatPrice(cartTotal + (cartTotal >= 500 ? 0 : 25))}
            </span>
          </div>

          <Link href="/checkout">
            <Button className="w-full gap-2 h-12 text-sm bg-blue-600 hover:bg-blue-700 text-white border-transparent shadow-sm">
              Proceed to Checkout
              <ArrowRight className="w-4.5 h-4.5" />
            </Button>
          </Link>
          <div className="text-center mt-4">
            <Link href="/products" className="text-xs text-slate-500 hover:text-blue-600 font-bold transition-colors uppercase tracking-wider">
              Continue Shopping
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
