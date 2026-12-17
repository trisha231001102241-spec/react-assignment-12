export const loggerAnalyticsMiddleware = (store) => (next) => (action) => {
  if (action && typeof action.type === 'string') {
    const timestamp = new Date().toLocaleTimeString();
    const isAsyncLifecycle =
      action.type.endsWith('/pending') ||
      action.type.endsWith('/fulfilled') ||
      action.type.endsWith('/rejected');

    if (isAsyncLifecycle) {
      console.info(`[RTK Async | ${timestamp}]`, action.type, {
        status: action.meta?.requestStatus,
        error: action.error?.message || action.payload || null,
      });
    } else {
      console.debug(`[RTK Action | ${timestamp}]`, action.type, action.payload);
    }
  }

  const result = next(action);

  if (action?.type === 'cart/itemAdded' || action?.type === 'orders/orderPlaced') {
    const state = store.getState();
    console.info('[Analytics Event]', action.type, {
      totalCartItems: state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
      totalOrders: state.orders.history.length,
    });
  }

  return result;
};
