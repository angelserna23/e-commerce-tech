import React from "react";
import styled from "styled-components";
import { useAppSelector, useAppDispatch } from "../../app/Hooks";
import { CartItem } from "../../types/models";
import { clearCart } from "../../store/slices/cartSlice";
import { useNavigate } from "react-router-dom";

const Card = styled.div`
  background-color: #ffffff;
  padding: 1.5rem 1.2rem;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ItemList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 0.5rem 0;
  max-height: 230px;
  overflow-y: auto;
`;

const Item = styled.li`
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
  margin-bottom: 0.4rem;
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid #e0e0e0;
  margin: 0.5rem 0;
`;

const RowTotal = styled.div`
  display: flex;
  justify-content: space-between;
  font-weight: 600;
  margin-top: 0.5rem;
`;

const ConfirmButton = styled.button`
  margin-top: 1.2rem;
  cursor: pointer;
  background-color: #7bf185ff;
  padding: 0.7rem 0.8rem;
  border: none;
  border-radius: 18px;
  font-weight: 500;
  transition: all 0.2s ease;
  width: 100%;

  &:hover {
    background-color: #5ab962ff;
  }
`;

const EmptyText = styled.p`
  font-size: 0.9rem;
  color: #666;
`;

const OrderSummary: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { items, totalAmount, totalQuantity } = useAppSelector(
    (state) => state.cart
  );

  const handleConfirm = () => {
    // Para la práctica: limpiamos carrito y vamos a la página de "gracias"
    dispatch(clearCart());
    navigate("/post-checkout");
  };

  if (items.length === 0) {
    return (
      <Card>
        <EmptyText>No tienes productos en el carrito.</EmptyText>
      </Card>
    );
  }

  return (
    <Card>
      <ItemList>
        {items.map((item: CartItem) => (
          <Item key={item.id}>
            <span>
              {item.name} x{item.quantity}
            </span>
            <span>
              ${(item.price * item.quantity).toLocaleString("es-MX")} MXN
            </span>
          </Item>
        ))}
      </ItemList>

      <Divider />

      <RowTotal>
        <span>Artículos:</span>
        <span>{totalQuantity}</span>
      </RowTotal>

      <RowTotal>
        <span>Total:</span>
        <span>${totalAmount.toLocaleString("es-MX")} MXN</span>
      </RowTotal>

      <ConfirmButton onClick={handleConfirm}>
        Confirmar compra
      </ConfirmButton>
    </Card>
  );
};

export default OrderSummary;
