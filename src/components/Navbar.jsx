import { useState, useEffect } from 'react';

export default function Navbar({ cartItemCount, onCartToggle, onUndo, canUndo, undoLabel }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        <a href="/" className="navbar-brand">
          <span className="navbar-logo">🛒</span>
          <span className="navbar-title">FreshBasket</span>
        </a>
        <div className="navbar-actions">
          <button
            className="navbar-undo-btn"
            onClick={onUndo}
            disabled={!canUndo}
            title={canUndo ? undoLabel : 'Nothing to undo'}
          >
            ↩️ <span className="undo-text">{canUndo ? undoLabel : 'Undo'}</span>
          </button>
          <button className="navbar-cart-btn" onClick={onCartToggle}>
            🛍️ Cart
            {cartItemCount > 0 && (
              <span className="cart-badge" key={cartItemCount}>{cartItemCount}</span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
