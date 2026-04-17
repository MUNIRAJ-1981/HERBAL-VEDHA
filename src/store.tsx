import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Product, CartItem, Order } from './types';

interface AppState {
  user: User | null;
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  
  login: (name: string, role: 'admin' | 'customer') => void;
  logout: () => void;
  
  addProduct: (product: Omit<Product, 'id'>) => void;
  deleteProduct: (id: string) => void;
  
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  
  placeOrder: () => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  clearOrders: () => void;
}

const StoreContext = createContext<AppState | undefined>(undefined);

const INITIAL_PRODUCTS: Product[] = [
  { id: '1', name: 'Ashwagandha Root', price: 450, imageName: 'Tulsi Extract', description: 'Pure ashwagandha for wellness.' },
  { id: '2', name: 'Pure Neem Leaf', price: 290, imageName: 'Neem Paste', description: 'Organic neem for skin care.' },
  { id: '3', name: 'Brahmi Revitalizer', price: 820, imageName: 'Brahmi Oil', description: 'Brain tonic.' },
  { id: '4', name: 'Himalayan Shilajit', price: 1250, imageName: 'Shilajit', description: 'Energy booster.' },
  { id: '5', name: 'Organic Turmeric', price: 180, imageName: 'Turmeric', description: 'Anti-inflammatory.' },
  { id: '6', name: 'Triphala Churna', price: 340, imageName: 'Triphala', description: 'Digestive support.' },
  { id: '7', name: 'Liquorice Powder', price: 250, imageName: 'Liquorice Powder', imageUrl: 'https://picsum.photos/seed/liquorice/400/400', description: '100% natural Glycyrrhiza Glabra.' },
];

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('hv_user');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('hv_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });
  
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('hv_cart');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('hv_orders');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => { localStorage.setItem('hv_user', JSON.stringify(user)); }, [user]);
  useEffect(() => { localStorage.setItem('hv_products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('hv_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('hv_orders', JSON.stringify(orders)); }, [orders]);

  const login = (name: string, role: 'admin' | 'customer') => {
    setUser({ id: Math.random().toString(36).substr(2, 9), name, role });
  };

  const logout = () => {
    setUser(null);
    setCart([]);
  };

  const addProduct = (prod: Omit<Product, 'id'>) => {
    const newProduct = { ...prod, id: Math.random().toString(36).substr(2, 9) };
    setProducts(prev => [...prev, newProduct]);
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    setCart(prev => prev.filter(c => c.product.id !== id));
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const clearCart = () => setCart([]);

  const placeOrder = () => {
    if (!user || cart.length === 0) return;
    const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      userId: user.id,
      userName: user.name,
      items: [...cart],
      total,
      status: 'Pending',
      date: new Date().toISOString()
    };
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const clearOrders = () => {
    setOrders([]);
  };

  return (
    <StoreContext.Provider value={{
      user, products, cart, orders,
      login, logout, addProduct, deleteProduct,
      addToCart, removeFromCart, clearCart,
      placeOrder, updateOrderStatus, clearOrders
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};
