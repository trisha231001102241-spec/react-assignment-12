import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectCartItems,
  selectCartTotals,
  selectDiscountPercent,
} from '../features/cart/cartSelectors';
import { cartCleared } from '../features/cart/cartSlice';
import { orderPlaced, latestOrderCleared } from '../features/orders/ordersSlice';

export default function CheckoutView({ onOpenLogin, onGoShop, onGoOrders }) {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const items = useSelector(selectCartItems);
  const totals = useSelector(selectCartTotals);
  const discountPercent = useSelector(selectDiscountPercent);
  const latestOrder = useSelector((state) => state.orders.latestOrder);

  const [address, setAddress] = useState('123 College Road, Bidhannagar');
  const [city, setCity] = useState('Kolkata');
  const [paymentMethod, setPaymentMethod] = useState('Card (Simulated)');

  if (!isAuthenticated) {
    return (
      <div className="state-box">
        <h2>Protected Route: Checkout</h2>
        <p className="muted">
          Please log in to complete your order and save it to your order history.
        </p>
        <button className="btn btn-primary" onClick={onOpenLogin}>
          Login to Continue
        </button>
      </div>
    );
  }

  if (latestOrder) {
    return (
      <div className="confirmation-card">
        <div className="check-badge">✓</div>
        <h2>Order Confirmed!</h2>
        <p className="muted">
          Thank you, <strong>{user?.name}</strong>. Your order{' '}
          <strong>{latestOrder.id}</strong> has been placed.
        </p>

        <div className="confirm-meta">
          <p>
            <strong>Shipping to:</strong> {latestOrder.shippingAddress},{' '}
            {latestOrder.city}
          </p>
          <p>
            <strong>Payment:</strong> {latestOrder.paymentMethod}
          </p>
          <p>
            <strong>Total Paid:</strong> ₹{latestOrder.totals.finalTotal.toFixed(2)}
          </p>
        </div>

        <div className="detail-actions">
          <button
            className="btn btn-primary"
            onClick={() => {
              dispatch(latestOrderCleared());
              onGoOrders();
            }}
          >
            View Order History
          </button>
          <button
            className="btn btn-outline"
            onClick={() => {
              dispatch(latestOrderCleared());
              onGoShop();
            }}
          >
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="state-box">
        <h2>Your cart is empty</h2>
        <p className="muted">Add some products before checking out.</p>
        <button className="btn btn-primary" onClick={onGoShop}>
          Go to Shop
        </button>
      </div>
    );
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    dispatch(
      orderPlaced({
        customerName: user?.name,
        customerEmail: user?.email,
        shippingAddress: address,
        city,
        paymentMethod,
        items,
        totals,
      })
    );
    dispatch(cartCleared());
  };

  return (
    <div className="checkout-grid">
      <form className="panel-card form-stack" onSubmit={handlePlaceOrder}>
        <h2>Shipping & Payment</h2>
        <div className="filter-group">
          <label htmlFor="ship-address">Street Address</label>
          <input
            id="ship-address"
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
        </div>
        <div className="filter-group">
          <label htmlFor="ship-city">City</label>
          <input
            id="ship-city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
          />
        </div>
        <div className="filter-group">
          <label htmlFor="pay-method">Payment Method</label>
          <select
            id="pay-method"
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <option>Card (Simulated)</option>
            <option>UPI (Simulated)</option>
            <option>Cash on Delivery</option>
          </select>
        </div>
        <button className="btn btn-primary full" type="submit">
          Place Order — ₹{totals.finalTotal.toFixed(2)}
        </button>
      </form>

      <div className="panel-card">
        <h2>Order Summary</h2>
        <div className="summary-list">
          {items.map((item) => (
            <div className="summary-item" key={item.id}>
              <span>
                {item.quantity} × {item.title.slice(0, 32)}
                {item.title.length > 32 ? '…' : ''}
              </span>
              <strong>₹{(item.price * item.quantity).toFixed(2)}</strong>
            </div>
          ))}
        </div>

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
            <span>Total</span>
            <span>₹{totals.finalTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
