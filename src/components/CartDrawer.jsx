import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  itemRemoved,
  quantityUpdated,
  couponApplied,
  couponCleared,
  cartCleared,
} from '../features/cart/cartSlice';
import {
  selectCartItems,
  selectCartTotals,
  selectCouponCode,
  selectDiscountPercent,
} from '../features/cart/cartSelectors';

export default function CartDrawer({ isOpen, onClose, onProceedCheckout }) {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const totals = useSelector(selectCartTotals);
  const activeCoupon = useSelector(selectCouponCode);
  const discountPercent = useSelector(selectDiscountPercent);
  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState('');

  if (!isOpen) return null;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    dispatch(couponApplied(code));
    if (['SAVE10', 'STUDENT20', 'WELCOME15'].includes(code)) {
      setCouponMsg(`Applied ${code} discount!`);
    } else {
      setCouponMsg('Invalid code. Try SAVE10, WELCOME15, or STUDENT20.');
    }
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2>Your Cart ({items.reduce((s, i) => s + i.quantity, 0)})</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="state-box">
              <p className="muted">Your cart is empty.</p>
              <button className="btn btn-primary" onClick={onClose}>
                Browse Products
              </button>
            </div>
          ) : (
            <div className="cart-list">
              {items.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.title} />
                  <div className="cart-item-info">
                    <h4>{item.title}</h4>
                    <p className="price">₹{item.price.toFixed(2)}</p>
                    <div className="qty-row">
                      <button
                        className="qty-btn"
                        onClick={() =>
                          dispatch(
                            quantityUpdated({
                              id: item.id,
                              quantity: item.quantity - 1,
                            })
                          )
                        }
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={() =>
                          dispatch(
                            quantityUpdated({
                              id: item.id,
                              quantity: item.quantity + 1,
                            })
                          )
                        }
                      >
                        +
                      </button>
                      <button
                        className="btn-link danger"
                        onClick={() => dispatch(itemRemoved(item.id))}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <form className="coupon-form" onSubmit={handleApplyCoupon}>
              <input
                type="text"
                placeholder="Promo code (e.g. SAVE10)"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
              />
              <button className="btn btn-outline" type="submit">
                Apply
              </button>
            </form>
            {couponMsg && <p className="coupon-msg">{couponMsg}</p>}
            {activeCoupon && (
              <p className="coupon-active">
                Active: <strong>{activeCoupon}</strong> ({discountPercent}% off){' '}
                <button
                  className="btn-link"
                  onClick={() => {
                    dispatch(couponCleared());
                    setCouponMsg('');
                    setCouponInput('');
                  }}
                >
                  Clear
                </button>
              </p>
            )}

            <div className="totals-box">
              <div className="total-line">
                <span>Subtotal</span>
                <span>₹{totals.subtotal.toFixed(2)}</span>
              </div>
              <div className="total-line">
                <span>Discount ({discountPercent}%)</span>
                <span className="discount-text">
                  −₹{totals.discountAmount.toFixed(2)}
                </span>
              </div>
              <div className="total-line">
                <span>Tax (8%)</span>
                <span>₹{totals.taxAmount.toFixed(2)}</span>
              </div>
              <div className="total-line grand-total">
                <span>Final Total</span>
                <span>₹{totals.finalTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="drawer-actions">
              <button
                className="btn btn-primary full"
                onClick={onProceedCheckout}
              >
                Proceed to Checkout
              </button>
              <button
                className="btn btn-ghost full"
                onClick={() => dispatch(cartCleared())}
              >
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
