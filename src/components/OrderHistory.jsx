import React from 'react';
import { useSelector } from 'react-redux';

export default function OrderHistory({ onOpenLogin, onGoShop }) {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const orders = useSelector((state) => state.orders.history);

  if (!isAuthenticated) {
    return (
      <div className="state-box">
        <h2>Protected Route: Order History</h2>
        <p className="muted">Log in to inspect your past orders.</p>
        <button className="btn btn-primary" onClick={onOpenLogin}>
          Login to View Orders
        </button>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="state-box">
        <h2>No Orders Yet</h2>
        <p className="muted">Place your first order from the shop.</p>
        <button className="btn btn-primary" onClick={onGoShop}>
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="orders-stack">
      <h2>Order History</h2>
      {orders.map((order) => (
        <div className="panel-card" key={order.id}>
          <div className="order-header">
            <div>
              <h3>{order.id}</h3>
              <p className="muted">
                {new Date(order.date).toLocaleString()} • {order.paymentMethod}
              </p>
            </div>
            <span className="status-badge">{order.status}</span>
          </div>

          <div className="summary-list">
            {order.items.map((item) => (
              <div className="summary-item" key={item.id}>
                <span>
                  {item.quantity} × {item.title}
                </span>
                <strong>₹{(item.price * item.quantity).toFixed(2)}</strong>
              </div>
            ))}
          </div>

          <div className="order-footer">
            <span className="muted">
              Shipped to: {order.shippingAddress}, {order.city}
            </span>
            <strong className="price">
              Total: ₹{order.totals.finalTotal.toFixed(2)}
            </strong>
          </div>
        </div>
      ))}
    </div>
  );
}
