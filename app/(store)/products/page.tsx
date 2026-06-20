'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { getProducts } from '@/services/db';
import { Product } from '@/types';
import { ProductCard } from '@/components/product/ProductCard';
import { Layers, Smartphone, Headphones, Watch, Shield, Zap, Battery, Search, SlidersHorizontal, Filter, RotateCcw } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Button } from '@/components/ui/Button';

function CatalogContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(6);
  
  const currentCategory = searchParams.get('category') || 'all';

  const categories = [
    { name: 'All Products', value: 'all', icon: Layers },
    { name: 'Mobile Phones', value: 'mobiles', icon: Smartphone },
    { name: 'Chargers', value: 'chargers', icon: Zap },
    { name: 'Headphones', value: 'headphones', icon: Headphones },
    { name: 'Smart Watches', value: 'smartwatches', icon: Watch },
    { name: 'Mobile Covers', value: 'covers', icon: Shield },
    { name: 'Power Banks', value: 'powerbanks', icon: Battery },
  ];

  // Load products based on category parameter
  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const data = await getProducts(currentCategory === 'all' ? undefined : currentCategory);
        setProducts(data);
      } catch (error) {
        console.error('Failed to load products:', error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [currentCategory]);

  // Compute available brands dynamically from current category products
  const availableBrands = Array.from(new Set(products.map(p => p.brand))).filter(Boolean).sort();

  // Reset pagination and brand filters on category change
  useEffect(() => {
    setSelectedBrands([]);
    setVisibleCount(6);
  }, [currentCategory]);

  // Reset pagination on search, sort or brand filters change
  useEffect(() => {
    setVisibleCount(6);
  }, [searchQuery, sortBy, selectedBrands]);

  // Apply search filtering, brand filtering, and sorting
  useEffect(() => {
    let result = [...products];

    // Filter by Search Query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query) || 
        p.brand.toLowerCase().includes(query)
      );
    }

    // Filter by Selected Brands
    if (selectedBrands.length > 0) {
      result = result.filter(p => selectedBrands.includes(p.brand));
    }

    // Apply Sorting
    if (sortBy === 'price-low-high') {
      result.sort((a, b) => {
        const aPrice = (a.discountPrice && a.discountPrice > 0 && a.discountPrice < a.price) ? a.discountPrice : a.price;
        const bPrice = (b.discountPrice && b.discountPrice > 0 && b.discountPrice < b.price) ? b.discountPrice : b.price;
        return aPrice - bPrice;
      });
    } else if (sortBy === 'price-high-low') {
      result.sort((a, b) => {
        const aPrice = (a.discountPrice && a.discountPrice > 0 && a.discountPrice < a.price) ? a.discountPrice : a.price;
        const bPrice = (b.discountPrice && b.discountPrice > 0 && b.discountPrice < b.price) ? b.discountPrice : b.price;
        return bPrice - aPrice;
      });
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    setFilteredProducts(result);
  }, [products, searchQuery, sortBy, selectedBrands]);

  const handleCategoryChange = (val: string) => {
    if (val === 'all') {
      router.push('/products');
    } else {
      router.push(`/products?category=${val}`);
    }
  };

  const handleToggleBrand = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) 
        ? prev.filter(b => b !== brand) 
        : [...prev, brand]
    );
  };

  const handleResetFilters = () => {
    setSelectedBrands([]);
    setSearchQuery('');
  };

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 flex-grow flex flex-col md:flex-row gap-8 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-150 w-full animate-fade-in">
      {/* Sidebar Filter for Desktop */}
      <aside className="w-full md:w-64 shrink-0 flex flex-col gap-8">
        
        {/* Categories Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-blue-600" />
              Categories
            </h3>
            {(selectedBrands.length > 0 || searchQuery.trim() !== '') && (
              <button 
                onClick={handleResetFilters}
                className="text-[10px] font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer uppercase tracking-wider"
              >
                <RotateCcw className="w-3 h-3" />
                Clear
              </button>
            )}
          </div>
          <div className="flex flex-row md:flex-col overflow-x-auto md:overflow-visible gap-2 pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isSelected = currentCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  onClick={() => handleCategoryChange(cat.value)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider whitespace-nowrap cursor-pointer transition-all border",
                    isSelected
                      ? "bg-blue-600 text-white shadow-md shadow-blue-605/10 border-transparent animate-fade-in"
                      : "bg-white text-slate-600 border-slate-200 hover:text-slate-900 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-800 dark:hover:bg-slate-800 dark:hover:text-white"
                  )}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Brands Checklist Section */}
        {availableBrands.length > 0 && (
          <div className="border-t border-slate-200 pt-6">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-blue-650" />
              Filter by Brand
            </h3>
            <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1">
              {availableBrands.map((brand) => {
                const isChecked = selectedBrands.includes(brand);
                return (
                  <label 
                    key={brand}
                    className="flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-350 hover:text-slate-950 dark:hover:text-white cursor-pointer py-1"
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleToggleBrand(brand)}
                      className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span>{brand}</span>
                  </label>
                );
              })}
            </div>
          </div>
        )}
      </aside>

      {/* Product List Panel */}
      <div className="flex-grow flex flex-col gap-6">
        {/* Search and Sort Control Bar */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800">
          {/* Search Box */}
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search gadgets or brands..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-4 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100 dark:placeholder-slate-500"
            />
          </div>

          {/* Sort Selector */}
          <div className="w-full sm:w-48 relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full h-10 px-3 pr-8 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%2523475569%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:0.7em_auto] bg-[right_0.8rem_center] bg-no-repeat cursor-pointer dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200"
            >
              <option value="featured" className="dark:bg-slate-900 dark:text-slate-100">Sort: Featured</option>
              <option value="price-low-high" className="dark:bg-slate-900 dark:text-slate-100">Price: Low to High</option>
              <option value="price-high-low" className="dark:bg-slate-900 dark:text-slate-100">Price: High to Low</option>
              <option value="rating" className="dark:bg-slate-900 dark:text-slate-100">Customer Rating</option>
            </select>
          </div>
        </div>

        {/* Catalog Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-80 rounded-xl border border-slate-200 bg-white animate-pulse flex flex-col p-4 justify-between dark:border-slate-800 dark:bg-slate-900">
                <div className="h-36 w-full rounded bg-slate-50 dark:bg-slate-800" />
                <div className="space-y-2.5">
                  <div className="h-3 w-1/3 bg-slate-100 dark:bg-slate-800 rounded" />
                  <div className="h-4 w-3/4 bg-slate-100 dark:bg-slate-800 rounded" />
                </div>
                <div className="flex items-center justify-between mt-4">
                  <div className="h-5 w-1/4 bg-slate-100 dark:bg-slate-800 rounded" />
                  <div className="h-8 w-1/3 bg-slate-100 dark:bg-slate-800 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : displayedProducts.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-12 text-center rounded-xl border border-dashed border-slate-200 bg-white min-h-[40vh] shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <Search className="w-10 h-10 text-slate-350 mb-4" />
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">No products matching filters</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs leading-relaxed">
              We couldn't find any gadgets matching your active criteria. Try adjusting your search query, selecting different brands, or choosing another category.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            
            {/* Load More Button */}
            {filteredProducts.length > visibleCount && (
              <div className="flex justify-center mt-10 w-full animate-fade-in">
                <Button 
                  onClick={() => setVisibleCount(prev => prev + 6)}
                  variant="outline" 
                  className="px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 shadow-sm"
                >
                  Load More Products
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="flex-grow flex items-center justify-center min-h-[60vh] text-slate-600 bg-slate-50">
        <div className="flex flex-col items-center gap-2">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-xs font-bold text-slate-650">Loading Catalog...</span>
        </div>
      </div>
    }>
      <CatalogContent />
    </Suspense>
  );
}
