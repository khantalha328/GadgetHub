'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  ArrowLeft, 
  LogOut 
} from 'lucide-react';
import { cn } from '@/utils/cn';

export function AdminSidebar() {
  const pathname = usePathname();
  const { signOut, user } = useAuth();

  const links = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Products', href: '/admin/products', icon: Package },
    { name: 'Orders', href: '/admin/orders', icon: ShoppingBag },
  ];

  return (
    <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex flex-col h-[calc(100vh-4rem)] sticky top-16 transition-colors duration-200">
      {/* Header Profile */}
      <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex flex-col">
        <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">Control Panel</span>
        <span className="text-sm font-bold text-slate-800 dark:text-slate-100 mt-1 truncate">{user?.name}</span>
        <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 font-medium">Systems Administrator</span>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-4 space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all",
                isActive 
                  ? "bg-blue-50 text-blue-650 border-l-2 border-blue-600 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-500" 
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {link.name}
            </Link>
          );
        })}
      </nav>

      {/* Footer Controls */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-1">
        <Link
          href="/"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-wider text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 transition-all"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          View Storefront
        </Link>
        <button
          onClick={() => signOut()}
          className="flex w-full items-center gap-3 px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-wider text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all cursor-pointer text-left border-transparent"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;
