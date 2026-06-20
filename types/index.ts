export type UserRole = 'admin' | 'customer';

export interface UserProfile {
  uid: string;
  name: string;      // maps to displayName
  email: string;
  role: UserRole;
  createdAt: any;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  discountPrice: number; // for sales/discounts
  description: string;
  imageUrl: string;      // single product image URL
  stock: number;
  rating: number;
  createdAt: any;
  updatedAt: any;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string; // matches product.imageUrl
}

export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  phone: string;
  address: string;
  city: string;
  items: OrderItem[];
  totalAmount: number;
  paymentMethod: 'cod' | 'card' | 'bank_transfer' | 'easypaisa_jazzcash';
  orderStatus: OrderStatus;
  createdAt: any;
}
