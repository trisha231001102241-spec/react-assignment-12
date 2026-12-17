import React from 'react';
import { useDispatch } from 'react-redux';
import { itemAdded } from '../features/cart/cartSlice';

export default function ProductDetailsModal({ product, onClose }) {
  const dispatch = useDispatch();

  if (!product) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card modal-wide" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        <div className="detail-layout">
          <div className="detail-img-wrap">
            <img src={product.image} alt={product.title} />
          </div>
          <div className="detail-info">
            <span className="category-tag">{product.category}</span>
            <h2>{product.title}</h2>
            <p className="detail-price">₹{product.price.toFixed(2)}</p>
            <p className="rating">
              ★ {product.rating?.rate?.toFixed(1) || '4.0'} rating •{' '}
              {product.rating?.count || 0} reviews
            </p>
            <p className="detail-desc">{product.description}</p>

            <div className="detail-actions">
              <button
                className="btn btn-primary"
                onClick={() => {
                  dispatch(itemAdded(product));
                  onClose();
                }}
              >
                Add to Cart
              </button>
              <button className="btn btn-outline" onClick={onClose}>
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
