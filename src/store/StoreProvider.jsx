import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { productsSeed } from '../data/ecommerce';

const STORAGE = {
  cart: 'ecom-cart',
  products: 'ecom-products',
  orders: 'ecom-orders',
};

const StoreContext = createContext(null);

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function delay(ms = 420) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => read(STORAGE.products, productsSeed));
  const [cart, setCart] = useState(() => read(STORAGE.cart, []));
  const [orders, setOrders] = useState(() => read(STORAGE.orders, []));

  useEffect(() => write(STORAGE.products, products), [products]);
  useEffect(() => write(STORAGE.cart, cart), [cart]);
  useEffect(() => write(STORAGE.orders, orders), [orders]);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);
  const subtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.qty, 0), [cart]);

  const addToCart = useCallback(async (product, qty = 1) => {
    await delay();
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) => (item.id === product.id ? { ...item, qty: item.qty + qty } : item));
      }
      return [...prev, {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images?.[0],
        status: product.stockCount > 5 ? 'In Stock' : product.stockCount > 0 ? 'Low Stock' : 'Out of Stock',
        qty,
      }];
    });
  }, []);

  const updateQty = useCallback(async (id, qty) => {
    await delay(250);
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, qty: Math.max(1, qty) } : item)));
  }, []);

  const removeFromCart = useCallback(async (id) => {
    await delay(240);
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const createOrder = useCallback(async (payload) => {
    await delay(650);
    const next = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      status: 'Processing',
      total: subtotal + 9,
      items: cart,
      shipping: payload,
    };

    setOrders((prev) => [next, ...prev]);
    setCart([]);
    return next;
  }, [cart, subtotal]);

  const addProduct = useCallback(async (payload) => {
    await delay(420);
    const next = {
      id: `p-${Date.now()}`,
      name: payload.name,
      category: payload.category,
      brand: payload.brand || 'Custom',
      seller: payload.seller || 'Admin Store',
      price: Number(payload.price),
      oldPrice: payload.oldPrice ? Number(payload.oldPrice) : null,
      rating: Number(payload.rating || 4),
      reviewCount: 0,
      stockCount: Number(payload.stockCount || 0),
      description: payload.description || 'New product added from admin.',
      specs: { warranty: '1 year', shipping: '2-4 business days', weight: '1.0 kg' },
      images: [payload.image || 'https://picsum.photos/seed/new-product/1200/900'],
      isNew: true,
      onSale: !!payload.onSale,
    };
    setProducts((prev) => [next, ...prev]);
    return next;
  }, []);

  const deleteProducts = useCallback(async (ids) => {
    await delay(320);
    setProducts((prev) => prev.filter((item) => !ids.includes(item.id)));
  }, []);

  const value = useMemo(() => ({
    products,
    cart,
    orders,
    cartCount,
    subtotal,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    createOrder,
    addProduct,
    deleteProducts,
  }), [
    products,
    cart,
    orders,
    cartCount,
    subtotal,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    createOrder,
    addProduct,
    deleteProducts,
  ]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used inside StoreProvider');
  return context;
}
