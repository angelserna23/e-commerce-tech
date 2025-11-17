import React from "react";
import { useAppSelector, useAppDispatch } from "../../app/Hooks";
import {
  removeItemFromCart,
  removeOneFromCart,
  addToCart,
  clearCart,
} from "../../store/slices/cartSlice";
import { CartItem as CartItemType } from "../../types/models";

import {
  MainCart,
  TitleCart,
} from "./Cart.styles";

import CartItem from "../../components/Cart/CartItem";
import CartSummary from "../../components/Cart/CartSummary";
import { useNavigate } from "react-router-dom"; // ⬅️ nuevo

const Cart = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate(); // ⬅️ nuevo

  const { items, totalQuantity, totalAmount } = useAppSelector(
    (state) => state.cart
  );

  if (items.length === 0) {
    return (
      <MainCart>
        <TitleCart>🛒 Carrito</TitleCart>
        <p>Aún no has agregado productos.</p>
      </MainCart>
    );
  }

  return (
    <MainCart>
      <TitleCart>🛒 Carrito</TitleCart>

      <ul>
        {items.map((item: CartItemType) => (
          <CartItem
            key={item.id}
            item={item}
            onAdd={() => dispatch(addToCart(item))}
            onRemoveOne={() => dispatch(removeOneFromCart(item.id))}
            onRemoveAll={() => dispatch(removeItemFromCart(item.id))}
          />
        ))}
      </ul>

      <CartSummary
        totalQuantity={totalQuantity}
        totalAmount={totalAmount}
        onClear={() => dispatch(clearCart())}
        onPay={() => navigate("/checkout")}
      />
    </MainCart>
  );
};

export default Cart;

