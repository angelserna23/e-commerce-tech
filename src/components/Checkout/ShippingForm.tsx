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

  @media (max-width: 700px) {
    width: 100%;
  }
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
  grid-template-columns: 1.5fr 1fr;
  gap: 1rem;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const ShippingForm: React.FC = () => {
  return (
    <Card>
      <Row>
        <Label htmlFor="fullname">Nombre completo</Label>
        <Input id="fullname" type="text" placeholder="Tu nombre" />
      </Row>

      <Row>
        <Label htmlFor="address">Dirección</Label>
        <Input id="address" type="text" placeholder="Calle, número, colonia" />
      </Row>

      <TwoColumns>
        <Row>
          <Label htmlFor="city">Ciudad</Label>
          <Input id="city" type="text" placeholder="Ciudad" />
        </Row>

        <Row>
          <Label htmlFor="zip">Código postal</Label>
          <Input id="zip" type="text" placeholder="C.P." />
        </Row>
      </TwoColumns>

      <Row>
        <Label htmlFor="state">Estado</Label>
        <Input id="state" type="text" placeholder="Estado" />
      </Row>

      <Row>
        <Label htmlFor="phone">Teléfono de contacto</Label>
        <Input id="phone" type="tel" placeholder="10 dígitos" />
      </Row>
    </Card>
  );
};

export default ShippingForm;
