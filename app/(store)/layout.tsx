import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="flex-grow min-h-[calc(100vh-10rem)] bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-150 flex flex-col">
        {children}
      </main>
      <Footer />
    </>
  );
}
