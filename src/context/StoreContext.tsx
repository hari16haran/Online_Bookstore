import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { books, coupons, type Book, type Coupon, type Review } from '../data/books';

export type CartLine = { book: Book; qty: number };
export type Order = { id: string; date: string; items: CartLine[]; total: number; payment: string; status: string; createdAt: number; deliveryAddress?: Record<string,string>; giftPointsUsed?: number; couponUsed?: string };
type Customer = { name: string; email: string; mode: 'member' | 'guest' };
type StoreContextValue = {
  customer: Customer | null;
  login: (name:string, email:string) => void;
  continueAsGuest: () => void;
  logout: () => void;
  cart: CartLine[];
  wishlist: number[];
  orders: Order[];
  giftPoints: number;
  addToCart: (book: Book) => void;
  updateQty: (id: number, delta: number) => void;
  removeFromCart: (id: number) => void;
  toggleWishlist: (id: number) => void;
  placeOrder: (payment: string, total?: number, giftPointsUsed?: number, deliveryAddress?: Record<string,string>, couponUsed?: string) => Order;
  cancelOrder: (id: string) => void;
  subtotal: number;
  cartCount: number;
  /* reviews */
  reviews: Record<number, Review[]>;
  addReview: (bookId: number, review: Omit<Review,'id'>) => void;
  /* coupons */
  applyCoupon: (code: string, subtotal: number) => { discount: number; coupon: Coupon | null; error: string };
};

const StoreContext = createContext<StoreContextValue | null>(null);

const read = <T,>(key: string, fallback: T): T => {
  try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; } catch { return fallback; }
};

import { sampleReviews } from '../data/books';

const sampleOrders: Order[] = [
  { id:'BW24071801', date:'18/07/2026', items:[{book:books[0],qty:1},{book:books[4],qty:1}], total:1005, payment:'UPI',         status:'Delivered', createdAt:Date.now()-9*24*60*60*1000 },
  { id:'BW24070214', date:'02/07/2026', items:[{book:books[3],qty:1}],                       total:334,  payment:'Credit Card', status:'Delivered', createdAt:Date.now()-24*24*60*60*1000 },
];

export function StoreProvider({ children }: { children: ReactNode }) {
  const [customer,   setCustomer]   = useState<Customer | null>(() => read('bw-customer', null));
  const [cart,       setCart]       = useState<CartLine[]>(() => read('bw-cart', []));
  const [wishlist,   setWishlist]   = useState<number[]>(() => read('bw-wishlist', []));
  const [orders,     setOrders]     = useState<Order[]>(() => read('bw-orders', sampleOrders));
  const [giftPoints, setGiftPoints] = useState<number>(() => read('bw-gift-points', 350));
  const [reviews,    setReviews]    = useState<Record<number, Review[]>>(() => read('bw-reviews', sampleReviews));

  useEffect(() => { localStorage.setItem('bw-customer',    JSON.stringify(customer));    }, [customer]);
  useEffect(() => { localStorage.setItem('bw-cart',        JSON.stringify(cart));        }, [cart]);
  useEffect(() => { localStorage.setItem('bw-wishlist',    JSON.stringify(wishlist));    }, [wishlist]);
  useEffect(() => { localStorage.setItem('bw-orders',      JSON.stringify(orders));      }, [orders]);
  useEffect(() => { localStorage.setItem('bw-gift-points', JSON.stringify(giftPoints));  }, [giftPoints]);
  useEffect(() => { localStorage.setItem('bw-reviews',     JSON.stringify(reviews));     }, [reviews]);

  const subtotal = cart.reduce((s, x) => s + x.book.price * x.qty, 0);

  const applyCoupon = (code: string, sub: number): { discount: number; coupon: Coupon | null; error: string } => {
    const found = coupons.find(c => c.code.toUpperCase() === code.trim().toUpperCase());
    if (!found) return { discount: 0, coupon: null, error: 'Invalid coupon code.' };
    if (found.minPurchase && sub < found.minPurchase)
      return { discount: 0, coupon: null, error: `Minimum purchase of ₹${found.minPurchase} required for this coupon.` };
    const discount = found.type === 'percent' ? Math.round(sub * found.discount / 100) : found.discount;
    return { discount, coupon: found, error: '' };
  };

  const addReview = (bookId: number, review: Omit<Review,'id'>) => {
    setReviews(prev => {
      const existing = prev[bookId] || [];
      const newReview: Review = { ...review, id: Date.now() };
      return { ...prev, [bookId]: [newReview, ...existing] };
    });
  };

  const value = useMemo<StoreContextValue>(() => ({
    customer,
    login:           (name, email) => setCustomer({ name: name.trim(), email: email.trim(), mode: 'member' }),
    continueAsGuest: () => setCustomer({ name: 'Guest Reader', email: '', mode: 'guest' }),
    logout:          () => setCustomer(null),
    cart, wishlist, orders, giftPoints, reviews,
    addToCart: book => setCart(old =>
      old.some(x => x.book.id === book.id)
        ? old.map(x => x.book.id === book.id ? { ...x, qty: x.qty + 1 } : x)
        : [...old, { book, qty: 1 }]
    ),
    updateQty: (id, delta) => setCart(old =>
      old.map(x => x.book.id === id ? { ...x, qty: Math.max(1, Math.min(x.book.stock, x.qty + delta)) } : x)
    ),
    removeFromCart: id => setCart(old => old.filter(x => x.book.id !== id)),
    toggleWishlist: id => setWishlist(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]),
    placeOrder: (payment, total = subtotal, giftPointsUsed = 0, deliveryAddress, couponUsed) => {
      const order: Order = {
        id: `BW${Date.now().toString().slice(-8)}`,
        date: new Date().toLocaleDateString('en-IN'),
        items: cart, total, payment,
        status: 'Confirmed',
        createdAt: Date.now(),
        deliveryAddress, giftPointsUsed, couponUsed,
      };
      setOrders(old => [order, ...old]);
      setCart([]);
      setGiftPoints(p => Math.max(0, p - giftPointsUsed));
      return order;
    },
    cancelOrder: id => setOrders(old =>
      old.map(o =>
        o.id === id && o.status !== 'Cancelled' && Date.now() - o.createdAt <= 48 * 60 * 60 * 1000
          ? { ...o, status: 'Cancelled' }
          : o
      )
    ),
    subtotal,
    cartCount: cart.reduce((s, x) => s + x.qty, 0),
    applyCoupon,
    addReview,
  }), [customer, cart, wishlist, orders, subtotal, giftPoints, reviews]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
};

export const formatPrice = (n: number) => `₹${n.toLocaleString('en-IN')}`;
export const findBook = (id: string | undefined) => books.find(b => b.id === Number(id));
