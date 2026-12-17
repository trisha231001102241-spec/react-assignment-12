import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  history: [],
  latestOrder: null,
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    orderPlaced(state, action) {
      const order = {
        id: `ORD-${Date.now().toString().slice(-6)}`,
        date: new Date().toISOString(),
        status: 'Confirmed',
        ...action.payload,
      };
      state.history.unshift(order);
      state.latestOrder = order;
    },
    latestOrderCleared(state) {
      state.latestOrder = null;
    },
  },
});

export const { orderPlaced, latestOrderCleared } = ordersSlice.actions;
export default ordersSlice.reducer;
