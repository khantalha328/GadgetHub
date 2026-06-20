'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { UserRole } from '@/types';
import {
  Eye, EyeOff, CheckCircle2, AlertCircle, Mail, Lock,
  User as UserIcon, ShieldCheck, ArrowRight, Smartphone,
  Star, Truck, Package,
} from 'lucide-react';
import Link from 'next/link';

/* ─── tiny field component ────────────────────────────────── */
function Field({
  label, id, type = 'text', placeholder, value, onChange,
  required, icon: Icon, error,
  rightSlot,
}: {
  label: string; id: string; type?: string; placeholder: string;
  value: string; onChange: (v: string) => void; required?: boolean;
  icon: React.ElementType; error?: string; rightSlot?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
        {label}
      </label>
      <div className="relative">
        <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500 pointer-events-none" />
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={e => onChange(e.target.value)}
          required={required}
          className={[
            'w-full h-11 pl-10 pr-10 rounded-xl border text-sm transition-all duration-200',
            'bg-slate-50 dark:bg-slate-800/60',
            'text-slate-900 dark:text-slate-100',
            'placeholder-slate-400 dark:placeholder-slate-500',
            'focus:outline-none focus:ring-2',
            error
              ? 'border-red-400 dark:border-red-600 focus:ring-red-500/20 focus:border-red-400'
              : 'border-slate-200 dark:border-slate-700 focus:ring-blue-500/20 focus:border-blue-500',
          ].join(' ')}
        />
        {rightSlot && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {rightSlot}
          </div>
        )}
      </div>
      {error && (
        <p className="text-xs text-red-500 dark:text-red-400 font-medium">{error}</p>
      )}
    </div>
  );
}

/* ─── main form component ─────────────────────────────────── */
function LoginFormContent() {
  const router    = useRouter();
  const params    = useSearchParams();
  const { user, signIn, signUp, loading } = useAuth();

  const [tab,           setTab]           = useState<'login' | 'signup'>('login');
  const [name,          setName]          = useState('');
  const [email,         setEmail]         = useState('');
  const [password,      setPassword]      = useState('');
  const [role,          setRole]          = useState<UserRole>('customer');
  const [showPwd,       setShowPwd]       = useState(false);
  const [fieldErrors,   setFieldErrors]   = useState<Record<string, string>>({});
  const [globalError,   setGlobalError]   = useState('');
  const [signupOk,      setSignupOk]      = useState(false);
  const [signupEmail,   setSignupEmail]   = useState('');

  const redirect = params.get('redirect') || '/';

  useEffect(() => { if (user) router.push(redirect); }, [user]);

  /* ── validation ─────────────────────────────────────────── */
  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!name.trim() && tab === 'signup') errs.name = 'Full name is required.';
    if (!email.trim()) errs.email = 'Email address is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Enter a valid email address.';
    if (!password) errs.password = 'Password is required.';
    else if (tab === 'signup' && password.length < 6) errs.password = 'Password must be at least 6 characters.';
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  /* ── submit ─────────────────────────────────────────────── */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGlobalError('');
    if (!validate()) return;

    try {
      if (tab === 'login') {
        await signIn(email, password);
      } else {
        await signUp(email, password, name, role);
        setSignupEmail(email);
        setSignupOk(true);
        setName(''); setEmail(''); setPassword('');
        setTimeout(() => { setTab('login'); setSignupOk(false); }, 4000);
      }
    } catch (err: any) {
      const code = err?.code ?? '';
      const msgs: Record<string, string> = {
        'auth/invalid-email':       'Invalid email address format.',
        'auth/weak-password':       'Password must be at least 6 characters.',
        'auth/email-already-in-use':'This email is already registered.',
        'auth/user-not-found':      'No account found with this email.',
        'auth/wrong-password':      'Incorrect password.',
        'auth/invalid-credential':  'Wrong email or password.',
      };
      setGlobalError(msgs[code] ?? err?.message ?? 'Authentication failed. Please try again.');
    }
  };

  const switchTab = (t: 'login' | 'signup') => {
    setTab(t); setFieldErrors({}); setGlobalError('');
    setSignupOk(false); setShowPwd(false); setPassword('');
  };

  /* ── features shown on the left panel ───────────────────── */
  const features = [
    { icon: Package,    text: '500+ verified gadgets in stock'       },
    { icon: Truck,      text: 'Free shipping on orders over $500'    },
    { icon: ShieldCheck,text: 'Official brand warranty on all items' },
    { icon: Star,       text: '4.8★ average rating from 10K+ buyers' },
  ];

  return (
    <div className="flex-grow flex min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950">

      {/* ── LEFT: Brand panel ─────────────────────────────── */}
      <div className="hidden lg:flex flex-col justify-between w-[45%] bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-12 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-white/5" />
        <div className="absolute -bottom-32 -right-20 w-96 h-96 rounded-full bg-white/5" />
        <div className="absolute top-1/2 -right-10 w-40 h-40 rounded-full bg-indigo-500/20" />

        {/* Brand logo */}
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-3 w-fit group">
            <div className="p-2 rounded-xl bg-white/10 group-hover:bg-white/20 transition-colors">
              <Smartphone className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-extrabold text-white tracking-tight">GadgetHub</span>
          </Link>
        </div>

        {/* Headline */}
        <div className="relative z-10 space-y-6">
          <div>
            <p className="text-blue-200 text-xs font-bold uppercase tracking-widest mb-3">
              Pakistan's #1 Gadget Store
            </p>
            <h2 className="text-3xl font-extrabold text-white leading-tight">
              Your next favourite<br />gadget is one click away.
            </h2>
            <p className="mt-4 text-blue-100/80 text-sm leading-relaxed max-w-xs">
              Join thousands of tech enthusiasts who trust GadgetHub for authentic products,
              fast delivery, and unbeatable prices.
            </p>
          </div>

          {/* Feature list */}
          <ul className="space-y-3">
            {features.map(f => {
              const Icon = f.icon;
              return (
                <li key={f.text} className="flex items-center gap-3">
                  <div className="p-1.5 rounded-lg bg-white/10 shrink-0">
                    <Icon className="w-3.5 h-3.5 text-blue-100" />
                  </div>
                  <span className="text-sm text-blue-100/90 font-medium">{f.text}</span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Bottom testimonial */}
        <div className="relative z-10 p-5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10">
          <div className="flex gap-1 mb-2">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />)}
          </div>
          <p className="text-sm text-white/90 leading-relaxed italic">
            "Amazing platform! Got my iPhone 15 Pro Max delivered the next day. Genuine product, great price."
          </p>
          <p className="text-xs text-blue-200 font-bold mt-3">— Ali Hassan, Karachi</p>
        </div>
      </div>

      {/* ── RIGHT: Form panel ─────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md animate-slide-up">

          {/* Mobile-only logo */}
          <div className="flex lg:hidden items-center gap-2.5 mb-8">
            <div className="p-2 rounded-xl bg-blue-600">
              <Smartphone className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              GadgetHub
            </span>
          </div>

          {/* Page title */}
          <div className="mb-8">
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
              {tab === 'login' ? 'Welcome back 👋' : 'Create your account'}
            </h1>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
              {tab === 'login'
                ? 'Sign in to continue shopping, track orders & more.'
                : 'Join GadgetHub — it only takes 30 seconds.'}
            </p>
          </div>

          {/* Tab switcher */}
          <div className="flex mb-8 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            {(['login', 'signup'] as const).map(t => (
              <button
                key={t}
                onClick={() => switchTab(t)}
                className={[
                  'flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-200 cursor-pointer',
                  tab === t
                    ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-sm border border-slate-200 dark:border-slate-600'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300',
                ].join(' ')}
              >
                {t === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          {/* ── Signup success banner ──────────────────────── */}
          {signupOk && (
            <div className="mb-6 p-4 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/20 flex items-start gap-3 animate-fade-in">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-emerald-800 dark:text-emerald-300">Account created!</p>
                <p className="text-xs text-emerald-700 dark:text-emerald-400 mt-0.5 leading-relaxed">
                  <span className="font-semibold">{signupEmail}</span> is registered.
                  Switching to Sign In — please log in with your new credentials.
                </p>
              </div>
            </div>
          )}

          {/* ── Global error ───────────────────────────────── */}
          {globalError && (
            <div className="mb-6 p-4 rounded-xl border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20 flex items-start gap-3 animate-fade-in">
              <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <p className="text-sm text-red-700 dark:text-red-400 font-medium">{globalError}</p>
            </div>
          )}

          {/* ── Form ───────────────────────────────────────── */}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>

            {tab === 'signup' && (
              <Field
                id="name" label="Full Name" placeholder="Muhammad Ali"
                value={name} onChange={setName} required icon={UserIcon}
                error={fieldErrors.name}
              />
            )}

            <Field
              id="email" label="Email Address" type="email"
              placeholder="you@example.com"
              value={email} onChange={setEmail} required icon={Mail}
              error={fieldErrors.email}
            />

            <Field
              id="password" label="Password"
              type={showPwd ? 'text' : 'password'}
              placeholder="••••••••"
              value={password} onChange={setPassword} required icon={Lock}
              error={fieldErrors.password}
              rightSlot={
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => setShowPwd(v => !v)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors cursor-pointer"
                  aria-label={showPwd ? 'Hide password' : 'Show password'}
                >
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
            />

            {/* Role selector for signup */}
            {tab === 'signup' && (
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Account Type
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {([
                    { value: 'customer', label: 'Customer',    desc: 'Shop & track orders' },
                    { value: 'admin',    label: 'Admin',       desc: 'Manage store & catalog' },
                  ] as { value: UserRole; label: string; desc: string }[]).map(opt => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setRole(opt.value)}
                      className={[
                        'flex flex-col items-start p-3 rounded-xl border text-left transition-all duration-200 cursor-pointer',
                        role === opt.value
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-600'
                          : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 bg-white dark:bg-slate-800/40',
                      ].join(' ')}
                    >
                      <span className={`text-xs font-bold ${role === opt.value ? 'text-blue-600' : 'text-slate-700 dark:text-slate-300'}`}>
                        {opt.label}
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{opt.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className={[
                'w-full h-12 mt-2 rounded-xl font-bold text-sm flex items-center justify-center gap-2 cursor-pointer',
                'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20',
                'disabled:opacity-60 disabled:cursor-not-allowed',
                'transition-all duration-200 active:scale-[0.98]',
              ].join(' ')}
            >
              {loading ? (
                <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              ) : (
                <>
                  {tab === 'login' ? 'Sign In' : 'Create Account'}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200 dark:border-slate-700" />
            </div>
            <div className="relative flex justify-center">
              <span className="px-3 text-[11px] font-semibold text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-950">
                {tab === 'login' ? "Don't have an account?" : 'Already have an account?'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => switchTab(tab === 'login' ? 'signup' : 'login')}
            className={[
              'w-full h-11 rounded-xl border font-bold text-sm cursor-pointer',
              'border-slate-200 dark:border-slate-700',
              'text-slate-700 dark:text-slate-300',
              'bg-white dark:bg-slate-800/40',
              'hover:bg-slate-50 dark:hover:bg-slate-800',
              'transition-all duration-200 active:scale-[0.98]',
            ].join(' ')}
          >
            {tab === 'login' ? 'Create a Free Account' : 'Sign In Instead'}
          </button>

          {/* Demo credentials hint */}
          <div className="mt-6 p-3.5 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/50">
            <p className="text-[11px] text-blue-700 dark:text-blue-300 leading-relaxed text-center font-medium">
              🔑 <span className="font-bold">Demo Admin:</span>{' '}
              <code className="font-mono font-bold">admin@gadgethub.com</code> — any password
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── page wrapper with Suspense ─────────────────────────── */
export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="flex-grow flex items-center justify-center min-h-[60vh] bg-slate-50 dark:bg-slate-950">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
            <Smartphone className="w-5 h-5 text-white" />
          </div>
          <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    }>
      <LoginFormContent />
    </Suspense>
  );
}
