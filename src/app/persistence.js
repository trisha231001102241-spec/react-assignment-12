const STORAGE_KEY = 'assignment12_ecommerce_state_v1';

export function loadPersistedState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}

export function savePersistedState(state) {
  try {
    const payload = {
      cart: state.cart,
      auth: {
        user: state.auth.user,
        isAuthenticated: state.auth.isAuthenticated,
      },
      orders: state.orders,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}
