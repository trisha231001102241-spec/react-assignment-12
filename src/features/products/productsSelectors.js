import { createSelector } from '@reduxjs/toolkit';
import { productsEntitySelectors } from './productsSlice';

export const selectAllProducts = productsEntitySelectors.selectAll;
export const selectProductStatus = (state) => state.products.status;
export const selectProductError = (state) => state.products.error;
export const selectFilters = (state) => ({
  selectedCategory: state.products.selectedCategory,
  searchQuery: state.products.searchQuery,
  sortBy: state.products.sortBy,
  maxPrice: state.products.maxPrice,
});

export const selectCategories = createSelector([selectAllProducts], (products) => {
  const unique = new Set(products.map((p) => p.category));
  return ['all', ...Array.from(unique)];
});

export const selectFilteredProducts = createSelector(
  [selectAllProducts, selectFilters],
  (products, filters) => {
    const query = filters.searchQuery.trim().toLowerCase();

    let result = products.filter((product) => {
      const matchesCategory =
        filters.selectedCategory === 'all' ||
        product.category === filters.selectedCategory;
      const matchesSearch =
        !query ||
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      const matchesPrice = product.price <= filters.maxPrice;

      return matchesCategory && matchesSearch && matchesPrice;
    });

    if (filters.sortBy === 'price-asc') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (filters.sortBy === 'price-desc') {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (filters.sortBy === 'rating-desc') {
      result = [...result].sort(
        (a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0)
      );
    }

    return result;
  }
);
