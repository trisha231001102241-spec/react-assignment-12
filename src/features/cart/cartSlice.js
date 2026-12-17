import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [], // { id, title, price, image, category, quantity }
  couponCode: '',
  discountPercent: 0,
  taxRate: 0.08, // 8% tax
};

const COUPONS = {
  SAVE10: 10,
  STUDENT20: 20,
  WELCOME15: 15,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    itemAdded(state, action) {
      const product = action.payload;
      const existing = state.items.find((item) => item.id === product.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          category: product.category,
          quantity: 1,
        });
      }
    },
    itemRemoved(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    quantityUpdated(state, action) {
      const { id, quantity } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (!item) return;
      if (quantity <= 0) {
        state.items = state.items.filter((i) => i.id !== id);
      } else {
        item.quantity = quantity;
      }
    },
    couponApplied(state, action) {
      const code = action.payload.trim().toUpperCase();
      if (COUPONS[code]) {
        state.couponCode = code;
        state.discountPercent = COUPONS[code];
      } else {
        state.couponCode = '';
        state.discountPercent = 0;
      }
    },
    couponCleared(state) {
      state.couponCode = '';
      state.discountPercent = 0;
    },
    cartCleared(state) {
      state.items = [];
      state.couponCode = '';
      state.discountPercent = 0;
    },
  },
});

export const {
  itemAdded,
  itemRemoved,
  quantityUpdated,
  couponApplied,
  couponCleared,
  cartCleared,
} = cartSlice.actions;

export default cartSlice.reducer;
