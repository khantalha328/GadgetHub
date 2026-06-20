'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { getProductBySlug } from '@/services/db';
import { Product } from '@/types';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/utils/format';
import { Star, ShoppingCart, Shield, Truck, ArrowLeft, Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  // Await params using React 19 use() hook
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    async function loadProduct() {
      setLoading(true);
      try {
        const data = await getProductBySlug(slug);
        setProduct(data);
      } catch (error) {
        console.error('Error loading product details:', error);
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [slug]);

  const handleIncrement = () => {
    if (!product) return;
    setQuantity(q => Math.min(product.stock, q + 1));
  };

  const handleDecrement = () => {
    setQuantity(q => Math.max(1, q - 1));
  };

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-[60vh] text-slate-650 bg-slate-50">
        <div className="flex flex-col items-center gap-2">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-xs font-bold">Loading gadget details...</span>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center text-center p-12 min-h-[55vh] bg-slate-50 text-slate-900">
        <h3 className="text-lg font-bold text-slate-800">Product Not Found</h3>
        <p className="text-xs text-slate-550 mt-1 max-w-xs leading-relaxed">
          The gadget you are looking for does not exist or has been removed from our catalog.
        </p>
        <Link href="/products" className="mt-6">
          <Button variant="outline" className="gap-2 border-slate-200 text-slate-700 hover:bg-slate-50">
            <ArrowLeft className="w-4 h-4" />
            Back to Shop
          </Button>
        </Link>
      </div>
    );
  }

  // Calculate discount
  const hasDiscount = !!(product.discountPrice && product.discountPrice > 0 && product.discountPrice < product.price);
  const discount = hasDiscount
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;
  const displayPrice = hasDiscount ? product.discountPrice : product.price;

  // Detail Specifications to render
  const techSpecs = [
    { label: 'Brand', value: product.brand },
    { label: 'Category', value: product.category },
    { label: 'Stock Level', value: `${product.stock} units available` },
    { label: 'Rating', value: `${product.rating} / 5.0` },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 flex-grow bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-150 w-full">
      {/* Back Button */}
      <Link href="/products" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-600 mb-8 transition-colors uppercase tracking-wider">
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Catalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column: Image Viewer */}
        <div className="flex items-center justify-center border border-slate-200 bg-white shadow-sm rounded-xl p-8 aspect-square relative min-h-[350px] dark:border-slate-800 dark:bg-slate-900">
          {discount > 0 && (
            <span className="absolute top-4 left-4 z-10 px-2.5 py-1 rounded-md text-xs font-extrabold text-white bg-blue-600 shadow">
              {discount}% DISCOUNT
            </span>
          )}
          <img
            loading="lazy"
            src={product.imageUrl || '/images/products/placeholder.jpg'}
            alt={product.name}
            className="max-h-[320px] w-auto object-contain transition-transform duration-300 hover:scale-102"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://placehold.co/600x600/f8fafc/94a3b8?text=' + encodeURIComponent(product.name);
            }}
          />
        </div>

        {/* Right Column: Info & Action Sheet */}
        <div className="flex flex-col">
          {/* Brand */}
          <span className="text-xs font-extrabold text-blue-650 dark:text-blue-400 uppercase tracking-widest mb-1.5">
            {product.brand}
          </span>
          {/* Title */}
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-3 tracking-tight leading-tight">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex items-center gap-1">
              <Star className="w-4.5 h-4.5 fill-amber-400 stroke-amber-400" />
              <span className="text-sm font-extrabold text-slate-800 dark:text-slate-200">{product.rating}</span>
            </div>
            <span className="text-xs text-slate-400 font-medium">| Certified Authentic</span>
          </div>

          {/* Pricing */}
          <div className="flex items-baseline gap-3 mb-6 bg-white p-4 rounded-xl border border-slate-200 w-fit shadow-sm dark:bg-slate-900 dark:border-slate-800">
            <span className="text-2xl font-extrabold text-slate-950 dark:text-white">
              {formatPrice(displayPrice)}
            </span>
            {hasDiscount && (
              <span className="text-sm text-slate-400 dark:text-slate-500 line-through font-semibold">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-sm text-slate-650 dark:text-slate-300 leading-relaxed mb-8">
            {product.description}
          </p>

          {/* Stock Alert */}
          <div className="mb-6 flex items-center gap-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Availability:</span>
            {product.stock > 5 ? (
              <Badge variant="success">In Stock ({product.stock} units)</Badge>
            ) : product.stock > 0 ? (
              <Badge variant="warning">Low Stock (Only {product.stock} units left!)</Badge>
            ) : (
              <Badge variant="danger">Temporarily Out of Stock</Badge>
            )}
          </div>

          {/* Cart Interaction Box */}
          {product.stock > 0 && (
            <div className="flex flex-wrap items-center gap-4 mb-8">
              {/* Qty Selector */}
              <div className="flex items-center border border-slate-200 bg-white rounded-lg h-12.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <button
                  onClick={handleDecrement}
                  disabled={quantity <= 1}
                  className="px-3.5 text-slate-500 hover:text-slate-800 dark:hover:text-white disabled:opacity-30 h-full flex items-center justify-center cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-bold text-sm text-slate-800 dark:text-slate-200">
                  {quantity}
                </span>
                <button
                  onClick={handleIncrement}
                  disabled={quantity >= product.stock}
                  className="px-3.5 text-slate-500 hover:text-slate-800 dark:hover:text-white disabled:opacity-30 h-full flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Add Button */}
              <Button
                onClick={handleAddToCart}
                className="h-12.5 px-8 gap-2 bg-blue-600 hover:bg-blue-700 text-white border-transparent shadow"
                variant={added ? 'secondary' : 'primary'}
              >
                <ShoppingCart className="w-4.5 h-4.5" />
                {added ? 'Added to Cart ✓' : 'Add to Cart'}
              </Button>
            </div>
          )}

          {/* Badges Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-200 dark:border-slate-800 pt-6">
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-lg bg-blue-50 text-blue-650 dark:bg-blue-900/30 dark:text-blue-400">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-850 dark:text-white">Secure Store Checkout</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Encrypted transaction pathways.</p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-lg bg-indigo-50 text-indigo-650 dark:bg-indigo-900/30 dark:text-indigo-400">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-850 dark:text-white">Quick Local Delivery</h4>
                <p className="text-[11px] text-slate-505 dark:text-slate-400 mt-0.5">Dispatched within 24 hours.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications Table */}
      <section className="mt-16 border-t border-slate-200 dark:border-slate-800 pt-12">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Technical Specifications</h3>
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden max-w-2xl shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {techSpecs.map((spec, index) => (
                <tr
                  key={spec.label}
                  className={index % 2 === 0 ? 'bg-slate-50 dark:bg-slate-850/50' : 'bg-transparent'}
                >
                  <td className="px-6 py-4 font-bold text-slate-500 dark:text-slate-400 capitalize border-b border-slate-200/60 dark:border-slate-800 w-1/3 text-xs uppercase tracking-wider">
                    {spec.label}
                  </td>
                  <td className="px-6 py-4 font-semibold text-slate-800 dark:text-slate-200 border-b border-slate-200/60 dark:border-slate-800">
                    {spec.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
