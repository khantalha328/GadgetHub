'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { getProducts } from '@/services/db';
import { Product } from '@/types';
import { ProductCard } from '@/components/product/ProductCard';
import { Button } from '@/components/ui/Button';
import {
  Smartphone,
  Watch,
  Headphones,
  ArrowRight,
  ShieldCheck,
  Truck,
  RefreshCw,
  Zap,
  Shield,
  Battery,
  Mail,
  Phone,
  MapPin,
  Send,
  TrendingUp,
  Users,
  Star,
  Package,
  CheckCircle2,
  Globe,
} from 'lucide-react';

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    async function loadFeatured() {
      try {
        const data = await getProducts();
        setFeaturedProducts(data.slice(0, 4));
      } catch (error) {
        console.error('Error loading products on homepage:', error);
      } finally {
        setLoading(false);
      }
    }
    loadFeatured();
  }, []);

  const categories = [
    { name: 'Mobile Phones', value: 'mobiles', icon: Smartphone, desc: 'Premium smartphones & flagships', color: 'hover:border-blue-500/50 hover:shadow-md hover:shadow-blue-500/5' },
    { name: 'Chargers', value: 'chargers', icon: Zap, desc: 'Fast power adapters & cables', color: 'hover:border-amber-500/50 hover:shadow-md hover:shadow-amber-500/5' },
    { name: 'Headphones', value: 'headphones', icon: Headphones, desc: 'ANC headsets & dynamic buds', color: 'hover:border-indigo-500/50 hover:shadow-md hover:shadow-indigo-500/5' },
    { name: 'Smart Watches', value: 'smartwatches', icon: Watch, desc: 'Premium fitness & cellular trackers', color: 'hover:border-purple-500/50 hover:shadow-md hover:shadow-purple-500/5' },
    { name: 'Mobile Covers', value: 'covers', icon: Shield, desc: 'Shockproof clear cases & skins', color: 'hover:border-emerald-500/50 hover:shadow-md hover:shadow-emerald-500/5' },
    { name: 'Power Banks', value: 'powerbanks', icon: Battery, desc: 'High capacity portable chargers', color: 'hover:border-pink-500/50 hover:shadow-md hover:shadow-pink-500/5' },
  ];

  const stats = [
    { label: 'Products Listed', value: '500+', icon: Package, color: 'text-blue-600 bg-blue-50' },
    { label: 'Happy Customers', value: '10K+', icon: Users, color: 'text-emerald-600 bg-emerald-50' },
    { label: 'Avg. Rating', value: '4.8★', icon: Star, color: 'text-amber-600 bg-amber-50' },
    { label: 'Cities Served', value: '50+', icon: Globe, color: 'text-indigo-600 bg-indigo-50' },
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setContactSent(true);
    setContactForm({ name: '', email: '', message: '' });
    setTimeout(() => setContactSent(false), 5000);
  };

  return (
    <div className="flex flex-col w-full overflow-hidden pb-12 bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">

      {/* ── 1. HERO BANNER ────────────────────────────────────────────── */}
      <section className="relative py-20 md:py-32 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(37,99,235,0.08),rgba(255,255,255,0))] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(37,99,235,0.15),rgba(15,23,42,0))] border-b border-slate-100 dark:border-slate-800">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-70 dark:opacity-40" />
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-extrabold text-blue-600 bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 mb-6 tracking-wide animate-pulse dark:text-blue-400">
            🎉 NEW LAUNCH DEALS — UP TO 20% OFF
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 max-w-4xl leading-tight">
            GadgetHub — Online{' '}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
              Mobile & Gadgets Store
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-350 max-w-2xl mb-10 leading-relaxed">
            Your one-stop destination for the latest smartphones, smartwatches, headphones, and accessories.
            Authentic products, fast delivery, and unbeatable prices — all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center sm:w-auto">
            <Link href="/products">
              <Button size="lg" className="w-full sm:w-auto gap-2 bg-blue-600 hover:bg-blue-700 text-white border-transparent shadow-sm">
                Browse Shop
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="#about">
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-slate-200 dark:border-slate-800 text-slate-705 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900">
                About This Project
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 2. TRUST SIGNALS ─────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-4 p-5 rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
            <div className="p-3.5 rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-950 dark:text-white">Free Express Shipping</h4>
              <p className="text-xs text-slate-505 dark:text-slate-400 mt-0.5">Complimentary shipping on orders over $500.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-5 rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
            <div className="p-3.5 rounded-lg bg-indigo-50/80 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-950 dark:text-white">Official Brand Warranty</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">100% authentic gadgets with full local coverage.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-5 rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
            <div className="p-3.5 rounded-lg bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-950 dark:text-white">30-Day Easy Returns</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">No questions asked return policy on sealed gear.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. PLATFORM STATS ────────────────────────────────────────── */}
      <section className="bg-slate-900 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="flex flex-col items-center text-center gap-3">
                  <div className={`p-3 rounded-xl ${stat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-white">{stat.value}</p>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 4. CATEGORY BROWSER ──────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white">Browse Categories</h2>
            <p className="text-sm text-slate-500 mt-1">Explore our product lines tailored to your needs</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                href={`/products?category=${cat.value}`}
                className={`group flex flex-col p-6 rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 dark:border-slate-805 dark:bg-slate-900 ${cat.color}`}
              >
                <div className="p-3.5 rounded-lg bg-slate-50 w-fit text-slate-700 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors shadow-sm dark:bg-slate-800 dark:text-slate-300 dark:group-hover:bg-blue-900/30">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mt-6">{cat.name}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{cat.desc}</p>
                <span className="text-xs text-blue-600 font-bold mt-4 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all">
                  Explore Now
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── 5. FEATURED PRODUCTS ─────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white">Featured Gadgets</h2>
            <p className="text-sm text-slate-500 mt-1">Check out some of our top-rated trending products</p>
          </div>
          <Link href="/products" className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 transition-colors">
            View All
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-80 rounded-xl border border-slate-200 bg-white animate-pulse flex flex-col p-4 justify-between dark:border-slate-800 dark:bg-slate-900">
                <div className="h-36 w-full rounded bg-slate-100 dark:bg-slate-800" />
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
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* ── 6. ABOUT SECTION ─────────────────────────────────────────── */}
      <section id="about" className="bg-gradient-to-br from-slate-50 to-blue-50/30 border-y border-slate-200 py-20 dark:from-slate-900 dark:to-slate-950/40 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text Content */}
            <div>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold text-blue-600 bg-blue-100 border border-blue-200 dark:bg-blue-900/30 dark:border-blue-800 dark:text-blue-400 mb-4 tracking-wider uppercase">
                About GadgetHub
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
                Solving the Problem of{' '}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
                  Fragmented Gadget Shopping
                </span>
              </h2>
              <div className="space-y-4 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                <p>
                  <strong className="text-slate-800">The Business Problem:</strong> Consumers looking to purchase
                  mobile phones and accessories face a fragmented market. Products are scattered across
                  multiple physical stores and untrustworthy online listings, making price comparison
                  difficult, authenticity uncertain, and the overall buying experience frustrating.
                </p>
                <p>
                  <strong className="text-slate-800 dark:text-white">Our Solution:</strong> GadgetHub is a centralized
                  B2C e-commerce platform purpose-built for the mobile and gadgets vertical. It consolidates
                  products from trusted brands — Apple, Samsung, Sony, Anker, and more — under a single,
                  searchable, and filterable storefront.
                </p>
                <p>
                  Customers get real-time stock information, transparent pricing with discounts applied,
                  multiple payment options, and trackable order history. Store administrators get a
                  comprehensive dashboard to manage inventory, process orders, and monitor business
                  performance in real time.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  'Verified authentic products',
                  'Real-time stock management',
                  'Multiple payment methods',
                  'Secure Firebase backend',
                  'Admin order management',
                  'Mobile-responsive design',
                ].map((feature) => (
                  <div key={feature} className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Tech Stack Cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  title: 'Next.js 15',
                  desc: 'App Router with server/client components for optimal performance and SEO.',
                  color: 'border-slate-300 bg-white dark:border-slate-800 dark:bg-slate-900',
                  badge: 'Framework',
                  badgeColor: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
                },
                {
                  title: 'Firebase',
                  desc: 'Firestore for real-time database, Auth for secure login, Storage for images.',
                  color: 'border-amber-200 bg-amber-50/50 dark:border-amber-900/30 dark:bg-amber-950/20',
                  badge: 'Backend',
                  badgeColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
                },
                {
                  title: 'TypeScript',
                  desc: 'Strongly typed codebase with interfaces for all data models and service layers.',
                  color: 'border-blue-200 bg-blue-50/50 dark:border-blue-900/30 dark:bg-blue-950/20',
                  badge: 'Language',
                  badgeColor: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400',
                },
                {
                  title: 'Tailwind CSS',
                  desc: 'Utility-first styling with a consistent design system across all components.',
                  color: 'border-cyan-200 bg-cyan-50/50 dark:border-cyan-900/30 dark:bg-cyan-950/20',
                  badge: 'Styling',
                  badgeColor: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-400',
                },
                {
                  title: 'React Context',
                  desc: 'CartContext and AuthContext for global state management without Redux.',
                  color: 'border-purple-200 bg-purple-50/50 dark:border-purple-900/30 dark:bg-purple-950/20',
                  badge: 'State',
                  badgeColor: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400',
                },
                {
                  title: 'Vercel',
                  desc: 'Zero-config deployment with automatic CI/CD from GitHub for production hosting.',
                  color: 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/30 dark:bg-emerald-950/20',
                  badge: 'Deployment',
                  badgeColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400',
                },
              ].map((tech) => (
                <div
                  key={tech.title}
                  className={`p-4 rounded-xl border ${tech.color} flex flex-col gap-2 transition-all hover:shadow-sm`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">{tech.title}</h4>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${tech.badgeColor} shrink-0`}>
                      {tech.badge}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">{tech.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. WHY CHOOSE US ─────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-3">Why Shop at GadgetHub?</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
            We built this platform to address real pain points in the mobile gadget market
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: ShieldCheck,
              title: 'Guaranteed Authenticity',
              desc: 'Every product is sourced directly from brand-authorized distributors. You get genuine items with full manufacturer warranty and PTA approval on all smartphones.',
              color: 'text-blue-600 bg-blue-50 border-blue-100',
              darkColor: 'dark:text-blue-400 dark:bg-blue-900/30 dark:border-blue-800',
            },
            {
              icon: TrendingUp,
              title: 'Competitive Pricing',
              desc: 'Our platform compares market rates to offer the best prices. Seasonal discounts, flash sales, and loyalty deals ensure customers always get value for money.',
              color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
              darkColor: 'dark:text-emerald-400 dark:bg-emerald-900/30 dark:border-emerald-800',
            },
            {
              icon: Truck,
              title: 'Reliable Fulfillment',
              desc: 'Orders are processed same-day with real-time tracking. Cash on Delivery is available nationwide, with EasyPaisa and JazzCash for digital convenience.',
              color: 'text-indigo-600 bg-indigo-50 border-indigo-100',
              darkColor: 'dark:text-indigo-400 dark:bg-indigo-900/30 dark:border-indigo-800',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex flex-col gap-4 p-6 rounded-xl bg-white border border-slate-200 hover:shadow-md transition-all duration-200 dark:bg-slate-900 dark:border-slate-800">
                <div className={`p-3.5 rounded-xl border w-fit ${item.color} ${item.darkColor}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── 8. CONTACT SECTION ───────────────────────────────────────── */}
      <section id="contact" className="bg-slate-900 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left: Contact Info */}
            <div>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold text-blue-400 bg-blue-900/40 border border-blue-800 mb-4 tracking-wider uppercase">
                Get In Touch
              </span>
              <h2 className="text-3xl font-extrabold text-white mb-4">Contact & Support</h2>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                Have questions about a product, your order, or want to partner with us?
                Our customer support team is available 6 days a week to help you.
              </p>

              <div className="space-y-5">
                {[
                  {
                    icon: Mail,
                    label: 'Email Support',
                    value: 'support@gadgethub.com',
                    sub: 'We reply within 24 hours',
                  },
                  {
                    icon: Phone,
                    label: 'Phone / WhatsApp',
                    value: '+92 300 123 4567',
                    sub: 'Mon–Sat, 9 AM to 7 PM PKT',
                  },
                  {
                    icon: MapPin,
                    label: 'Business Address',
                    value: 'Technology Park, Block 7, Gulshan-e-Iqbal, Karachi',
                    sub: 'Walk-in visits by appointment',
                  },
                ].map((info) => {
                  const Icon = info.icon;
                  return (
                    <div key={info.label} className="flex items-start gap-4">
                      <div className="p-2.5 rounded-lg bg-blue-900/50 text-blue-400 border border-blue-800/50 shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-0.5">{info.label}</p>
                        <p className="text-sm text-white font-semibold">{info.value}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{info.sub}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8">
              <h3 className="text-lg font-bold text-white mb-6">Send Us a Message</h3>

              {contactSent ? (
                <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                  <div className="p-4 rounded-full bg-emerald-900/50 border border-emerald-700 text-emerald-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-base">Message Received!</p>
                    <p className="text-slate-400 text-xs mt-1">
                      Thank you for reaching out. We will get back to you within 24 hours.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">Your Name</label>
                    <input
                      type="text"
                      placeholder="Muhammad Ali"
                      value={contactForm.name}
                      onChange={(e) => setContactForm(f => ({ ...f, name: e.target.value }))}
                      required
                      className="w-full h-11 px-4 rounded-lg bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">Email Address</label>
                    <input
                      type="email"
                      placeholder="ali@example.com"
                      value={contactForm.email}
                      onChange={(e) => setContactForm(f => ({ ...f, email: e.target.value }))}
                      required
                      className="w-full h-11 px-4 rounded-lg bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">Message</label>
                    <textarea
                      placeholder="Tell us about your query, order issue, or product question..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm(f => ({ ...f, message: e.target.value }))}
                      required
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full h-11 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold text-sm transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. FINAL CTA ──────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-10 text-center text-white shadow-xl shadow-blue-500/20">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">Ready to Find Your Next Gadget?</h2>
          <p className="text-blue-100 text-sm mb-8 max-w-md mx-auto leading-relaxed">
            Browse our full catalog of 500+ products. New arrivals every week from the world's top tech brands.
          </p>
          <Link href="/products">
            <Button
              size="lg"
              className="bg-white text-blue-700 hover:bg-blue-50 border-transparent font-extrabold shadow-md gap-2"
            >
              Shop All Products
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
