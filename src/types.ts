export type Role = 'admin' | 'customer';

export interface User {
  id: string;
  name: string;
  role: Role;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  imageName: string; // just a descriptive name for the placeholder
  imageUrl?: string; // actual image URL if uploaded
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  items: CartItem[];
  total: number;
  status: 'Pending' | 'Completed' | 'Cancelled';
  date: string;
}
