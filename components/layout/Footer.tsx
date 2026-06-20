import Link from 'next/link';
import { Smartphone, Mail, Phone, MapPin, Code2, ExternalLink } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-slate-900 text-slate-300">
      {/* Main Footer Body */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Column 1: Brand */}
          <div className="flex flex-col gap-4 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 w-fit">
              <div className="p-1.5 rounded-lg bg-blue-600">
                <Smartphone className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-extrabold tracking-tight text-white">GadgetHub</span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              Pakistan's premier online destination for authentic smartphones, smartwatches,
              headphones, and accessories. Trusted by thousands of customers nationwide.
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">E-Business Project</span>
              <span className="w-1 h-1 rounded-full bg-slate-600 inline-block" />
              <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">University Submission</span>
            </div>
          </div>

          {/* Column 2: Shop */}
          <div>
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Shop Categories</h4>
            <ul className="space-y-2.5 text-xs font-semibold">
              <li>
                <Link href="/products?category=mobiles" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-blue-600 inline-block shrink-0" />
                  Smartphones
                </Link>
              </li>
              <li>
                <Link href="/products?category=smartwatches" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-purple-600 inline-block shrink-0" />
                  Smartwatches
                </Link>
              </li>
              <li>
                <Link href="/products?category=headphones" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-indigo-500 inline-block shrink-0" />
                  Headphones
                </Link>
              </li>
              <li>
                <Link href="/products?category=chargers" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-amber-500 inline-block shrink-0" />
                  Chargers
                </Link>
              </li>
              <li>
                <Link href="/products?category=covers" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-emerald-500 inline-block shrink-0" />
                  Mobile Covers
                </Link>
              </li>
              <li>
                <Link href="/products?category=powerbanks" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-pink-500 inline-block shrink-0" />
                  Power Banks
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Links */}
          <div>
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Customer Care</h4>
            <ul className="space-y-2.5 text-xs font-semibold">
              <li>
                <Link href="/products" className="hover:text-blue-400 transition-colors">Browse All Products</Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-blue-400 transition-colors">Shopping Cart</Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-blue-400 transition-colors">Track My Orders</Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-blue-400 transition-colors">Checkout</Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-blue-400 transition-colors">About GadgetHub</Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-blue-400 transition-colors">Contact Support</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Contact Info</h4>
            <ul className="space-y-3.5 text-xs">
              <li className="flex items-start gap-3">
                <Mail className="w-3.5 h-3.5 text-blue-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-slate-300 font-semibold">support@gadgethub.com</p>
                  <p className="text-slate-500 text-[10px] mt-0.5">Reply within 24 hours</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-3.5 h-3.5 text-blue-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-slate-300 font-semibold">+92 300 123 4567</p>
                  <p className="text-slate-500 text-[10px] mt-0.5">Mon–Sat, 9 AM – 7 PM PKT</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-3.5 h-3.5 text-blue-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-slate-300 font-semibold leading-snug">Technology Park, Block 7, Gulshan-e-Iqbal, Karachi</p>
                </div>
              </li>
            </ul>

            {/* Tech Badges */}
            <div className="mt-6">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Built With</p>
              <div className="flex flex-wrap gap-1.5">
                {['Next.js 15', 'Firebase', 'TypeScript', 'Tailwind'].map((tech) => (
                  <span key={tech} className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 border border-slate-700 text-slate-400">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-[11px] text-slate-500">
              © {currentYear} <span className="font-bold text-slate-400">GadgetHub</span> — Online Mobile & Gadgets Store. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[11px] text-slate-500 hover:text-slate-300 transition-colors font-semibold"
              >
                <Code2 className="w-3.5 h-3.5" />
                Source Code
              </Link>
              <Link
                href="/#about"
                className="flex items-center gap-1.5 text-[11px] text-slate-500 hover:text-slate-300 transition-colors font-semibold"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Project Info
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
