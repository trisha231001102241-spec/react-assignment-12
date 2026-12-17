import React from 'react';
import { useDispatch } from 'react-redux';
import { itemAdded } from '../features/cart/cartSlice';

export default function ProductList({
  products,
  status,
  error,
  onRetry,
  onSelectProduct,
}) {
  const dispatch = useDispatch();

  if (status === 'loading') {
    return (
      <div className="product-grid">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div className="product-card skeleton-card" key={idx}>
            <div className="skeleton skeleton-img" />
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line short" />
            <div className="skeleton skeleton-btn" />
          </div>
        ))}
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <div className="state-box error-box">
        <h3>Unable to Load Products</h3>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={onRetry}>
          Retry Fetch
        </button>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="state-box">
        <h3>No matching products found</h3>
        <p className="muted">
          Try clearing your search text or increasing the max price filter.
        </p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <article className="product-card" key={product.id}>
          <div
            className="product-img-wrap"
            onClick={() => onSelectProduct(product)}
          >
            <img src={product.image} alt={product.title} loading="lazy" />
          </div>

          <div className="product-body">
            <span className="category-tag">{product.category}</span>
            <h3
              className="product-title"
              onClick={() => onSelectProduct(product)}
            >
              {product.title}
            </h3>

            <div className="product-meta">
              <span className="price">₹{product.price.toFixed(2)}</span>
              <span className="rating">
                ★ {product.rating?.rate?.toFixed(1) || '4.0'} (
                {product.rating?.count || 0})
              </span>
            </div>

            <div className="card-actions">
              <button
                className="btn btn-outline"
                onClick={() => onSelectProduct(product)}
              >
                Details
              </button>
              <button
                className="btn btn-primary"
                onClick={() => dispatch(itemAdded(product))}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
