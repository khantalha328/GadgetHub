import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import { AuthProvider } from '@/components/auth/AuthProvider';
import { CartProvider } from '@/components/cart/CartProvider';
import { ToastProvider } from '@/components/ui/Toast';
import { ThemeProvider } from '@/components/ui/ThemeProvider';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'GadgetHub - Premium Mobile & Gadget Store',
  description: 'Shop the latest smartphones, smartwatches, headphones, and premium audio equipment online at GadgetHub.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        {/*
          Anti-flash theme script — runs synchronously before first paint
          so there's no flash of wrong theme (FODT) on page load.
          strategy="beforeInteractive" ensures it runs before React hydrates.
        */}
        <Script id="theme-init" strategy="beforeInteractive">{`
          (function() {
            try {
              var s = localStorage.getItem('gh_theme');
              var d = window.matchMedia('(prefers-color-scheme: dark)').matches;
              if (s === 'dark' || (!s && d)) {
                document.documentElement.classList.add('dark');
              }
            } catch(e) {}
          })();
        `}</Script>
      </head>
      <body className={`${inter.className} min-h-full flex flex-col antialiased`}>
        <ThemeProvider>
          <AuthProvider>
            <CartProvider>
              <ToastProvider>
                {children}
              </ToastProvider>
            </CartProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
