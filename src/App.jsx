import { useState, useEffect, useMemo, useCallback } from 'react';
import './App.css';
import products from './data/products';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import Filter from './components/Filter';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import heroImg from './assets/images/hero.png';

// ──────────────────── Helpers ────────────────────
const CART_STORAGE_KEY = 'freshbasket_cart';

function loadCart() {
  try {
    const data = localStorage.getItem(CART_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

// ──────────────────── Toast System ────────────────────
function ToastContainer({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.type}`}>
          {t.message}
        </div>
      ))}
    </div>
  );
}

// ──────────────────── App ────────────────────
export default function App() {
  // Cart state (persisted)
  const [cartItems, setCartItems] = useState(loadCart);
  const [cartOpen, setCartOpen] = useState(false);

  // Filter / search state
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState('default');

  // Coupon
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  // Undo stack
  const [undoStack, setUndoStack] = useState([]);

  // Toast notifications
  const [toasts, setToasts] = useState([]);

  // ── Persist cart to localStorage ──
  useEffect(() => {
    saveCart(cartItems);
  }, [cartItems]);

  // ── Lock body scroll when cart is open ──
  useEffect(() => {
    document.body.style.overflow = cartOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [cartOpen]);

  // ── Toast helper ──
  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  // ── Cart actions ──
  const addToCart = useCallback((product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      const newCart = existing
        ? prev.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [...prev, { ...product, quantity: 1 }];
      return newCart;
    });

    // Push undo action
    setUndoStack((prev) => [
      ...prev,
      { type: 'ADD', product, label: `Undo add "${product.name}"` },
    ]);

    showToast(`✅ ${product.name} added to cart`);
  }, [showToast]);

  const removeFromCart = useCallback((productId) => {
    setCartItems((prev) => {
      const item = prev.find((i) => i.id === productId);
      if (item) {
        setUndoStack((prevStack) => [
          ...prevStack,
          {
            type: 'REMOVE',
            product: { ...item },
            quantity: item.quantity,
            label: `Undo remove "${item.name}"`,
          },
        ]);
        showToast(`🗑️ ${item.name} removed from cart`, 'info');
      }
      return prev.filter((i) => i.id !== productId);
    });
  }, [showToast]);

  const incrementQty = useCallback((productId) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }, []);

  const decrementQty = useCallback((productId) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  }, []);

  // ── Undo ──
  const handleUndo = useCallback(() => {
    if (undoStack.length === 0) return;

    const lastAction = undoStack[undoStack.length - 1];
    setUndoStack((prev) => prev.slice(0, -1));

    if (lastAction.type === 'ADD') {
      // Undo an add → decrease qty or remove
      setCartItems((prev) => {
        const existing = prev.find((i) => i.id === lastAction.product.id);
        if (!existing) return prev;
        if (existing.quantity <= 1) {
          return prev.filter((i) => i.id !== lastAction.product.id);
        }
        return prev.map((i) =>
          i.id === lastAction.product.id
            ? { ...i, quantity: i.quantity - 1 }
            : i
        );
      });
      showToast(`↩️ Undid add "${lastAction.product.name}"`, 'info');
    } else if (lastAction.type === 'REMOVE') {
      // Undo a remove → restore item with its old quantity
      setCartItems((prev) => {
        const existing = prev.find((i) => i.id === lastAction.product.id);
        if (existing) {
          return prev.map((i) =>
            i.id === lastAction.product.id
              ? { ...i, quantity: i.quantity + lastAction.quantity }
              : i
          );
        }
        return [...prev, { ...lastAction.product, quantity: lastAction.quantity }];
      });
      showToast(`↩️ Restored "${lastAction.product.name}" to cart`, 'success');
    }
  }, [undoStack, showToast]);

  // ── Coupon ──
  const handleApplyCoupon = useCallback((code, discount) => {
    setAppliedCoupon({ code, discount });
    showToast(`🎟️ Coupon ${code} applied!`, 'success');
  }, [showToast]);

  const handleRemoveCoupon = useCallback(() => {
    showToast(`Coupon removed`, 'info');
    setAppliedCoupon(null);
  }, [showToast]);

  // ── Filtered & sorted products ──
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (activeCategory !== 'All') {
      result = result.filter((p) => p.category === activeCategory);
    }

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((p) => p.name.toLowerCase().includes(q));
    }

    // Sort
    if (sortOrder === 'low-to-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'high-to-low') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [searchQuery, activeCategory, sortOrder]);

  // ── Derived values ──
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const canUndo = undoStack.length > 0;
  const undoLabel = canUndo ? undoStack[undoStack.length - 1].label : '';

  return (
    <>
      <Navbar
        cartItemCount={cartItemCount}
        onCartToggle={() => setCartOpen(true)}
        onUndo={handleUndo}
        canUndo={canUndo}
        undoLabel={undoLabel}
      />

      <section className="hero-section">
        <div className="hero-banner">
          <img src={heroImg} alt="Fresh groceries" />
          <div className="hero-content">
            <h1>Fresh Groceries,<br />Delivered to You</h1>
            <p>Browse our curated collection of premium fruits, vegetables, dairy products and snacks. Great deals every day!</p>
          </div>
        </div>
      </section>

      <main className="app-container">
        <div className="app-layout">
          <div className="controls-bar">
            <SearchBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
            <Filter
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              sortOrder={sortOrder}
              onSortChange={setSortOrder}
            />
          </div>

          <ProductList
            products={filteredProducts}
            onAddToCart={addToCart}
          />
        </div>
      </main>

      <Cart
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onIncrement={incrementQty}
        onDecrement={decrementQty}
        onRemove={removeFromCart}
        appliedCoupon={appliedCoupon}
        onApplyCoupon={handleApplyCoupon}
        onRemoveCoupon={handleRemoveCoupon}
      />

      <ToastContainer toasts={toasts} />
    </>
  );
}
