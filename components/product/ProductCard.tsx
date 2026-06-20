'use client';

import React from 'react';
import Link from 'next/link';
import { Product } from '@/types';
import { useCart } from '@/hooks/useCart';
import { useToast } from '@/components/ui/Toast';
import { formatPrice } from '@/utils/format';
import { Star, ShoppingCart } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const toast = useToast();
  
  // Calculate discount percentage
  const hasDiscount = !!(product.discountPrice && product.discountPrice > 0 && product.discountPrice < product.price);
  const discount = hasDiscount
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;
  const displayPrice = hasDiscount ? product.discountPrice : product.price;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to detail page
    addToCart(product, 1);
    toast.success(`Added "${product.name}" to your shopping cart.`);
  };

  return (
    <div className="group relative rounded-xl border border-slate-200 bg-white overflow-hidden transition-all duration-300 hover:shadow-md hover:border-slate-300/80 flex flex-col h-full dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700">
      {/* Discount Badge */}
      {discount > 0 && (
        <span className="absolute top-3 left-3 z-10 px-2 py-0.5 rounded-md text-[10px] font-extrabold text-white bg-blue-600 shadow-sm">
          {discount}% OFF
        </span>
      )}

      {/* Image Gallery Container */}
      <Link href={`/products/${product.id}`} className="block relative aspect-square w-full bg-slate-50 overflow-hidden flex items-center justify-center border-b border-slate-100 dark:bg-slate-850 dark:border-slate-800">
        <div className="absolute inset-0 bg-slate-900/[0.01] z-0" />
        <img
          loading="lazy"
          src={product.imageUrl || '/images/products/placeholder.jpg'}
          alt={product.name}
          className="h-40 w-auto object-contain transition-transform duration-500 group-hover:scale-105 z-10"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://placehold.co/400x400/f8fafc/94a3b8?text=' + encodeURIComponent(product.name);
          }}
        />
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Brand & Rating */}
        <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 mb-1">
          <span className="font-bold uppercase tracking-widest">{product.brand}</span>
          <div className="flex items-center gap-0.5">
            <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
            <span className="font-bold text-slate-700 dark:text-slate-300 text-xs">{product.rating}</span>
          </div>
        </div>

        {/* Title */}
        <Link href={`/products/${product.id}`} className="block mb-1.5 group-hover:text-blue-650 transition-colors">
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug line-clamp-1">{product.name}</h4>
        </Link>

        {/* Description Snippet */}
        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-4 leading-relaxed flex-grow">{product.description}</p>

        {/* Bottom Actions */}
        <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex flex-col">
            {hasDiscount && (
              <span className="text-[10px] text-slate-400 dark:text-slate-500 line-through">
                {formatPrice(product.price)}
              </span>
            )}
            <span className="text-base font-extrabold text-slate-900 dark:text-slate-100 leading-none">
              {formatPrice(displayPrice)}
            </span>
          </div>

          {product.stock > 0 ? (
            <Button
              onClick={handleAdd}
              variant="outline"
              size="sm"
              className="gap-1.5 h-8 px-2.5 hover:bg-blue-600 hover:text-white hover:border-transparent text-[11px] font-bold"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              Add
            </Button>
          ) : (
            <Badge variant="danger" className="py-0.5">Sold Out</Badge>
          )}
        </div>
      </div>
    </div>
  );
}
export default ProductCard;
