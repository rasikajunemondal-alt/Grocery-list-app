import { useState } from 'react';

const COUPONS = {
  SAVE10: { discount: 10, label: '10% off' },
  SAVE20: { discount: 20, label: '20% off' },
};

export default function Coupon({ onApplyCoupon, appliedCoupon, onRemoveCoupon }) {
  const [code, setCode] = useState('');
  const [message, setMessage] = useState(null);

  const handleApply = () => {
    const normalizedCode = code.trim().toUpperCase();
    if (!normalizedCode) {
      setMessage({ type: 'error', text: 'Please enter a coupon code' });
      return;
    }

    const coupon = COUPONS[normalizedCode];
    if (coupon) {
      onApplyCoupon(normalizedCode, coupon.discount);
      setMessage({ type: 'success', text: `🎉 Coupon applied! You get ${coupon.label}` });
      setCode('');
    } else {
      setMessage({ type: 'error', text: '❌ Invalid coupon code. Try SAVE10 or SAVE20' });
    }

    setTimeout(() => setMessage(null), 4000);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleApply();
  };

  if (appliedCoupon) {
    return (
      <div className="coupon-section">
        <div className="coupon-active">
          <div className="coupon-active-info">
            <span>🎟️</span>
            <div>
              <div className="coupon-active-code">{appliedCoupon.code}</div>
              <div className="coupon-active-label">{appliedCoupon.discount}% discount applied</div>
            </div>
          </div>
          <button className="coupon-remove-btn" onClick={onRemoveCoupon} title="Remove coupon">
            ✕
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="coupon-section">
      <div className="coupon-input-row">
        <input
          id="coupon-input"
          type="text"
          className="coupon-input"
          placeholder="Coupon code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button id="coupon-apply-btn" className="coupon-apply-btn" onClick={handleApply}>
          Apply
        </button>
      </div>
      {message && (
        <div className={`coupon-message ${message.type}`}>
          {message.text}
        </div>
      )}
    </div>
  );
}
