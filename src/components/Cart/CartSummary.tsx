import React from "react";
import {
  ClearButton,
  DivTotal,
  ButtonPay,
  DivButtonsDetition,
} from "../../Pages/Cart/Cart.styles";

interface CartSummaryProps {
  totalQuantity: number;
  totalAmount: number;
  onClear: () => void;
  onPay?: () => void; // por si luego quieres manejar el click de pago
}

const CartSummary: React.FC<CartSummaryProps> = ({
  totalQuantity,
  totalAmount,
  onClear,
  onPay,
}) => {
  const handlePay = () => {
    if (onPay) onPay();
  };

  return (
    <DivTotal>
      <p>
        <strong>Productos totales:</strong> {totalQuantity}
      </p>
      <p>
        <strong>Total a pagar:</strong>{" "}
        {totalAmount.toLocaleString("es-MX")} MXN
      </p>
      <DivButtonsDetition>
        <ClearButton onClick={onClear}>Vaciar carrito</ClearButton>
        <ButtonPay onClick={handlePay}>Proceder al Pago</ButtonPay>
      </DivButtonsDetition>
    </DivTotal>
  );
};

export default CartSummary;
