import Coupon from './Coupon';

export default function Cart({
  isOpen,
  onClose,
  cartItems,
  onIncrement,
  onDecrement,
  onRemove,
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
}) {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Auto 10% discount when subtotal > ₹500
  const autoDiscount = subtotal > 500 ? subtotal * 0.1 : 0;
  const afterAutoDiscount = subtotal - autoDiscount;

  // Coupon discount (applied after auto discount)
  const couponDiscount = appliedCoupon
    ? afterAutoDiscount * (appliedCoupon.discount / 100)
    : 0;

  const total = afterAutoDiscount - couponDiscount;
  const totalSavings = autoDiscount + couponDiscount;

  return (
    <div className={`cart-overlay ${isOpen ? 'open' : ''}`}>
      <div className="cart-backdrop" onClick={onClose} />
      <aside className="cart-drawer" role="dialog" aria-label="Shopping Cart">
        <div className="cart-header">
          <h2>🛒 Your Cart</h2>
          <button className="cart-close-btn" onClick={onClose} aria-label="Close cart">
            ✕
          </button>
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <div className="empty-cart-icon">🧺</div>
              <p>Your cart is empty</p>
              <span>Start adding some fresh groceries!</span>
            </div>
          ) : (
            cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">₹{item.price} each</div>
                </div>
                <div className="cart-item-controls">
                  <button
                    className={`qty-btn ${item.quantity === 1 ? 'remove' : ''}`}
                    onClick={() =>
                      item.quantity === 1 ? onRemove(item.id) : onDecrement(item.id)
                    }
                    aria-label={item.quantity === 1 ? 'Remove item' : 'Decrease quantity'}
                  >
                    {item.quantity === 1 ? '🗑' : '−'}
                  </button>
                  <span className="cart-item-qty">{item.quantity}</span>
                  <button
                    className="qty-btn"
                    onClick={() => onIncrement(item.id)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <div className="cart-item-subtotal">₹{item.price * item.quantity}</div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <Coupon
              appliedCoupon={appliedCoupon}
              onApplyCoupon={onApplyCoupon}
              onRemoveCoupon={onRemoveCoupon}
            />

            <div className="cart-summary-row subtotal">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>

            {autoDiscount > 0 && (
              <div className="cart-summary-row discount">
                <span>🎁 Auto 10% off (₹500+)</span>
                <span>−₹{autoDiscount.toFixed(2)}</span>
              </div>
            )}

            {couponDiscount > 0 && (
              <div className="cart-summary-row coupon-discount">
                <span>🎟️ Coupon ({appliedCoupon.code})</span>
                <span>−₹{couponDiscount.toFixed(2)}</span>
              </div>
            )}

            <div className="cart-summary-row total">
              <span>
                Total
                {totalSavings > 0 && (
                  <span className="savings-tag">
                    💰 You save ₹{totalSavings.toFixed(2)}
                  </span>
                )}
              </span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
