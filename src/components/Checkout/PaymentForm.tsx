import React from "react";
import styled from "styled-components";

const Card = styled.div`
  background-color: #ffffff;
  padding: 1.5rem 1.2rem;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Row = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

const Label = styled.label`
  font-size: 0.9rem;
  font-weight: 500;
  color: #333;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.55rem 0.8rem;
  border-radius: 12px;
  border: 1px solid #d0d0d0;
  font-size: 0.95rem;
  outline: none;
  transition: all 0.2s ease;

  &:focus {
    border-color: #f3c83cff;
    box-shadow: 0 0 0 2px rgba(243, 200, 60, 0.25);
  }
`;

const TwoColumns = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const PaymentForm: React.FC = () => {
  return (
    <Card>
      <Row>
        <Label htmlFor="cardName">Nombre en la tarjeta</Label>
        <Input
          id="cardName"
          type="text"
          placeholder="Como aparece en la tarjeta"
        />
      </Row>

      <Row>
        <Label htmlFor="cardNumber">Número de tarjeta</Label>
        <Input
          id="cardNumber"
          type="text"
          placeholder="XXXX XXXX XXXX XXXX"
        />
      </Row>

      <TwoColumns>
        <Row>
          <Label htmlFor="expiry">Fecha de expiración</Label>
          <Input id="expiry" type="text" placeholder="MM/AA" />
        </Row>

        <Row>
          <Label htmlFor="cvc">CVC</Label>
          <Input id="cvc" type="text" placeholder="123" />
        </Row>
      </TwoColumns>
    </Card>
  );
};

export default PaymentForm;
