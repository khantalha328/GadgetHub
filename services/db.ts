import { IS_MOCK, db } from './firebase';
import { Product, UserProfile, Order, OrderStatus } from '../types';
import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  updateDoc, 
  deleteDoc,
  orderBy,
  limit
} from 'firebase/firestore';

// ==========================================
// MOCK DATA & MOCK STORAGE HELPER
// ==========================================

const DEFAULT_MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-iphone15',
    name: 'iPhone 15 Pro Max',
    category: 'mobiles',
    brand: 'Apple',
    price: 1199,
    discountPrice: 1099,
    description: 'The ultimate iPhone featuring a strong and lightweight aerospace-grade titanium design, the innovative Action button, powerful camera upgrades, and the cutting-edge A17 Pro chip.',
    imageUrl: '/images/products/iphone_15_pro_max.jpg',
    stock: 15,
    rating: 4.8,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod-s24ultra',
    name: 'Samsung Galaxy S24 Ultra',
    category: 'mobiles',
    brand: 'Samsung',
    price: 1299,
    discountPrice: 1199,
    description: 'Welcome to the era of mobile AI. Experience a titanium finish, built-in S Pen, and a 200MP camera system with advanced nightography and zoom.',
    imageUrl: '/images/products/galaxy_s24_ultra.jpg',
    stock: 12,
    rating: 4.9,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod-apple-20w',
    name: 'Apple 20W USB-C Power Adapter',
    category: 'chargers',
    brand: 'Apple',
    price: 29,
    discountPrice: 19,
    description: 'The Apple 20W USB-C Power Adapter offers fast, efficient charging at home, in the office, or on the go.',
    imageUrl: '/images/products/charger.jpg',
    stock: 45,
    rating: 4.7,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod-anker-nano',
    name: 'Anker Nano II 65W Charger',
    category: 'chargers',
    brand: 'Anker',
    price: 59,
    discountPrice: 49,
    description: 'A powerful, compact charger with high-speed charging for laptops, tablets, and phones.',
    imageUrl: '/images/products/anker_nano.jpg',
    stock: 30,
    rating: 4.8,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod-wh1000xm5',
    name: 'Sony WH-1000XM5 Headphones',
    category: 'headphones',
    brand: 'Sony',
    price: 399,
    discountPrice: 348,
    description: 'Our industry-leading noise canceling headphones rewrite the rules of distraction-free listening. Dual processors control eight microphones.',
    imageUrl: '/images/products/sony_headphones.jpg',
    stock: 25,
    rating: 4.6,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod-airpods-pro',
    name: 'Apple AirPods Pro 2',
    category: 'headphones',
    brand: 'Apple',
    price: 249,
    discountPrice: 199,
    description: 'AirPods Pro feature up to 2x more Active Noise Cancellation, plus Adaptive Audio and Transparency mode.',
    imageUrl: '/images/products/airpods_pro.jpg',
    stock: 35,
    rating: 4.7,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod-applewatch9',
    name: 'Apple Watch Series 9 GPS',
    category: 'smartwatches',
    brand: 'Apple',
    price: 399,
    discountPrice: 349,
    description: 'A smarter, brighter, and mightier smartwatch. S9 SiP enables a super-bright display and magical Double Tap gesture.',
    imageUrl: '/images/products/apple_watch.jpg',
    stock: 20,
    rating: 4.5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod-galaxy-watch6',
    name: 'Samsung Galaxy Watch 6',
    category: 'smartwatches',
    brand: 'Samsung',
    price: 329,
    discountPrice: 279,
    description: 'Track your health and wellness with premium sensors and receive notifications directly on your wrist.',
    imageUrl: '/images/products/galaxy_watch6.jpg',
    stock: 15,
    rating: 4.4,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod-spigen-clear',
    name: 'Spigen Liquid Crystal iPhone Case',
    category: 'covers',
    brand: 'Spigen',
    price: 25,
    discountPrice: 15,
    description: 'Showcase the iPhone 15 Pro Max with clear clarity. Made of a flexible and shock-absorbent layer.',
    imageUrl: '/images/products/spigen_case.jpg',
    stock: 50,
    rating: 4.3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod-caseology-parallax',
    name: 'Caseology Parallax Galaxy S24 Case',
    category: 'covers',
    brand: 'Caseology',
    price: 29,
    discountPrice: 19,
    description: '3D Hexa Cube design offers enhanced ergonomics and textured TPU grip on all sides.',
    imageUrl: '/images/products/caseology_case.jpg',
    stock: 0,
    rating: 4.2,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod-anker-powercore',
    name: 'Anker PowerCore 20K Power Bank',
    category: 'powerbanks',
    brand: 'Anker',
    price: 69,
    discountPrice: 49,
    description: 'High-speed, high-capacity portable charger containing a massive 20,000mAh cells.',
    imageUrl: '/images/products/power_bank.jpg',
    stock: 40,
    rating: 4.8,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'prod-baseus-65w',
    name: 'Baseus 65W Power Bank 20K',
    category: 'powerbanks',
    brand: 'Baseus',
    price: 79,
    discountPrice: 59,
    description: 'Fast charging laptop portable power bank with numeric LED status indicator display screen.',
    imageUrl: '/images/products/baseus_powerbank.jpg',
    stock: 18,
    rating: 4.5,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

const getLocalStorage = (key: string, defaultValue: any) => {
  if (typeof window === 'undefined') return defaultValue;
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : defaultValue;
};

const setLocalStorage = (key: string, value: any) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(value));
};

const initMockStorage = () => {
  if (typeof window === 'undefined') return;
  if (!localStorage.getItem('gh_products')) {
    setLocalStorage('gh_products', DEFAULT_MOCK_PRODUCTS);
  }
  if (!localStorage.getItem('gh_users')) {
    setLocalStorage('gh_users', {
      'admin-uid': {
        uid: 'admin-uid',
        name: 'Store Admin',
        email: 'admin@gadgethub.com',
        role: 'admin',
        createdAt: new Date().toISOString(),
      },
      'customer-uid': {
        uid: 'customer-uid',
        name: 'Jane Doe',
        email: 'customer@gmail.com',
        role: 'customer',
        createdAt: new Date().toISOString(),
      }
    });
  }
  if (!localStorage.getItem('gh_orders')) {
    // Seed an initial mock order for tracking demonstration
    setLocalStorage('gh_orders', [
      {
        id: 'ORDER-DEMO123',
        userId: 'customer-uid',
        customerName: 'Jane Doe',
        customerEmail: 'customer@gmail.com',
        phone: '+1 (555) 0199',
        address: '123 Technology Lane, Apt 4B',
        city: 'San Francisco',
        items: [
          {
            productId: 'prod-iphone15',
            name: 'iPhone 15 Pro Max',
            price: 1199,
            quantity: 1,
            imageUrl: '/images/products/iphone_15_pro_max.jpg'
          }
        ],
        totalAmount: 1199,
        paymentMethod: 'cod',
        orderStatus: 'delivered',
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      }
    ]);
  }
};

// Initialize mock data storage
initMockStorage();

// ==========================================
// USER SERVICES
// ==========================================

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  if (IS_MOCK) {
    const usersMap = getLocalStorage('gh_users', {});
    return usersMap[uid] || null;
  }

  try {
    const docRef = doc(db, 'users', uid);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data() as UserProfile;
    }
    return null;
  } catch (error) {
    console.error('Error getting user profile:', error);
    throw error;
  }
}

export async function createUserProfile(uid: string, profile: Partial<UserProfile>): Promise<UserProfile> {
  const newProfile: UserProfile = {
    uid,
    name: profile.name || 'Store Shopper',
    email: profile.email || '',
    role: profile.role || 'customer',
    createdAt: profile.createdAt || new Date().toISOString(),
  };

  if (IS_MOCK) {
    const usersMap = getLocalStorage('gh_users', {});
    usersMap[uid] = newProfile;
    setLocalStorage('gh_users', usersMap);
    return newProfile;
  }

  try {
    const docRef = doc(db, 'users', uid);
    await setDoc(docRef, newProfile);
    return newProfile;
  } catch (error) {
    console.error('Error creating user profile:', error);
    throw error;
  }
}

export async function updateUserProfile(uid: string, updates: Partial<UserProfile>): Promise<void> {
  if (IS_MOCK) {
    const usersMap = getLocalStorage('gh_users', {});
    if (usersMap[uid]) {
      usersMap[uid] = {
        ...usersMap[uid],
        ...updates,
      };
      setLocalStorage('gh_users', usersMap);
    }
    return;
  }

  try {
    const docRef = doc(db, 'users', uid);
    await updateDoc(docRef, updates);
  } catch (error) {
    console.error('Error updating user profile:', error);
    throw error;
  }
}

// ==========================================
// PRODUCT SERVICES
// ==========================================

export async function getProducts(category?: string): Promise<Product[]> {
  if (IS_MOCK) {
    const products: Product[] = getLocalStorage('gh_products', DEFAULT_MOCK_PRODUCTS);
    if (category && category !== 'all') {
      return products.filter(p => p.category === category);
    }
    return products;
  }

  try {
    const colRef = collection(db, 'products');
    let q = query(colRef);
    
    if (category && category !== 'all') {
      q = query(colRef, where('category', '==', category));
    }
    
    const querySnapshot = await getDocs(q);
    const products: Product[] = [];
    querySnapshot.forEach((doc) => {
      products.push(doc.data() as Product);
    });
    return products;
  } catch (error) {
    console.error('Error getting products:', error);
    throw error;
  }
}

export async function getAllProductsAdmin(): Promise<Product[]> {
  if (IS_MOCK) {
    return getLocalStorage('gh_products', DEFAULT_MOCK_PRODUCTS);
  }

  try {
    const colRef = collection(db, 'products');
    const querySnapshot = await getDocs(colRef);
    const products: Product[] = [];
    querySnapshot.forEach((doc) => {
      products.push(doc.data() as Product);
    });
    return products;
  } catch (error) {
    console.error('Error getting all products for admin:', error);
    throw error;
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  // Slug is generated on products creation; in Mock Mode, we filter by name-slug mappings
  if (IS_MOCK) {
    const products: Product[] = getLocalStorage('gh_products', DEFAULT_MOCK_PRODUCTS);
    const formattedSlug = slug.toLowerCase();
    return products.find(p => p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') === formattedSlug) || null;
  }

  try {
    // In production Firestore, product catalog search utilizes id direct references or query matching on slug
    const colRef = collection(db, 'products');
    // We match by product name slugs or product ID matches
    const q = query(colRef, where('id', '==', slug));
    const querySnapshot = await getDocs(q);
    if (!querySnapshot.empty) {
      return querySnapshot.docs[0].data() as Product;
    }
    
    // Fallback search matching slugified names
    const allSnapshot = await getDocs(colRef);
    let foundProduct: Product | null = null;
    allSnapshot.forEach((doc) => {
      const p = doc.data() as Product;
      const computedSlug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      if (computedSlug === slug) {
        foundProduct = p;
      }
    });
    return foundProduct;
  } catch (error) {
    console.error('Error getting product by slug:', error);
    throw error;
  }
}

export async function createProduct(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product> {
  const id = 'prod-' + Math.random().toString(36).substr(2, 9);
  const newProduct: Product = {
    ...product,
    id,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  if (IS_MOCK) {
    const products: Product[] = getLocalStorage('gh_products', DEFAULT_MOCK_PRODUCTS);
    products.push(newProduct);
    setLocalStorage('gh_products', products);
    return newProduct;
  }

  try {
    const docRef = doc(db, 'products', id);
    await setDoc(docRef, newProduct);
    return newProduct;
  } catch (error) {
    console.error('Error creating product:', error);
    throw error;
  }
}

export async function updateProduct(id: string, updates: Partial<Product>): Promise<void> {
  if (IS_MOCK) {
    const products: Product[] = getLocalStorage('gh_products', DEFAULT_MOCK_PRODUCTS);
    const index = products.findIndex(p => p.id === id);
    if (index !== -1) {
      products[index] = {
        ...products[index],
        ...updates,
        updatedAt: new Date().toISOString()
      };
      setLocalStorage('gh_products', products);
    }
    return;
  }

  try {
    const docRef = doc(db, 'products', id);
    await updateDoc(docRef, {
      ...updates,
      updatedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error updating product:', error);
    throw error;
  }
}

export async function deleteProduct(id: string): Promise<void> {
  if (IS_MOCK) {
    const products: Product[] = getLocalStorage('gh_products', DEFAULT_MOCK_PRODUCTS);
    const filtered = products.filter(p => p.id !== id);
    setLocalStorage('gh_products', filtered);
    return;
  }

  try {
    const docRef = doc(db, 'products', id);
    await deleteDoc(docRef);
  } catch (error) {
    console.error('Error deleting product:', error);
    throw error;
  }
}

// ==========================================
// ORDER SERVICES
// ==========================================

export async function createOrder(orderData: Omit<Order, 'id' | 'createdAt' | 'orderStatus'>): Promise<Order> {
  const id = 'order-' + Math.random().toString(36).substr(2, 9).toUpperCase();
  const newOrder: Order = {
    ...orderData,
    id,
    orderStatus: 'pending',
    createdAt: new Date().toISOString(),
  };

  if (IS_MOCK) {
    const orders = getLocalStorage('gh_orders', []);
    orders.unshift(newOrder);
    setLocalStorage('gh_orders', orders);

    // Update stock levels
    const products: Product[] = getLocalStorage('gh_products', DEFAULT_MOCK_PRODUCTS);
    newOrder.items.forEach(item => {
      const pIdx = products.findIndex(p => p.id === item.productId);
      if (pIdx !== -1) {
        products[pIdx].stock = Math.max(0, products[pIdx].stock - item.quantity);
      }
    });
    setLocalStorage('gh_products', products);

    return newOrder;
  }

  try {
    const docRef = doc(db, 'orders', id);
    await setDoc(docRef, newOrder);
    
    // Deconstruct and decrease stock in production
    for (const item of newOrder.items) {
      const prodRef = doc(db, 'products', item.productId);
      const prodSnap = await getDoc(prodRef);
      if (prodSnap.exists()) {
        const prod = prodSnap.data() as Product;
        await updateDoc(prodRef, {
          stock: Math.max(0, prod.stock - item.quantity),
          updatedAt: new Date().toISOString()
        });
      }
    }
    return newOrder;
  } catch (error) {
    console.error('Error creating order:', error);
    throw error;
  }
}

export async function getOrders(userId?: string): Promise<Order[]> {
  if (IS_MOCK) {
    const orders: Order[] = getLocalStorage('gh_orders', []);
    if (userId) {
      return orders.filter(o => o.userId === userId);
    }
    return orders;
  }

  try {
    const colRef = collection(db, 'orders');
    // Using simple query searches without complex composite indexes
    const querySnapshot = await getDocs(colRef);
    const orders: Order[] = [];
    querySnapshot.forEach((doc) => {
      const o = doc.data() as Order;
      if (!userId || o.userId === userId) {
        orders.push(o);
      }
    });
    
    // Sort in code to avoid requiring complex firestore index definitions for custom sorting
    return orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } catch (error) {
    console.error('Error getting orders:', error);
    throw error;
  }
}

export async function getOrderById(id: string): Promise<Order | null> {
  if (IS_MOCK) {
    const orders: Order[] = getLocalStorage('gh_orders', []);
    return orders.find(o => o.id === id) || null;
  }

  try {
    const docRef = doc(db, 'orders', id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data() as Order;
    }
    return null;
  } catch (error) {
    console.error('Error getting order by ID:', error);
    throw error;
  }
}

export async function updateOrderStatus(id: string, status: OrderStatus): Promise<void> {
  if (IS_MOCK) {
    const orders: Order[] = getLocalStorage('gh_orders', []);
    const index = orders.findIndex(o => o.id === id);
    if (index !== -1) {
      orders[index].orderStatus = status;
      setLocalStorage('gh_orders', orders);
    }
    return;
  }

  try {
    const docRef = doc(db, 'orders', id);
    await updateDoc(docRef, {
      orderStatus: status,
    });
  } catch (error) {
    console.error('Error updating order status:', error);
    throw error;
  }
}

export async function seedProductsToFirestore(force = false): Promise<void> {
  if (IS_MOCK) {
    setLocalStorage('gh_products', DEFAULT_MOCK_PRODUCTS);
    return;
  }

  try {
    const colRef = collection(db, 'products');
    const querySnapshot = await getDocs(colRef);
    
    if (querySnapshot.empty || force) {
      for (const product of DEFAULT_MOCK_PRODUCTS) {
        const docRef = doc(db, 'products', product.id);
        await setDoc(docRef, product);
      }
      console.log('Seeded sample products to Firestore successfully.');
    }
  } catch (error) {
    console.error('Error seeding sample products to Firestore:', error);
    throw error;
  }
}
