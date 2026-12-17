import { createSelector } from '@reduxjs/toolkit';

export const selectCartItems = (state) => state.cart.items;
export const selectCouponCode = (state) => state.cart.couponCode;
export const selectDiscountPercent = (state) => state.cart.discountPercent;
export const selectTaxRate = (state) => state.cart.taxRate;

export const selectCartItemCount = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.quantity, 0)
);

export const selectCartTotals = createSelector(
  [selectCartItems, selectDiscountPercent, selectTaxRate],
  (items, discountPercent, taxRate) => {
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const discountAmount = (subtotal * discountPercent) / 100;
    const taxableAmount = Math.max(0, subtotal - discountAmount);
    const taxAmount = taxableAmount * taxRate;
    const finalTotal = taxableAmount + taxAmount;

    return {
      subtotal,
      discountAmount,
      taxAmount,
      finalTotal,
    };
  }
);
