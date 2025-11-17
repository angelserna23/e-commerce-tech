import React from "react";
import styled from "styled-components";
import { CartItem as CartItemType } from "../../types/models";
import {
  DivQuantity,
  ButtonQuantity,
  ButtonEliminate,
} from "../../Pages/Cart/Cart.styles";

interface CartItemProps {
  item: CartItemType;
  onAdd: () => void;        // +1
  onRemoveOne: () => void;  // -1
  onRemoveAll: () => void;  // eliminar producto
}

const CartItemLi = styled.li`
  margin-bottom: 20px;
`;

const CartItem: React.FC<CartItemProps> = ({
  item,
  onAdd,
  onRemoveOne,
  onRemoveAll,
}) => {
  return (
    <CartItemLi>
      <h3>{item.name}</h3>
      <p>Precio: ${item.price.toLocaleString("es-MX")}</p>
      <p>
        Subtotal: {(item.price * item.quantity).toLocaleString("es-MX")}
      </p>

      <DivQuantity>
        <ButtonQuantity onClick={onRemoveOne}>-1</ButtonQuantity>
        <p>{item.quantity}</p>
        <ButtonQuantity onClick={onAdd}>+1</ButtonQuantity>
      </DivQuantity>

      <ButtonEliminate onClick={onRemoveAll}>
        Eliminar producto
      </ButtonEliminate>
    </CartItemLi>
  );
};

export default CartItem;
