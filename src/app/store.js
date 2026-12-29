import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cartSlice";
import productsReducer from "../features/products/productsSlice";
import authReducer from "../features/auth/authSlice";
import ordersReducer from "../features/orders/ordersSlice";
import favoritesReducer from "../features/favorites/favoritesSlice";
import uiReducer from "../features/ui/uiSlice";

const CLE = "shoplite";

function chargerEtat() {
  try {
    const brut = localStorage.getItem(CLE);
    return brut ? JSON.parse(brut) : undefined;
  } catch {
    return undefined;
  }
}

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productsReducer,
    auth: authReducer,
    orders: ordersReducer,
    favorites: favoritesReducer,
    ui: uiReducer,
  },
  preloadedState: chargerEtat(),
});

let precedent;

store.subscribe(() => {
  const { cart, auth, favorites } = store.getState();
  const etat = { cart, auth, favorites };

  if (
    etat.cart === precedent?.cart &&
    etat.auth === precedent?.auth &&
    etat.favorites === precedent?.favorites
  ) {
    return;
  }

  precedent = etat;

  try {
    localStorage.setItem(CLE, JSON.stringify(etat));
  } catch {
    // Ignore les erreurs de quota / stockage indisponible
  }
});