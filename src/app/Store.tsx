import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "../store/slices/productsSlice";
import cartReducer from "../store/slices/cartSlice";
import authReducer from "../store/slices/authSlice";

const loadCartState = () => {
  try {
    const serializedCart = localStorage.getItem("cart");
    if (!serializedCart) return undefined;
    return JSON.parse(serializedCart);
  } catch (error) {
    console.error("Error cargando carrito desde localStorage", error);
    return undefined;
  }
};

const loadAuthState = () => {
  try {
    const serializedAuth = localStorage.getItem("auth");
    if (!serializedAuth) return undefined;
    return JSON.parse(serializedAuth);
  } catch (error) {
    console.error("Error cargando auth desde localStorage", error);
    return undefined;
  }
};

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    auth: authReducer,
  },
  preloadedState: {
    cart: loadCartState(),
    auth: loadAuthState(),
  },
});

store.subscribe(() => {
  try {
    const state = store.getState();

    const serializedCart = JSON.stringify(state.cart);
    localStorage.setItem("cart", serializedCart);

    const serializedAuth = JSON.stringify(state.auth);
    localStorage.setItem("auth", serializedAuth);
  } catch (error) {
    console.error("Error guardando en localStorage", error);
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
