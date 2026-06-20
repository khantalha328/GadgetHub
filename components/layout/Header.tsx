'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';
import { useTheme } from '@/components/ui/ThemeProvider';
import { ShoppingBag, User, LogOut, LayoutDashboard, Menu, X, Sun, Moon } from 'lucide-react';
import { cn } from '@/utils/cn';

export function Header() {
  const { user, signOut } = useAuth();
  const { cartCount } = useCart();
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categories = [
    { name: 'All Products', href: '/products' },
    { name: 'Mobile Phones', href: '/products?category=mobiles' },
    { name: 'Chargers', href: '/products?category=chargers' },
    { name: 'Headphones', href: '/products?category=headphones' },
    { name: 'Smart Watches', href: '/products?category=smartwatches' },
  ];

  const isActive = (href: string) => {
    if (href === '/products') {
      return pathname === '/products';
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-sm dark:bg-slate-900/95 dark:border-slate-700">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
                GadgetHub
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex space-x-8">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className={cn(
                  "text-xs font-bold uppercase tracking-wider transition-colors hover:text-blue-600",
                  isActive(cat.href) ? "text-blue-600" : "text-slate-600 dark:text-slate-300"
                )}
              >
                {cat.name}
              </Link>
            ))}
          </nav>

          {/* Desktop: User, Cart & Dark Mode */}
          <div className="hidden md:flex items-center gap-3">
            {user?.role === 'admin' && (
              <Link
                href="/admin/dashboard"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-blue-600 bg-blue-50 border border-blue-100 hover:bg-blue-100 transition-all duration-200 dark:bg-blue-900/30 dark:border-blue-800"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                Admin Panel
              </Link>
            )}

            {/* Cart Icon */}
            <Link
              href="/cart"
              className="relative p-2 text-slate-600 hover:text-blue-600 transition-colors rounded-lg hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white ring-2 ring-white dark:ring-slate-900 animate-pulse">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Dark Mode Toggle — pill style */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="relative flex items-center w-14 h-7 rounded-full transition-colors duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
              style={{ backgroundColor: theme === 'dark' ? '#3b82f6' : '#e2e8f0' }}
            >
              {/* Sliding thumb */}
              <span
                className="absolute flex items-center justify-center w-5 h-5 rounded-full bg-white shadow-md transition-all duration-300"
                style={{ left: theme === 'dark' ? '1.625rem' : '0.25rem' }}
              >
                {theme === 'dark'
                  ? <Moon className="w-3 h-3 text-blue-600" />
                  : <Sun className="w-3 h-3 text-amber-500" />}
              </span>
            </button>

            {/* Profile / Login */}
            {user ? (
              <div className="flex items-center gap-3 pl-2 border-l border-slate-200 dark:border-slate-700">
                <div className="flex flex-col text-right">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100 leading-snug">{user.name}</span>
                  <span className="text-[10px] text-slate-400 capitalize font-medium">{user.role}</span>
                </div>
                
                {user.role === 'customer' && (
                  <Link href="/orders" className="p-2 text-slate-600 hover:text-blue-600 rounded-lg hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800" title="My Orders">
                    <User className="w-4 h-4" />
                  </Link>
                )}
                
                <button
                  onClick={() => signOut()}
                  className="p-2 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50/50 dark:hover:bg-red-900/20 transition-colors cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-1 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-50 border border-slate-200 hover:bg-slate-100 dark:text-slate-200 dark:bg-slate-800 dark:border-slate-700 dark:hover:bg-slate-700 transition-all"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile: Cart + Dark Mode + Hamburger */}
          <div className="flex md:hidden items-center gap-2">
            {/* Cart Icon for Mobile */}
            <Link
              href="/cart"
              className="relative p-2 text-slate-600 hover:text-blue-600 transition-colors rounded-lg dark:text-slate-300"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[9px] font-bold text-white ring-1 ring-white dark:ring-slate-900">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Dark Mode Toggle (Mobile) — pill style */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="relative flex items-center w-12 h-6 rounded-full transition-colors duration-300 cursor-pointer focus:outline-none"
              style={{ backgroundColor: theme === 'dark' ? '#3b82f6' : '#e2e8f0' }}
            >
              <span
                className="absolute flex items-center justify-center w-4 h-4 rounded-full bg-white shadow-md transition-all duration-300"
                style={{ left: theme === 'dark' ? '1.375rem' : '0.2rem' }}
              >
                {theme === 'dark'
                  ? <Moon className="w-2.5 h-2.5 text-blue-600" />
                  : <Sun className="w-2.5 h-2.5 text-amber-500" />}
              </span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 space-y-3 shadow-md">
          <div className="space-y-1">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "block px-3 py-2 rounded-lg text-sm font-semibold transition-colors",
                  isActive(cat.href)
                    ? "bg-blue-50 text-blue-600 dark:bg-blue-900/30"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                )}
              >
                {cat.name}
              </Link>
            ))}
          </div>

          {user?.role === 'admin' && (
            <Link
              href="/admin/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 border border-blue-100 dark:bg-blue-900/30 dark:border-blue-800"
            >
              <LayoutDashboard className="w-4 h-4" />
              Admin Panel
            </Link>
          )}

          <div className="pt-2 border-t border-slate-100 dark:border-slate-700">
            {user ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between px-3 py-1">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-100">{user.name}</span>
                    <span className="text-xs text-slate-500 capitalize">{user.role}</span>
                  </div>
                  {user.role === 'customer' && (
                    <Link
                      href="/orders"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-xs text-blue-600 font-bold"
                    >
                      My Orders
                    </Link>
                  )}
                </div>
                <button
                  onClick={() => {
                    signOut();
                    setMobileMenuOpen(false);
                  }}
                  className="flex w-full items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-red-500 bg-red-50 border border-red-100 dark:bg-red-900/20 dark:border-red-900 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-50 border border-slate-200 dark:text-slate-200 dark:bg-slate-800 dark:border-slate-700"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
