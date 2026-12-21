import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS, STORE_CONTACT } from '../data/catalog';
import type {
  CartItem,
  CategorySlug,
  CollectionSlug,
  OrderRecord,
  PolicySlug,
  Product,
  RouteState,
  UserProfile,
} from '../types';

interface ToastState {
  id: number;
  message: string;
  tone?: 'default' | 'success' | 'error';
}

interface StoreContextValue {
  route: RouteState;
  navigate: (next: RouteState) => void;
  goHome: () => void;
  goToProduct: (productId: string) => void;
  goToCategory: (category: CategorySlug) => void;
  goToCollection: (collection: CollectionSlug) => void;
  goToBudget: (maxPrice: number) => void;
  goToPolicy: (policy: PolicySlug) => void;

  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartMrpTotal: number;
  cartSavings: number;
  shippingFee: number;
  promoCodeApplied: string | null;
  promoDiscount: number;
  cartTotal: number;
  addToCart: (productId: string, color?: string, quantity?: number, openDrawer?: boolean) => void;
  removeFromCart: (productId: string, color: string) => void;
  updateCartQuantity: (productId: string, color: string, quantity: number) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;

  isCartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;

  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  user: UserProfile | null;
  loginUser: (email: string, password: string) => { ok: boolean; message: string };
  registerUser: (profile: UserProfile, password: string) => { ok: boolean; message: string };
  logoutUser: () => void;

  orders: OrderRecord[];
  placeDemoOrder: (payload: Omit<OrderRecord, 'id' | 'placedAt'>) => OrderRecord;

  toast: ToastState | null;
  showToast: (message: string, tone?: ToastState['tone']) => void;
  getProductById: (id: string) => Product | undefined;
}

const STORAGE_KEYS = {
  cart: 'casa_aura_cart_v1',
  wishlist: 'casa_aura_wishlist_v1',
  user: 'casa_aura_user_v1',
  usersList: 'casa_aura_users_v1',
  orders: 'casa_aura_orders_v1',
  promo: 'casa_aura_promo_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<RouteState>({ page: 'home' });
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.wishlist, [])
  );
  const [user, setUser] = useState<UserProfile | null>(() =>
    readStorage<UserProfile | null>(STORAGE_KEYS.user, null)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage<OrderRecord[]>(STORAGE_KEYS.orders, [])
  );
  const [promoCodeApplied, setPromoCodeApplied] = useState<string | null>(() =>
    readStorage<string | null>(STORAGE_KEYS.promo, null)
  );
  const [isCartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
    } catch {
      // ignore storage quota errors
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.promo, JSON.stringify(promoCodeApplied));
    } catch {
      // ignore storage quota errors
    }
  }, [promoCodeApplied]);

  const showToast = useCallback((message: string, tone: ToastState['tone'] = 'default') => {
    setToast({ id: Date.now(), message, tone });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const navigate = useCallback((next: RouteState) => {
    setRoute(next);
    setCartDrawerOpen(false);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goHome = useCallback(() => navigate({ page: 'home' }), [navigate]);
  const goToProduct = useCallback(
    (productId: string) => navigate({ page: 'product', productId }),
    [navigate]
  );
  const goToCategory = useCallback(
    (category: CategorySlug) => navigate({ page: 'category', category }),
    [navigate]
  );
  const goToCollection = useCallback(
    (collection: CollectionSlug) => navigate({ page: 'collection', collection }),
    [navigate]
  );
  const goToBudget = useCallback(
    (maxPrice: number) => navigate({ page: 'shop', maxPrice }),
    [navigate]
  );
  const goToPolicy = useCallback(
    (policy: PolicySlug) => navigate({ page: 'policy', policy }),
    [navigate]
  );

  const getProductById = useCallback(
    (id: string) => PRODUCTS.find((p) => p.id === id),
    []
  );

  const addToCart = useCallback(
    (productId: string, color?: string, quantity = 1, openDrawer = false) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;
      const chosenColor = color ?? product.colors[0]?.name ?? 'Standard';
      setCart((prev) => {
        const idx = prev.findIndex(
          (item) => item.productId === productId && item.color === chosenColor
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: Math.min(20, next[idx].quantity + quantity) };
          return next;
        }
        return [...prev, { productId, color: chosenColor, quantity: Math.min(20, quantity) }];
      });
      if (openDrawer) {
        setCartDrawerOpen(true);
      } else {
        showToast(`Added "${product.name}" to bag`, 'success');
      }
    },
    [showToast]
  );

  const removeFromCart = useCallback((productId: string, color: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.color === color))
    );
  }, []);

  const updateCartQuantity = useCallback(
    (productId: string, color: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(productId, color);
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId && item.color === color
            ? { ...item, quantity: Math.min(20, quantity) }
            : item
        )
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCodeApplied(null);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast(product ? `Removed "${product.name}" from wishlist` : 'Removed from wishlist');
          return prev.filter((id) => id !== productId);
        }
        showToast(product ? `Saved "${product.name}" to wishlist` : 'Saved to wishlist', 'success');
        return [productId, ...prev];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const applyPromoCode = useCallback(
    (rawCode: string) => {
      const normalized = rawCode.trim().toUpperCase();
      if (!normalized) {
        return { ok: false, message: 'Enter a promo code to apply.' };
      }
      if (normalized === STORE_CONTACT.promoCode) {
        setPromoCodeApplied(normalized);
        showToast('Promo code AURA10 applied — 10% off subtotal', 'success');
        return { ok: true, message: '10% festive discount applied!' };
      }
      return { ok: false, message: 'Invalid code. Try AURA10 for 10% off.' };
    },
    [showToast]
  );

  const removePromoCode = useCallback(() => {
    setPromoCodeApplied(null);
    showToast('Promo code removed');
  }, [showToast]);

  const { cartCount, cartSubtotal, cartMrpTotal, cartSavings, shippingFee, promoDiscount, cartTotal } =
    useMemo(() => {
      let count = 0;
      let subtotal = 0;
      let mrpTotal = 0;
      for (const item of cart) {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) continue;
        count += item.quantity;
        subtotal += product.price * item.quantity;
        mrpTotal += product.mrp * item.quantity;
      }
      const savings = Math.max(0, mrpTotal - subtotal);
      const promoDisc =
        promoCodeApplied === STORE_CONTACT.promoCode
          ? Math.round((subtotal * STORE_CONTACT.promoDiscountPercent) / 100)
          : 0;
      const afterPromo = Math.max(0, subtotal - promoDisc);
      const shipping =
        subtotal === 0
          ? 0
          : afterPromo >= STORE_CONTACT.freeShippingThreshold
          ? 0
          : STORE_CONTACT.standardShippingFee;
      return {
        cartCount: count,
        cartSubtotal: subtotal,
        cartMrpTotal: mrpTotal,
        cartSavings: savings,
        promoDiscount: promoDisc,
        shippingFee: shipping,
        cartTotal: afterPromo + shipping,
      };
    }, [cart, promoCodeApplied]);

  const loginUser = useCallback((email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      return { ok: false, message: 'Please enter both email and password.' };
    }
    const storedUsers = readStorage<Array<UserProfile & { password: string }>>(
      STORAGE_KEYS.usersList,
      []
    );
    const matched = storedUsers.find((u) => u.email.toLowerCase() === cleanEmail);
    if (matched) {
      if (matched.password !== password) {
        return { ok: false, message: 'Incorrect password for this account.' };
      }
      const profile: UserProfile = {
        name: matched.name,
        email: matched.email,
        phone: matched.phone,
        city: matched.city,
        pinCode: matched.pinCode,
      };
      setUser(profile);
      showToast(`Welcome back, ${profile.name.split(' ')[0]}`, 'success');
      return { ok: true, message: 'Signed in successfully.' };
    }
    // Allow quick demo sign-in for first-time visitors trying the preview
    const fallbackName = cleanEmail.split('@')[0].replace(/[._-]/g, ' ');
    const prettyName = fallbackName
      .split(' ')
      .filter(Boolean)
      .map((s) => s[0].toUpperCase() + s.slice(1))
      .join(' ');
    const profile: UserProfile = {
      name: prettyName || 'Casa Aura Guest',
      email: cleanEmail,
      phone: '',
      city: 'Hyderabad',
      pinCode: '500030',
    };
    setUser(profile);
    showToast(`Signed in to preview account as ${profile.name}`, 'success');
    return { ok: true, message: 'Signed in successfully.' };
  }, [showToast]);

  const registerUser = useCallback(
    (profile: UserProfile, password: string) => {
      const cleanEmail = profile.email.trim().toLowerCase();
      if (!profile.name.trim() || !cleanEmail || password.length < 6) {
        return {
          ok: false,
          message: 'Please provide your name, valid email, and a password of at least 6 characters.',
        };
      }
      const storedUsers = readStorage<Array<UserProfile & { password: string }>>(
        STORAGE_KEYS.usersList,
        []
      );
      const updated = [
        ...storedUsers.filter((u) => u.email.toLowerCase() !== cleanEmail),
        { ...profile, email: cleanEmail, password },
      ];
      try {
        localStorage.setItem(STORAGE_KEYS.usersList, JSON.stringify(updated));
      } catch {
        // ignore
      }
      setUser({ ...profile, email: cleanEmail });
      showToast(`Account created locally for ${profile.name}`, 'success');
      return { ok: true, message: 'Registration complete.' };
    },
    [showToast]
  );

  const logoutUser = useCallback(() => {
    setUser(null);
    showToast('Signed out');
  }, [showToast]);

  const placeDemoOrder = useCallback(
    (payload: Omit<OrderRecord, 'id' | 'placedAt'>) => {
      const newOrder: OrderRecord = {
        ...payload,
        id: `CA-${Math.floor(100000 + Math.random() * 900000)}`,
        placedAt: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
      };
      setOrders((prev) => [newOrder, ...prev]);
      clearCart();
      showToast(`Demo order ${newOrder.id} created`, 'success');
      return newOrder;
    },
    [clearCart, showToast]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      route,
      navigate,
      goHome,
      goToProduct,
      goToCategory,
      goToCollection,
      goToBudget,
      goToPolicy,
      cart,
      cartCount,
      cartSubtotal,
      cartMrpTotal,
      cartSavings,
      shippingFee,
      promoCodeApplied,
      promoDiscount,
      cartTotal,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      applyPromoCode,
      removePromoCode,
      isCartDrawerOpen,
      setCartDrawerOpen,
      isSearchOpen,
      setSearchOpen,
      wishlist,
      toggleWishlist,
      isWishlisted,
      user,
      loginUser,
      registerUser,
      logoutUser,
      orders,
      placeDemoOrder,
      toast,
      showToast,
      getProductById,
    }),
    [
      route,
      navigate,
      goHome,
      goToProduct,
      goToCategory,
      goToCollection,
      goToBudget,
      goToPolicy,
      cart,
      cartCount,
      cartSubtotal,
      cartMrpTotal,
      cartSavings,
      shippingFee,
      promoCodeApplied,
      promoDiscount,
      cartTotal,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      applyPromoCode,
      removePromoCode,
      isCartDrawerOpen,
      isSearchOpen,
      wishlist,
      toggleWishlist,
      isWishlisted,
      user,
      loginUser,
      registerUser,
      logoutUser,
      orders,
      placeDemoOrder,
      toast,
      showToast,
      getProductById,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
