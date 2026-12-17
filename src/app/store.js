import { configureStore } from '@reduxjs/toolkit';
import productsReducer from '../features/products/productsSlice';
import cartReducer from '../features/cart/cartSlice';
import authReducer from '../features/auth/authSlice';
import ordersReducer from '../features/orders/ordersSlice';
import { loggerAnalyticsMiddleware } from '../middleware/loggerMiddleware';
import { loadPersistedState, savePersistedState } from './persistence';

const persistedState = loadPersistedState();

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    auth: authReducer,
    orders: ordersReducer,
  },
  preloadedState: persistedState,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerAnalyticsMiddleware),
});

store.subscribe(() => {
  savePersistedState(store.getState());
});
