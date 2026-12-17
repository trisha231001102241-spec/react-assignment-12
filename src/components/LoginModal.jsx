import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { loggedIn } from '../features/auth/authSlice';

export default function LoginModal({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const [name, setName] = useState('Demo Student');
  const [email, setEmail] = useState('student@example.com');
  const [password, setPassword] = useState('password123');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    dispatch(loggedIn({ name: name.trim() || 'Shopper', email: email.trim() }));
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        <h2>Sign In</h2>
        <p className="muted">
          Simulated session authentication for protected checkout & order history.
        </p>

        <form className="form-stack" onSubmit={handleSubmit}>
          <div className="filter-group">
            <label htmlFor="login-name">Full Name</label>
            <input
              id="login-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="filter-group">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="filter-group">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary full">
            Login to Account
          </button>
        </form>
      </div>
    </div>
  );
}
