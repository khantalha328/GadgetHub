'use client';

import React, { useState, useEffect } from 'react';
import { getAllProductsAdmin, createProduct, updateProduct, deleteProduct, seedProductsToFirestore } from '@/services/db';
import { Product } from '@/types';
import { formatPrice } from '@/utils/format';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Dialog } from '@/components/ui/Dialog';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Plus, Edit2, Trash2, Sliders, Upload, Loader2 } from 'lucide-react';
import { useToast } from '@/components/ui/Toast';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();
  
  // Dialog Modal states
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<'create' | 'edit'>('create');
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form Fields strictly matching schema
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(0);
  const [discountPrice, setDiscountPrice] = useState(0);
  const [category, setCategory] = useState('mobiles');
  const [stock, setStock] = useState(1);
  const [brand, setBrand] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [rating, setRating] = useState(4.5);
  
  const [isUploading, setIsUploading] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load products list
  async function loadProducts() {
    setLoading(true);
    try {
      const data = await getAllProductsAdmin();
      setProducts(data);
    } catch (error) {
      console.error('Failed to load products for admin:', error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  const openCreateDialog = () => {
    setDialogMode('create');
    setEditingId(null);
    setSubmitError('');
    
    // Clear fields
    setName('');
    setDescription('');
    setPrice(0);
    setDiscountPrice(0);
    setCategory('mobiles');
    setStock(1);
    setBrand('');
    setImageUrl('');
    setRating(4.5);
    
    setIsDialogOpen(true);
  };

  const openEditDialog = (product: Product) => {
    setDialogMode('edit');
    setEditingId(product.id);
    setSubmitError('');
    
    // Populate fields
    setName(product.name);
    setDescription(product.description);
    setPrice(product.price);
    setDiscountPrice(product.discountPrice || 0);
    setCategory(product.category);
    setStock(product.stock);
    setBrand(product.brand);
    setImageUrl(product.imageUrl || '');
    setRating(product.rating || 4.5);
    
    setIsDialogOpen(true);
  };

  // Image upload disabled as Firebase Storage requires Blaze plan.
  // We rely on external URLs instead.

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (!name || !description || !brand || price <= 0 || stock < 0) {
      setSubmitError('Please fill in all required fields. Price must be > 0 and stock >= 0.');
      return;
    }

    setIsSubmitting(true);

    try {
      const productPayload: Omit<Product, 'id' | 'createdAt' | 'updatedAt'> = {
        name,
        category,
        brand,
        price: Number(price),
        discountPrice: Number(discountPrice),
        description,
        imageUrl: imageUrl || '/images/products/placeholder.jpg',
        stock: Number(stock),
        rating: Number(rating) || 4.5,
      };

      if (dialogMode === 'create') {
        await createProduct(productPayload);
        toast.success(`Successfully created product "${name}".`);
      } else if (dialogMode === 'edit' && editingId) {
        await updateProduct(editingId, productPayload);
        toast.success(`Successfully updated product "${name}".`);
      }

      setIsDialogOpen(false);
      await loadProducts();
    } catch (err: any) {
      setSubmitError(err.message || 'Failed to submit product catalog item.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`Are you sure you want to permanently delete "${name}" from the store catalog?`)) {
      try {
        await deleteProduct(id);
        toast.success(`Successfully deleted "${name}".`);
        await loadProducts();
      } catch (error) {
        console.error('Failed to delete product:', error);
        toast.error('Failed to delete product.');
      }
    }
  };
  const [isSeeding, setIsSeeding] = useState(false);
  
  const handleSeed = async () => {
    setIsSeeding(true);
    try {
      await seedProductsToFirestore(true);
      toast.success('Successfully seeded store catalog with sample gadgets.');
      await loadProducts();
    } catch (err: any) {
      toast.error('Failed to seed products: ' + (err.message || err));
    } finally {
      setIsSeeding(false);
    }
  };
  return (
    <div className="space-y-8 pb-12 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 w-full animate-fade-in transition-colors duration-200">
      {/* Title & Action */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">Product Catalog</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Manage GadgetHub mobiles and accessories catalog inventory.</p>
        </div>
        <div className="flex gap-3 self-start sm:self-auto">
          <Button 
            onClick={handleSeed} 
            loading={isSeeding} 
            variant="outline" 
            className="gap-1.5 text-xs font-bold h-10 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
          >
            Seed Sample Data
          </Button>
          <Button 
            onClick={openCreateDialog} 
            className="gap-1.5 text-xs font-bold h-10 bg-blue-600 hover:bg-blue-700 text-white border-transparent shadow animate-fade-in"
          >
            <Plus className="w-4 h-4" />
            Add New Product
          </Button>
        </div>
      </div>

      {/* Product Table Grid */}
      <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden transition-colors duration-200">
        <CardHeader className="border-b border-slate-100 dark:border-slate-800 p-5">
          <CardTitle className="text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Sliders className="w-3.5 h-3.5 text-blue-600 dark:text-blue-450" />
            Inventory List
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-20 text-slate-500 dark:text-slate-400">
              <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mr-3"></div>
              <span className="text-xs font-bold">Loading shop inventory...</span>
            </div>
          ) : products.length === 0 ? (
            <div className="p-12 text-center text-xs text-slate-400 dark:text-slate-500 font-medium">Catalog is currently empty. Click Add New Product to start.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-850/50 text-slate-500 dark:text-slate-400 font-bold border-b border-slate-200 dark:border-slate-800">
                    <th className="px-6 py-4 uppercase tracking-wider">Product Name</th>
                    <th className="px-6 py-4 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-4 uppercase tracking-wider text-center">Price</th>
                    <th className="px-6 py-4 uppercase tracking-wider text-center">Discount Price</th>
                    <th className="px-6 py-4 uppercase tracking-wider text-center">Stock</th>
                    <th className="px-6 py-4 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-b border-slate-100 dark:border-slate-800 last:border-none hover:bg-slate-50/50 dark:hover:bg-slate-850/30 transition-colors">
                      <td className="px-6 py-3.5 flex items-center gap-3">
                        <div className="w-10 h-10 shrink-0 rounded bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 flex items-center justify-center p-1">
                          <img
                            loading="lazy"
                            src={product.imageUrl || '/images/products/placeholder.jpg'}
                            alt={product.name}
                            className="max-h-full max-w-full object-contain"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://placehold.co/100x100/f8fafc/94a3b8?text=G';
                            }}
                          />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="font-bold text-slate-800 dark:text-slate-200 truncate">{product.name}</span>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wide mt-0.5">{product.brand}</span>
                        </div>
                      </td>
                      <td className="px-6 py-3.5 capitalize text-slate-500 dark:text-slate-400 font-bold">
                        {product.category}
                      </td>
                      <td className="px-6 py-3.5 text-center text-slate-900 dark:text-slate-100 font-bold">
                        {formatPrice(product.price)}
                      </td>
                      <td className="px-6 py-3.5 text-center text-slate-900 dark:text-slate-100 font-bold">
                        {product.discountPrice ? formatPrice(product.discountPrice) : '-'}
                      </td>
                      <td className="px-6 py-3.5 text-center">
                        <span className={`font-bold px-2 py-0.5 rounded text-[10px] ${
                          product.stock > 5 
                            ? 'text-slate-700 bg-slate-100 dark:text-slate-350 dark:bg-slate-800' 
                            : product.stock > 0 
                              ? 'text-amber-700 bg-amber-50 dark:text-amber-400 dark:bg-amber-950/20' 
                              : 'text-red-700 bg-red-50 dark:text-red-400 dark:bg-red-950/20'
                        }`}>
                          {product.stock} units
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-right space-x-1.5 whitespace-nowrap">
                        <button
                          onClick={() => openEditDialog(product)}
                          className="p-1.5 text-blue-600 dark:text-blue-400 hover:text-blue-750 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950/30 border border-slate-100 dark:border-slate-800 rounded-lg transition-colors cursor-pointer inline-flex bg-transparent"
                          title="Edit specs & info"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id, product.name)}
                          className="p-1.5 text-red-500 dark:text-red-400 hover:text-red-750 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/30 border border-slate-100 dark:border-slate-800 rounded-lg transition-colors cursor-pointer inline-flex bg-transparent"
                          title="Delete from catalog"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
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

      {/* CRUD Form Dialog Modal */}
      <Dialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        title={dialogMode === 'create' ? 'Add Product To Catalog' : 'Modify Product Specifications'}
        className="max-w-2xl text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {submitError && (
            <div className="p-3.5 rounded-lg border border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-950/20 text-xs font-bold text-red-650 dark:text-red-400 leading-relaxed">
              {submitError}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Product Name"
              placeholder="e.g. iPad Pro M4"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              label="Brand Manufacturer"
              placeholder="e.g. Apple, Sony"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Select
              label="Product Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              options={[
                { value: 'mobiles', label: 'Mobile Phones' },
                { value: 'chargers', label: 'Chargers' },
                { value: 'headphones', label: 'Headphones' },
                { value: 'smartwatches', label: 'Smart Watches' },
                { value: 'covers', label: 'Mobile Covers' },
                { value: 'powerbanks', label: 'Power Banks' }
              ]}
            />
            <Input
              label="Original List Price ($)"
              type="number"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              required
            />
            <Input
              label="Discount Selling Price ($)"
              type="number"
              placeholder="e.g. Sale price (0 if none)"
              value={discountPrice}
              onChange={(e) => setDiscountPrice(Number(e.target.value))}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Stock Quantity"
              type="number"
              value={stock}
              onChange={(e) => setStock(Number(e.target.value))}
              required
            />
            <Input
              label="User Rating (1.0 - 5.0)"
              type="number"
              step="0.1"
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              required
            />
          </div>

          <Input
            label="Product Pitch / Description"
            placeholder="Introduce features, key values, and packaging details..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          {/* Product Image Selection & Upload */}
          <div className="border-t border-slate-200 dark:border-slate-800 pt-6 space-y-4">
            <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Product Image Media</h4>
            
            <div className="flex flex-col items-start gap-4">
              <div className="w-full">
                <Input
                  label="Product Image URL"
                  placeholder="Paste direct URL (e.g., https://unsplash.com/... or Imgur link)"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                />
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                Note: Direct file upload is disabled because Firebase Storage is not free on the Spark plan. Please paste a link to an image hosted on Imgur, Cloudinary, or any public server.
              </p>
            </div>
            
            {imageUrl && (
              <div className="mt-2 flex items-center gap-3 p-2 border border-slate-100 dark:border-slate-800 rounded-lg bg-slate-50/50 dark:bg-slate-900/50 w-fit">
                <img
                  loading="lazy"
                  src={imageUrl}
                  alt="Preview"
                  className="w-12 h-12 object-contain rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://placehold.co/100x100/f8fafc/94a3b8?text=Error';
                  }}
                />
                <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 truncate max-w-xs">{imageUrl}</span>
              </div>
            )}
          </div>

          <div className="flex gap-3 justify-end border-t border-slate-200 dark:border-slate-800 pt-4 mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsDialogOpen(false)}
              className="h-10 text-xs px-4 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              loading={isSubmitting}
              className="h-10 text-xs px-5 bg-blue-600 hover:bg-blue-700 text-white border-transparent"
            >
              Save Product Specs
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
