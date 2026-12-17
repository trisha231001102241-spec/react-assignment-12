import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setCategory,
  setSearchQuery,
  setSortBy,
  setMaxPrice,
  resetFilters,
} from '../features/products/productsSlice';
import {
  selectCategories,
  selectFilters,
} from '../features/products/productsSelectors';

export default function ProductFilters({ resultCount }) {
  const dispatch = useDispatch();
  const categories = useSelector(selectCategories);
  const filters = useSelector(selectFilters);

  return (
    <section className="filters-card">
      <div className="filters-row">
        <div className="filter-group grow">
          <label htmlFor="search-input">Search Products</label>
          <input
            id="search-input"
            type="text"
            placeholder="Search by title, description, or category..."
            value={filters.searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="category-select">Category</label>
          <select
            id="category-select"
            value={filters.selectedCategory}
            onChange={(e) => dispatch(setCategory(e.target.value))}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sort-select">Sort By</label>
          <select
            id="sort-select"
            value={filters.sortBy}
            onChange={(e) => dispatch(setSortBy(e.target.value))}
          >
            <option value="default">Featured (A–Z)</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating-desc">Highest Rated</option>
          </select>
        </div>

        <div className="filter-group price-group">
          <label htmlFor="price-range">
            Max Price: <strong>₹{filters.maxPrice}</strong>
          </label>
          <input
            id="price-range"
            type="range"
            min="20"
            max="1000"
            step="10"
            value={filters.maxPrice}
            onChange={(e) => dispatch(setMaxPrice(Number(e.target.value)))}
          />
        </div>
      </div>

      <div className="filters-footer">
        <span className="muted">
          Showing <strong>{resultCount}</strong> product
          {resultCount === 1 ? '' : 's'}
        </span>
        <button
          className="btn btn-ghost"
          onClick={() => dispatch(resetFilters())}
        >
          Reset Filters
        </button>
      </div>
    </section>
  );
}
