import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectCartItemCount } from '../features/cart/cartSelectors';
import { loggedOut } from '../features/auth/authSlice';

export default function Navbar({
  activeTab,
  setActiveTab,
  onOpenCart,
  onOpenLogin,
}) {
  const dispatch = useDispatch();
  const cartCount = useSelector(selectCartItemCount);
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const orderCount = useSelector((state) => state.orders.history.length);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand" onClick={() => setActiveTab('shop')}>
          <span className="brand-badge">RTK</span>
          <div>
            <h1>ShopSphere</h1>
            <p className="brand-sub">Assignment 12 • E-Commerce</p>
          </div>
        </div>

        <nav className="nav-links">
          <button
            className={`nav-btn ${activeTab === 'shop' ? 'active' : ''}`}
            onClick={() => setActiveTab('shop')}
          >
            Shop
          </button>
          <button
            className={`nav-btn ${activeTab === 'checkout' ? 'active' : ''}`}
            onClick={() => setActiveTab('checkout')}
          >
            Checkout
          </button>
          <button
            className={`nav-btn ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            Orders {orderCount > 0 ? `(${orderCount})` : ''}
          </button>
        </nav>

        <div className="nav-actions">
          <button className="btn btn-outline cart-btn" onClick={onOpenCart}>
            🛒 Cart <span className="pill-count">{cartCount}</span>
          </button>

          {isAuthenticated ? (
            <div className="user-menu">
              <span className="user-name">Hi, {user?.name?.split(' ')[0]}</span>
              <button
                className="btn btn-ghost"
                onClick={() => dispatch(loggedOut())}
              >
                Logout
              </button>
            </div>
          ) : (
            <button className="btn btn-primary" onClick={onOpenLogin}>
              Login
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
