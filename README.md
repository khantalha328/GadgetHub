# GadgetHub — Online Mobile & Gadgets Store

> **E-Business Project | University Submission**  
> A full-stack B2C e-commerce web application for mobile phones and accessories

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![Firebase](https://img.shields.io/badge/Firebase-Firestore-orange?logo=firebase)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8?logo=tailwindcss)
![Vercel](https://img.shields.io/badge/Deployed-Vercel-black?logo=vercel)

---

## 📖 Project Overview

**GadgetHub** is a modern, production-grade e-commerce platform built for the mobile phones and gadgets industry. It serves as a complete B2C (Business-to-Consumer) solution with a customer-facing storefront and a protected administrator dashboard.

The platform was designed and developed as an **E-Business course project**, demonstrating real-world implementation of an online retail system including product management, cart & checkout, order tracking, and Firebase-powered backend.

---

## 🔍 Business Problem Solved

### The Problem
Consumers in Pakistan seeking to purchase mobile phones and accessories face significant challenges:

- **Fragmented market** — products spread across hundreds of unverified online sellers
- **Authenticity concerns** — no guarantee of genuine products or official warranty
- **No price transparency** — hidden charges and inconsistent pricing across platforms
- **Poor UX** — outdated interfaces, broken search, no stock information
- **No centralized order tracking** — buyers have no visibility into delivery status

### Our Solution
GadgetHub provides a centralized, trustworthy platform where:

- ✅ Customers browse **verified, in-stock** products from trusted brands (Apple, Samsung, Sony, Anker, etc.)
- ✅ Prices and discounts are **transparent and real-time**
- ✅ Multiple **payment options** are supported (COD, EasyPaisa, JazzCash, Bank Transfer)
- ✅ Order history is **fully trackable** by authenticated users
- ✅ **Admin staff** can manage inventory and fulfill orders in real time

---

## ✨ Core Features

### Customer Storefront
| Feature | Details |
|---|---|
| **Product Catalog** | Browse 500+ products with images, ratings, stock status |
| **Category Filtering** | Filter by Mobiles, Chargers, Headphones, Smartwatches, Covers, Power Banks |
| **Brand Filtering** | Filter products by specific brands within any category |
| **Search** | Real-time full-text search across product name, brand & description |
| **Sort Options** | Sort by Featured, Price (Low→High / High→Low), Customer Rating |
| **Load More** | Paginated product listing (6 per batch) with Load More button |
| **Product Detail** | Full description, image, price with discount, stock indicator, ratings |
| **Cart System** | Add/remove items, adjust quantities, stock-limited, persistent via localStorage |
| **Cart Badge** | Live item count in navbar, updates instantly |
| **Checkout** | Full shipping form with address auto-fill from previous orders |
| **Payment Methods** | COD, Credit Card (simulated), Bank Transfer (simulated), EasyPaisa/JazzCash |
| **Order Success** | Confirmation page with generated Order ID |
| **Order History** | Authenticated customers can view all their past orders |
| **Auth Guard** | Checkout & Orders are protected — redirects to login if unauthenticated |

### Admin Dashboard
| Feature | Details |
|---|---|
| **Overview Dashboard** | Gross sales, order volume, catalog count, low stock alerts |
| **Product Management** | Add, Edit, Delete products with full form validation |
| **Image Support** | External image URL input with fallback handling |
| **Order Management** | View all orders, filter by status, update order status |
| **Order Status Flow** | Pending → Confirmed → Shipped → Delivered → Cancelled |
| **Role Guard** | Dashboard is fully protected — only `admin` role users can access |
| **Low Stock Alerts** | Dashboard highlights items with ≤5 units remaining |

### Authentication
| Feature | Details |
|---|---|
| **Registration** | Email + password registration, auto-assigns `customer` role |
| **Login** | Email/password login with Firebase Auth |
| **Role System** | Two roles: `customer` and `admin` |
| **Persistent Session** | Login state survives page refresh |
| **Secure Logout** | Clears session from all contexts |

---

## 🛠️ Tools & Technologies

| Layer | Technology | Purpose |
|---|---|---|
| **Framework** | Next.js 15 (App Router) | Full-stack React framework, SSR & routing |
| **Language** | TypeScript 5 | Type-safe development |
| **Styling** | Tailwind CSS | Utility-first CSS framework |
| **Database** | Firebase Firestore | NoSQL real-time database |
| **Authentication** | Firebase Auth | Email/password auth |
| **File Storage** | Firebase Storage | Product image storage |
| **State Management** | React Context API | CartContext, AuthContext |
| **Icons** | Lucide React | Icon library |
| **Deployment** | Vercel | CI/CD + hosting |
| **Package Manager** | npm | Dependency management |

---

## 🚀 How to Run Locally

### Prerequisites
- **Node.js** v18 or later
- **npm** v9 or later
- A code editor (VS Code recommended)

### Step-by-Step Setup

**1. Clone the Repository**
```bash
git clone https://github.com/your-username/gadgethub.git
cd gadgethub
```

**2. Install Dependencies**
```bash
npm install
```

**3. Configure Environment Variables**

Copy the example environment file:
```bash
# On Windows (PowerShell):
Copy-Item .env.local.example .env.local

# On macOS/Linux:
cp .env.local.example .env.local
```

Open `.env.local` and fill in your Firebase credentials (see Firebase Setup below).

**4. Run the Development Server**
```bash
npm run dev
```

**5. Open in Browser**

Navigate to [http://localhost:3000](http://localhost:3000)

> **📝 Note:** If Firebase credentials are missing or set to mock values, the app automatically runs in **Mock Mode** — all data is stored in `localStorage`. No Firebase setup is required to demo the app locally!

---

## 🔥 Firebase Setup Instructions

To connect the app to a live Firebase backend instead of the mock localStorage system:

### Step 1: Create a Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add Project"** → Enter project name → Continue
3. (Optional) Disable Google Analytics → Click **"Create Project"**

### Step 2: Add a Web App
1. Click the **`</>` (Web)** icon on the project homepage
2. Enter an app nickname (e.g., `gadgethub-web`)
3. Click **"Register App"**
4. Copy the `firebaseConfig` object values

### Step 3: Fill Environment Variables
Open your `.env.local` file and replace the placeholder values:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### Step 4: Enable Firebase Services
In the Firebase Console:
1. **Authentication** → Sign-in method → Enable **Email/Password**
2. **Firestore Database** → Create database → Start in **test mode** (or apply security rules)
3. **Storage** → Get started (requires Blaze plan for production)

### Step 5: Apply Security Rules

**Firestore Rules:**
1. Firebase Console → Firestore Database → **Rules** tab
2. Copy the contents of `firestore.rules` from this project
3. Paste and click **Publish**

**Storage Rules:**
1. Firebase Console → Storage → **Rules** tab
2. Copy the contents of `storage.rules` from this project
3. Paste and click **Publish**

### Step 6: Firestore Indexes (Required for Sorting)

Create composite indexes in Firebase Console → Firestore → **Indexes**:

| Collection | Field | Order |
|---|---|---|
| `products` | `createdAt` | Descending |
| `orders` | `createdAt` | Descending |
| `orders` | `userId`, `createdAt` | Ascending, Descending |

> **💡 Tip:** When you run the app locally with Firestore, any missing indexes will appear as clickable links in the browser's Developer Console (F12). Click them to auto-create the required index.

### Step 7: Seed Demo Products (Optional)
The app auto-detects an empty Firestore collection and seeds 12 demo products on first load.

---

## 👤 Admin Login Instructions

### Default Admin Credentials (Mock Mode)
When running in Mock Mode (no Firebase configured):

```
Email:    admin@gadgethub.com
Password: admin123
```

> This account is pre-seeded in localStorage with the `admin` role. Log in at [http://localhost:3000/login](http://localhost:3000/login)

### Setting Up Admin in Firebase (Live Mode)

When connected to Firebase, admin accounts must be created manually:

1. Register a new account via the app's signup page
2. In Firebase Console → Firestore → `users` collection
3. Find the document with your user's UID
4. Edit the `role` field: change `"customer"` → `"admin"`
5. Log out and log back in — you'll now see the **Admin Panel** in the navbar

---

## 🌐 Deployment Steps (Vercel)

### Prerequisites
- A [GitHub](https://github.com) account
- A [Vercel](https://vercel.com) account (free tier works)
- Your Firebase project configured

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial GadgetHub deployment"
git remote add origin https://github.com/YOUR_USERNAME/gadgethub.git
git push -u origin main
```

### Step 2: Import to Vercel
1. Go to [vercel.com](https://vercel.com) and log in
2. Click **"Add New"** → **"Project"**
3. Import your GitHub repository
4. Vercel auto-detects Next.js — no build settings needed

### Step 3: Set Environment Variables
Before clicking Deploy:
1. Expand the **"Environment Variables"** section
2. Add each key-value pair from your `.env.local` file:
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
   - `NEXT_PUBLIC_FIREBASE_APP_ID`

### Step 4: Deploy
Click **"Deploy"** — Vercel builds and deploys your site automatically!

Your live URL will be: `https://your-project-name.vercel.app`

### Automatic Re-Deployments
Every `git push` to the `main` branch triggers an automatic re-deployment on Vercel.

---

## 📁 Project Structure

```
gadgethub/
├── app/
│   ├── (admin)/            # Admin route group (protected)
│   │   └── admin/
│   │       ├── dashboard/  # Overview stats & recent orders
│   │       ├── products/   # Product CRUD management
│   │       └── orders/     # Order management & status updates
│   ├── (store)/            # Customer storefront route group
│   │   ├── page.tsx        # Home page (hero, categories, about, contact)
│   │   ├── products/       # Product listing & detail pages
│   │   ├── cart/           # Shopping cart page
│   │   ├── checkout/       # Checkout form & order placement
│   │   ├── order-success/  # Post-order confirmation
│   │   └── orders/         # Customer order history
│   ├── layout.tsx          # Root layout with providers
│   ├── error.tsx           # Global error boundary
│   └── loading.tsx         # Global loading state
├── components/
│   ├── auth/               # AuthProvider, AuthGuard components
│   ├── cart/               # CartProvider, CartItem components
│   ├── layout/             # Header, Footer, AdminSidebar
│   ├── product/            # ProductCard component
│   └── ui/                 # Button, Card, Badge, Toast, etc.
├── hooks/
│   ├── useAuth.ts          # Auth context hook
│   └── useCart.ts          # Cart context hook
├── services/
│   ├── firebase.ts         # Firebase app initialization & mock mode detection
│   ├── db.ts               # All Firestore/localStorage CRUD operations
│   └── storage.ts          # Firebase Storage upload helper
├── types/
│   └── index.ts            # TypeScript interfaces (Product, Order, User, etc.)
├── utils/
│   ├── cn.ts               # Tailwind className merger
│   └── format.ts           # Price & date formatting utilities
├── firestore.rules         # Firestore security rules
├── storage.rules           # Firebase Storage security rules
├── .env.local.example      # Environment variable template
└── README.md               # This file
```

---

## 📸 Screenshots

> Run the application locally (`npm run dev`) and navigate to the following routes to see the UI:

| Page | Route |
|---|---|
| Home Page | `/` |
| Product Catalog | `/products` |
| Product Detail | `/products/[slug]` |
| Shopping Cart | `/cart` |
| Checkout | `/checkout` |
| Admin Dashboard | `/admin/dashboard` |
| Admin Products | `/admin/products` |
| Admin Orders | `/admin/orders` |

---

## 🔒 Security Model

| Rule | Implementation |
|---|---|
| Products are public | Any visitor can browse products |
| Cart requires no login | Cart is client-side (localStorage) |
| Checkout requires login | Protected by `AuthGuard` component |
| Orders visible to owner only | Filtered by `userId` in Firestore query |
| Admin dashboard requires `admin` role | `AdminGuard` checks `user.role === 'admin'` |
| Product CRUD admin-only | Enforced in Firestore security rules |
| Stock reduction only via `createOrder` | Clients cannot directly modify `stock` field |

---

## 👥 Team / Author

Developed as part of the **E-Business** course curriculum.

| Role | Responsibility |
|---|---|
| Full-Stack Developer | Next.js frontend, Firebase backend, Auth system |
| UI/UX Designer | Tailwind CSS design system, responsive layouts |
| Database Architect | Firestore schema, security rules, indexes |
| QA & Testing | End-to-end flow testing, bug identification & fixing |

---

## 📄 License

This project is developed for academic purposes as part of an E-Business university course.

---

*Built with ❤️ using Next.js 15, Firebase, and TypeScript*
